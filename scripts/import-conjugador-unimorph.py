"""Generate the public conjugator data.

Pass a directory containing deu, por, ita, de.csv and itwiktionary.jsonl.gz.
The source revisions are listed here and in the generated attribution files.
"""
import csv
import gzip
import json
import re
import sys
from pathlib import Path

source = Path(sys.argv[1])
destination = Path(__file__).resolve().parents[1] / "public" / "conjugador-datos"
revisions = {
    "deu": "d226d2112d3490d8f04ece10d4538123d4297a39",
    "por": "fc2778e08e2da476d9d2f27f15f218b1cbb25ad5",
    "ita": "fa2cc6ce173643e748bd8f4162709365bdc98805",
}
languages = {"deu": "aleman", "por": "portugues", "ita": "italiano"}
aux_source = "https://github.com/viorelsfetea/german-verbs-database/tree/11771d4a2c50be92fa5000fded8d3287dee259f0"
license_url = "https://creativecommons.org/licenses/by-sa/3.0/"


def slot(code, text):
    tag = set(text.split(";"))
    if "V.PTCP" in tag:
        if "PRS" in tag:
            return ("gerund" if code == "por" else "partPresent"), 0
        if "PST" in tag:
            return "partPast", (2 if "FEM" in tag else 0) + ("PL" in tag)
    if "V.CVB" in tag:
        return "gerund", 0
    if "V" not in tag:
        return None
    person = next((int(x) - 1 for x in ("1", "2", "3") if x in tag), None)
    index = 0 if person is None else person + (3 if "PL" in tag else 0)
    if "NFIN" in tag:
        key = "infPersonal" if person is not None else "infZu" if "LGSPEC01" in tag else "inf"
        return key, index
    if person is None:
        return None
    if "IMP" in tag:
        return ("impNeg" if "NEG" in tag else "imp"), index
    if "COND" in tag:
        return "cond", index
    if "SBJV" in tag:
        return ("subFuture" if "FUT" in tag else "subPast" if "PST" in tag else "subPresent"), index
    if "IND" in tag:
        if "FUT" in tag:
            return "future", index
        if "PRS" in tag:
            return "present", index
        if "PST" in tag:
            key = "imperfect" if "IPFV" in tag else "pluperfect" if "PRF" in tag else "past"
            return key, index
    return None


def add(paradigm, key, index, form):
    forms = paradigm.setdefault(key, [])
    forms.extend([None] * max(0, index + 1 - len(forms)))
    previous = forms[index]
    if previous is None:
        forms[index] = form
    elif isinstance(previous, list):
        if form not in previous:
            previous.append(form)
    elif previous != form:
        forms[index] = [previous, form]


def read_tsv(code):
    paradigms = {}
    for line in (source / code).read_text().splitlines():
        fields = line.split("\t")
        if len(fields) < 3:
            continue
        lemma, form, analysis = fields[:3]
        if not re.fullmatch(r"[^\W\d_]+(?:-[^\W\d_]+)*", lemma) or not form or form in {"-", "—"}:
            continue
        info = slot(code, analysis)
        if info:
            add(paradigms.setdefault(lemma, {}), *info, form)
    return {lemma: row for lemma, row in paradigms.items() if row.keys() - {"inf"}}


def german_supplement(paradigms):
    fields = {
        "present": [(0, "Präsens_ich"), (1, "Präsens_du"), (2, "Präsens_er, sie, es")],
        "past": [(0, "Präteritum_ich"), (2, "Präteritum_ich")],
        "subPast": [(0, "Konjunktiv II_ich"), (2, "Konjunktiv II_ich")],
        "imp": [(1, "Imperativ Singular"), (4, "Imperativ Plural")],
        "partPast": [(0, "Partizip II")],
    }
    auxiliaries = {}
    with (source / "de.csv").open() as handle:
        for record in csv.DictReader(handle):
            lemma = record["Infinitive"]
            if not re.fullmatch(r"[a-zäöüß]+(?:-[a-zäöüß]+)*n", lemma) or lemma == "sein":
                continue
            row = paradigms.setdefault(lemma, {})
            appendix = {}
            for key, columns in fields.items():
                for person, column in columns:
                    form = record[column].strip()
                    if re.fullmatch(r"[a-zäöüß]+(?:[ -][a-zäöüß]+)*", form):
                        add(appendix, key, person, form)
            present = appendix.get("present", [])
            if len(present) == 3 and all(present):
                word, _, particle = present[0].partition(" ")
                if not particle or lemma.startswith(particle):
                    root = lemma.removeprefix(particle)
                    suffix = " " + particle if particle else ""
                    add(appendix, "present", 3, root + suffix)
                    plural_imperative = appendix.get("imp", [None] * 5)
                    if len(plural_imperative) > 4 and plural_imperative[4]:
                        add(appendix, "present", 4, plural_imperative[4])
                    add(appendix, "present", 5, root + suffix)
                    # Only expand paradigms whose attested first-person forms match the weak pattern.
                    stem = root[:-2] if root.endswith("en") else root[:-1]
                    epenthesis = stem.endswith(("d", "t")) or (word == stem + "e" and present[1] == stem + "est" + suffix)
                    weak = stem + ("ete" if epenthesis else "te")
                    past = weak + suffix
                    if appendix.get("past", [None])[0] == appendix.get("subPast", [None])[0] == past:
                        for key in ("past", "subPast"):
                            for person, ending in [(1, "st"), (3, "n"), (4, "t"), (5, "n")]:
                                add(appendix, key, person, weak + ending + suffix)
                        if root.endswith("en"):
                            for person, ending in enumerate(("e", "est", "e", "en", "et", "en")):
                                add(appendix, "subPresent", person, stem + ending + suffix)
                        add(appendix, "partPresent", 0, lemma + "d")
                        add(appendix, "infZu", 0, particle + "zu" + root if particle else "zu " + lemma)
            for key, forms in appendix.items():
                if key not in row:
                    row[key] = forms
            auxiliary = record["Hilfsverb"].split("<", 1)[0].strip()
            if auxiliary in {"haben", "sein"}:
                auxiliaries[lemma] = auxiliary
    for lemma in [lemma for lemma, row in paradigms.items() if not row]:
        del paradigms[lemma]
    return auxiliaries


def italian_supplement(paradigms):
    aux = {"essere": "essere", "avere": "avere"}
    people = ["io", "tu", "lui/lei", "noi", "voi", "essi/esse"]
    subjunctive_people = ["che io", "che tu", "che lui/che lei", "che noi", "che voi", "che essi/che esse"]
    from_kaikki = {}
    recorded_aux = {}
    with gzip.open(source / "itwiktionary.jsonl.gz", "rt") as handle:
        for line in handle:
            entry = json.loads(line)
            lemma = entry.get("word", "")
            if entry.get("lang_code") != "it" or entry.get("pos") != "verb":
                continue
            if not re.fullmatch(r"[^\W\d_]+(?:-[^\W\d_]+)*", lemma):
                continue
            for item in entry.get("forms", []):
                if "/Italiano/" not in item.get("source", ""):
                    continue
                form = item["form"].strip()
                tags = set(item.get("tags", []))
                if "auxiliary" in tags:
                    names = set(re.findall(r"\b(?:avere|essere)\b", form))
                    if names:
                        recorded_aux.setdefault(lemma, set()).update(names)
                    continue
                if not re.fullmatch(r"[^\W\d_]+(?:[ '’-][^\W\d_]+)*['’]?", form):
                    continue
                if "participle" in tags:
                    key, person = ("partPast" if "past" in tags else "partPresent"), 0
                elif "gerund" in tags:
                    key, person = "gerund", 0
                else:
                    role = next(iter(item.get("raw_tags", [])), "")
                    if role in subjunctive_people:
                        person = subjunctive_people.index(role)
                        key = "subPresent" if tags == {"present"} else "subPast" if tags == {"imperfect"} else None
                    elif role in people:
                        person = people.index(role)
                        if tags == {"present"}:
                            key = "cond"
                        elif "imperative" in tags:
                            key = "imp"
                        elif tags & {"perfect", "historic"}:
                            key = None
                        else:
                            key = next((k for t, k in [("present", "present"), ("imperfect", "imperfect"),
                                                       ("past-remote", "past"), ("future", "future")] if t in tags), None)
                    else:
                        continue
                if key:
                    add(from_kaikki.setdefault(lemma, {}), key, person, form)
    for lemma, appendix in from_kaikki.items():
        if "present" not in appendix:
            continue
        source_row = paradigms.setdefault(lemma, {})
        for key, variants in appendix.items():
            if key not in source_row:
                source_row[key] = variants
    for lemma, names in recorded_aux.items():
        if lemma in paradigms:
            aux[lemma] = ",".join(sorted(names))
    return aux


notices = ["UniMorph · Paradigmas de alemán, portugués e italiano", f"Licencia CC BY-SA 3.0 · {license_url}"]
for code, language in languages.items():
    paradigms = read_tsv(code)
    url = f"https://github.com/unimorph/{code}/tree/{revisions[code]}"
    origin = "English Wiktionary" if code == "deu" else "Wikipedia, según la ficha de UniMorph"
    info = {"source": url, "upstream": origin, "license": license_url,
            "change": "WeLearn agrupó las formas por verbo, tiempo y persona."}
    if code == "deu":
        info["auxiliarySource"] = aux_source
    auxiliaries = german_supplement(paradigms) if code == "deu" else italian_supplement(paradigms) if code == "ita" else {}
    if code == "ita":
        info["supplement"] = "https://kaikki.org/itwiktionary/rawdata.html"
        info["license"] = "https://creativecommons.org/licenses/by-sa/4.0/"
    entries = [json.dumps(lemma, ensure_ascii=False) + ":" + json.dumps(row, ensure_ascii=False, separators=(",", ":"))
               for lemma, row in sorted(paradigms.items())]
    content = ('{"source":' + json.dumps(info, ensure_ascii=False) +
               ',"auxiliaries":' + json.dumps(auxiliaries, ensure_ascii=False) +
               ',"paradigms":{\n' + ',\n'.join(entries) + '\n}}\n')
    (destination / (language + ".json")).write_text(content)
    notices.append(f"{language}: {url}\nFuente anterior: {origin}.")
    print(language, len(paradigms), "paradigmas", len(auxiliaries), "auxiliares")
notices.append(f"Paradigmas adicionales y auxiliares alemanes: German Verbs Database, basada en Wiktionary.\n{aux_source}")
notices.append("WeLearn agrupó las formas y completó los paradigmas alemanes regulares con patrones flexivos.")
(destination / "unimorph-fuente.txt").write_text("\n\n".join(notices) + "\n")
(destination / "italiano-fuente.txt").write_text(
    "Paradigmas italianos de UniMorph y Wikizionario.\n\n"
    f"UniMorph: https://github.com/unimorph/ita/tree/{revisions['ita']}\n"
    f"Fuente anterior: Wikipedia, según UniMorph. Licencia original CC BY-SA 3.0: {license_url}\n\n"
    "Wikizionario, colaboradores de it.wiktionary.org. Volcado de 2026-11-01.\n"
    "Datos de Wiktextract publicados por Kaikki: https://kaikki.org/itwiktionary/rawdata.html\n"
    "Licencia CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/\n\n"
    "WeLearn agrupó las formas por tiempo y persona, añadió los lemas ausentes en UniMorph\n"
    "y extrajo los auxiliares. La adaptación se distribuye con CC BY-SA 4.0.\n"
)
