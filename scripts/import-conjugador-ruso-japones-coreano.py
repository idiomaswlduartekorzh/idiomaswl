"""Build the three public datasets from rus, kor, verbs.csv and jmdict.tgz."""
import csv
import json
import re
import sys
import tarfile
from pathlib import Path

source = Path(sys.argv[1])
destination = Path(__file__).resolve().parents[1] / "public" / "conjugador-datos"
RUS_SHA = "50dcabfd0a04bd4d187ffb0d5cdd54af94863dec"
KOR_SHA = "35bbecb10a3045e24b783a6efd2202e844a1ba3d"
OPENRUSSIAN = "https://github.com/Badestrand/russian-dictionary/tree/50e210c4803237779cb562bc1abcea529066031c"
JMDICT = "https://www.edrdg.org/wiki/index.php/JMdict-EDICT_Dictionary_Project"
JMDICT_RELEASE = "https://github.com/scriptin/jmdict-simplified/releases/tag/3.6.2%2B20261201004531"
CC3 = "https://creativecommons.org/licenses/by-sa/3.0/"
CC4 = "https://creativecommons.org/licenses/by-sa/4.0/"
RUS = re.compile(r"[а-яё]+(?:[ -][а-яё]+)*")
KOR = re.compile(r"[가-힣]+(?: [가-힣]+)*")
JP = re.compile(r"[ぁ-ゖァ-ヺー々〆〇一-鿿ヶ・･]+")


def build_json(language, metadata, paradigms):
    fields = json.dumps(metadata, ensure_ascii=False, separators=(",", ":"))
    lines = (json.dumps(lemma, ensure_ascii=False) + ":" + json.dumps(row, ensure_ascii=False, separators=(",", ":"))
             for lemma, row in sorted(paradigms.items()))
    (destination / (language + ".json")).write_text('{"source":' + fields + ',"paradigms":{\n' + ',\n'.join(lines) + '\n}}\n')
    print(language, len(paradigms))


def add(paradigm, key, person, form):
    slots = paradigm.setdefault(key, [])
    slots.extend([None] * max(0, person + 1 - len(slots)))
    before = slots[person]
    if before is None:
        slots[person] = form
    elif isinstance(before, list):
        if form not in before:
            before.append(form)
    elif before != form:
        slots[person] = [before, form]


def rows(file):
    with (source / file).open() as data:
        for line in data:
            parts = line.strip().split("\t")
            if len(parts) >= 3:
                yield parts[0], parts[1].strip(), set(filter(None, parts[2].split(';')))


def russian_slot(tags):
    if "V.CVB" in tags or ("V.PTCP" in tags and tags & {"ACT", "PASS"}):
        if not tags & {"PRS", "PST"}:
            return None
        kind = "ger" if "V.CVB" in tags else "pass" if "PASS" in tags else "part"
        return kind + ("Past" if "PST" in tags else "Present"), 0
    if "V" not in tags:
        return None
    if "IMP" in tags:
        return "imp", int("PL" in tags)
    if "PST" in tags:
        return "past", next((i for i, key in enumerate(("MASC", "FEM", "NEUT", "PL")) if key in tags), 0)
    if tags & {"PRS", "FUT"}:
        person = next((int(i) - 1 for i in ('1', '2', '3') if i in tags), None)
        if person is not None:
            return ("present" if "PRS" in tags else "future"), person + (3 if "PL" in tags else 0)
    return None


def import_russian():
    paradigms = {}
    source_finite = {}
    for raw, form, tags in rows('rus'):
        if not RUS.fullmatch(raw) or not RUS.fullmatch(form):
            continue
        info = russian_slot(tags)
        if info:
            lemma = paradigms.setdefault(raw, {"forms": {}})
            add(lemma["forms"], *info, form)
    with (source / 'verbs.csv').open() as data:
        for row in csv.DictReader(data, delimiter='\t'):
            lemma = row['bare'].lower()
            if not RUS.fullmatch(lemma):
                continue
            entry = paradigms.setdefault(lemma, {"forms": {}})
            aspect = {"perfective": "p", "imperfective": "i", "both": "b"}.get(row['aspect'])
            if aspect:
                old = entry.get('aspect')
                entry['aspect'] = 'b' if old and old != aspect else aspect
            partners = [v for v in row['partner'].split(';') if RUS.fullmatch(v) and v != lemma]
            if partners:
                entry['partners'] = list(dict.fromkeys([*entry.get('partners', []), *partners]))
            forms = source_finite.setdefault(lemma, {})
            finite = [
                ('imp', ['imperative_sg', 'imperative_pl']),
                ('past', ['past_m', 'past_f', 'past_n', 'past_pl']),
            ]
            if aspect:
                finite.append(('future' if aspect == 'p' else 'present',
                               ['presfut_' + number + str(person) for number in ('sg', 'pl') for person in (1, 2, 3)]))
            for key, columns in finite:
                for person, column in enumerate(columns):
                    for word in re.split(r'[,/;]', row[column] or ''):
                        value = word.strip().replace("'", '')
                        if RUS.fullmatch(value) and ' ' not in value:
                            add(forms, key, person, value)
    for lemma, entry in paradigms.items():
        forms = entry['forms']
        for key, options in source_finite.get(lemma, {}).items():
            for person, words in enumerate(options):
                for word in (words if isinstance(words, list) else [words]):
                    if word:
                        add(forms, key, person, word)
        future_forms = [word for item in forms.get('future', []) if item for word in (item if isinstance(item, list) else [item])]
        if not entry.get('aspect'):
            if forms.get('present') or any(' ' in word for word in future_forms):
                entry['aspect'] = 'i'
            elif future_forms:
                entry['aspect'] = 'p'
        if entry.get('aspect') == 'p':
            forms.pop('present', None)
        if entry.get('aspect') == 'i' and lemma != 'быть':
            forms.pop('future', None)
    return {lemma: entry for lemma, entry in paradigms.items() if entry['forms']}


def korean_slot(tags, form):
    honor = 'hon-' if 'ELEV' in tags else ''
    tense = next((k for k in ('PRS', 'PST', 'FUT') if k in tags), 'PRS')
    if tags & {'V.CVB', 'ADJ.CVB'}:
        suffix = next((suffix for suffix in ('CAUS', 'COND', 'CONJ', 'PURP') if suffix in tags), 'OTHER')
        if suffix == 'COND' and form.endswith('야'):
            suffix = 'NEED'
        return honor + suffix, 0
    if tags & {'V.PTCP', 'ADJ.PTCP', 'V.MSDR', 'ADJ.MSDR'}:
        key = 'noun-' if tags & {'V.MSDR', 'ADJ.MSDR'} else 'adj-'
        return honor + key + tense, 0
    if 'FIN' not in tags or not tags & {'V', 'ADJ'}:
        return None
    mood = 'invite' if 'IMP' in tags and '1' in tags else 'command' if 'IMP' in tags else 'question' if 'INT' in tags else 'say'
    # A single 해체 or 해요체 entry can represent several speech acts.
    register = (2 if 'POL' in tags else 1) if 'INFM' in tags else (3 if 'POL' in tags else 0)
    return honor + mood + '-' + tense, register


def import_korean():
    paradigms = {}
    for lemma, form, tags in rows('kor'):
        if not lemma.endswith('다') or not KOR.fullmatch(lemma) or not KOR.fullmatch(form):
            continue
        info = korean_slot(tags, form)
        if info:
            entry = paradigms.setdefault(lemma, {'forms': {}})
            if any(t.startswith('V') for t in tags):
                entry['verb'] = True
            add(entry['forms'], *info, form)
    if '되다' not in paradigms:
        # 되다 keeps the same endings in compounds such as 사용되다.
        derived = {}
        for key, options in paradigms['사용되다']['forms'].items():
            for person, words in enumerate(options):
                for word in (words if isinstance(words, list) else [words]):
                    if word and word.startswith('사용'):
                        add(derived, key, person, word.removeprefix('사용'))
        paradigms['되다'] = {'forms': derived, 'verb': True}
    paradigms.setdefault('말다', {'verb': True, 'forms': {
        'say-PRS': ['만다', '말아', '말아요', '맙니다'],
        'say-PST': ['말았다', '말았어', '말았어요', '말았습니다'],
        'say-FUT': ['말겠다', '말겠어', '말겠어요', '말겠습니다'],
        'question-PRS': ['마느냐', '말아', '말아요', '맙니까'],
        'command-PRS': [['말아라', '마라'], '마', '마세요', '마십시오'],
        'adj-PRS': ['마는'], 'adj-PST': ['만'], 'adj-FUT': ['말'],
        'COND': ['말면'], 'CONJ': ['말고'], 'OTHER': [['말지만', '마는데']], 'noun-PRS': [['맒', '말기']],
    }})
    return paradigms


JAPANESE_CLASSES = {'v1', 'v1-s', 'v5u', 'v5u-s', 'v5k', 'v5k-s', 'v5g', 'v5s', 'v5t', 'v5n',
                    'v5b', 'v5m', 'v5r', 'v5r-i', 'v5aru', 'vk', 'vs-i', 'vs-s', 'vs'}
JP_ENDINGS = {'v1': 'る', 'v1-s': 'る', 'v5u': 'う', 'v5u-s': 'う', 'v5k': 'く', 'v5k-s': 'く', 'v5g': 'ぐ',
              'v5s': 'す', 'v5t': 'つ', 'v5n': 'ぬ', 'v5b': 'ぶ', 'v5m': 'む', 'v5r': 'る', 'v5r-i': 'る',
              'v5aru': 'る', 'vk': 'る', 'vs-i': 'る', 'vs-s': 'る', 'vs': ''}
JP_COMMON_HOMOGRAPHS = {'する': 'vs-i', '来る': 'vk', '來る': 'vk', 'いる': 'v1', 'ある': 'v5r-i'}


def applies_to(scope, text):
    return '*' in scope or text in scope


def japanese_spelling(text, kind):
    if not text.endswith(JP_ENDINGS[kind]) or not JP.fullmatch(text):
        return None
    if kind == 'vk' and not text.endswith(('くる', '来る', '來る')):
        return None
    if kind == 'vs-i' and not text.endswith(('する', '為る')):
        return None
    if kind == 'vs-s' and text not in {'愛する', 'あいする'}:
        return None
    if kind != 'vk' and text in {'来る', '來る'}:
        return None
    return text + 'する' if kind == 'vs' else text


def import_japanese():
    paradigms = {}
    with tarfile.open(source / 'jmdict.tgz') as archive:
        dump = json.load(archive.extractfile(archive.getmembers()[0]))
    for word in dump['words']:
        all_kanji = word['kanji']
        all_kana = word['kana']
        for sense in word['sense']:
            classes = JAPANESE_CLASSES.intersection(sense['partOfSpeech'])
            if not classes or set(sense['misc']) & {'arch', 'obs', 'obsc'}:
                continue
            for kind in sorted(classes):
                kanji = [k for k in all_kanji if applies_to(sense['appliesToKanji'], k['text']) and japanese_spelling(k['text'], kind)]
                kana = [k for k in all_kana if applies_to(sense['appliesToKana'], k['text']) and japanese_spelling(k['text'], kind)]
                if not (kanji or kana):
                    continue
                common_kanji = [k for k in kanji if k['common']]
                common_kana = [k for k in kana if k['common']]
                choices = [*common_kanji, *common_kana, *kanji, *kana]
                if 'uk' in sense['misc'] and kana:
                    choices = [*common_kana, *kana, *choices]
                if choices[0]['text'] == '為る' and kind == 'vs-i' and kana:
                    choices = [*common_kana, *kana, *choices]
                main = next((k for k in choices if JP_COMMON_HOMOGRAPHS.get(k['text'], kind) == kind), None)
                if main is None:
                    continue
                lemma = japanese_spelling(main['text'], kind)
                variant_class = 'vs-i' if kind == 'vs' else kind
                record = paradigms.setdefault(lemma, {'classes': {}})
                aliases = record['classes'].setdefault(variant_class, [])
                for variant in (*kanji, *kana):
                    if variant in kana and main in kanji and not applies_to(variant['appliesToKanji'], main['text']):
                        continue
                    form = japanese_spelling(variant['text'], kind)
                    if form != lemma and form not in aliases:
                        aliases.append(form)
                if main['common']:
                    record['common'] = True
    return paradigms


russian = import_russian()
rus_unimorph = f'https://github.com/unimorph/rus/tree/{RUS_SHA}'
kor_unimorph = f'https://github.com/unimorph/kor/tree/{KOR_SHA}'
build_json('ruso', {'source': OPENRUSSIAN, 'supplement': rus_unimorph, 'license': CC4}, russian)
build_json('coreano', {'source': kor_unimorph, 'license': CC3}, import_korean())
build_json('japones', {'source': JMDICT, 'release': JMDICT_RELEASE, 'license': CC4}, import_japanese())
(destination / 'ruso-fuente.txt').write_text(f'''OpenRussian.org · flexiones y pares aspectuales de OpenRussian y sus colaboradores.
https://en.openrussian.org/dictionary-data
{OPENRUSSIAN}

Formas adicionales de UniMorph ruso (fuente anterior: Wikipedia según UniMorph).
{rus_unimorph}
Licencia original del complemento CC BY-SA 3.0 · {CC3}

WeLearn estructuró las flexiones y conservó las variantes registradas.
La adaptación se distribuye con CC BY-SA 4.0 · {CC4}
''')
(destination / 'coreano-fuente.txt').write_text(f'''UniMorph Korean · Maria Nepomniashchaya, Daria Rodionova y Anastasia Yemelina.
Fuente anterior: tablas de Wiktionary con sus colaboradores.
{kor_unimorph}
https://en.wiktionary.org/wiki/Category:Korean_verbs

WeLearn agrupó las formas por nivel de habla, modo y tiempo y completó las entradas de 되다 y 말다.
La adaptación se distribuye con CC BY-SA 3.0 · {CC3}
''')
(destination / 'japones-fuente.txt').write_text(f'''JMdict · Electronic Dictionary Research and Development Group (EDRDG), titular de los datos.
{JMDICT}
Distribución en JSON de JMdict Simplified, datos del 30 de noviembre de 2026.
{JMDICT_RELEASE}

WeLearn seleccionó las entradas verbales, extrajo sus clases y lecturas y genera la flexión.
Los datos adaptados se distribuyen con CC BY-SA 4.0 · {CC4}
Licencia de EDRDG · https://www.edrdg.org/edrdg/licence.html
''')
