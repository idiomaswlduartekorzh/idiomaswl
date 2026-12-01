// node scripts/import-conjugador-frances.mjs <directorio dist de french-verbs-lefff@3.4.0>
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const source = process.argv[2]
if (!source) throw new Error('Indica el directorio dist de french-verbs-lefff@3.4.0')

// Prioridad del catálogo original. Conserva sus URLs y el orden de sugerencias.
const lemmas = `
être avoir aller faire dire pouvoir vouloir savoir voir venir devoir prendre mettre donner parler aimer finir
croire falloir tenir trouver laisser passer penser demander rendre rester répondre entendre attendre comprendre
suivre connaître partir arriver entrer sortir revenir devenir sentir vivre mourir naître apparaître disparaître
monter descendre rentrer retourner tomber demeurer marcher courir conduire écrire lire boire dormir manger vendre
ouvrir fermer offrir couvrir souffrir découvrir apprendre reprendre surprendre permettre promettre transmettre
recevoir apercevoir percevoir décevoir concevoir valoir pleuvoir asseoir lever coucher appeler réveiller habiller
laver préparer concentrer rappeler excuser inquiéter tromper souvenir détendre dépêcher reposer amuser
promener installer sentir entendre rencontrer quitter rejoindre atteindre réussir choisir remplir grandir vieillir
grossir maigrir nourrir bâtir rougir réfléchir agir réagir unir punir guérir établir accomplir avertir ralentir
obéir applaudir blanchir brunir jaunir pâlir fleurir finir fournir saisir garantir définir aboutir investir
jouir répartir enrichir affaiblir affermir démolir rafraîchir rajeunir subir avertir
ajouter abandonner accepter accompagner acheter adapter admirer adorer adresser afficher affirmer aider améliorer
amener analyser annoncer apporter apprécier approcher arrêter assurer attaquer attirer avancer brûler cacher calmer
causer célébrer changer chanter chercher commander commencer compter confier confirmer conserver considérer constater
consulter continuer contrôler corriger coûter créer crier couper danser décider déclarer décorer dépasser dépendre
déplacer déposer dépenser décrire dessiner désirer détester développer diminuer diriger discuter distinguer
distribuer diviser douter échanger éclairer économiser écouter effacer éviter empêcher employer emprunter
encourager enregistrer enseigner envisager envoyer espérer essayer éviter examiner exiger exister expliquer explorer
exprimer fabriquer faciliter fâcher féliciter fermer fêter fixer former frapper fumer gagner garder gérer goûter
grimper guider habiter hésiter ignorer imaginer imprimer indiquer informer insister inviter jardiner jeter jouer
juger lancer laver limiter livrer loger louer manquer marier marquer mélanger mériter mesurer modifier montrer
motiver nager nettoyer noter observer occuper organiser oublier pardonner partager patienter payer pêcher pencher
peser placer pleurer porter poser pousser pratiquer précéder préciser présenter prêter prier produire profiter
proposer protéger publier raconter ramasser ramener ranger rater recommencer reconnaître recommander récolter
refuser regarder regretter remercier remarquer remplacer renoncer renouveler rentrer réparer répéter reporter
représenter réserver respecter respirer retarder retirer réunir rêver risquer rouler saluer sauter sauver sécher
sembler séparer serrer signer sonner souhaiter stationner suggérer supporter supprimer surveiller tarder téléphoner
tenter terminer tester tirer toucher tourner tousser travailler traverser trembler tuer utiliser vérifier verser
visiter voler voter voyager
battre combattre débattre abattre conclure construire détruire instruire traduire réduire cuire craindre peindre
éteindre étreindre plaindre résoudre moudre coudre rompre interrompre plaire taire suffire contenir maintenir
obtenir soutenir parvenir intervenir prévenir convenir retenir servir mentir cueillir accueillir bouillir vêtir
fuir haïr vaincre convaincre perdre tendre détendre prétendre suspendre pendre répandre étendre étudier
participer autoriser comparer contribuer recommander consulter expédier danser skier copier édifier créer
`.trim().split(/\s+/)

const original = JSON.parse(await readFile(join(source, 'conjugations.json'), 'utf8'))
const preferred = [...new Set(lemmas)]
const selected = Object.entries(original).filter(([lemma, paradigm]) =>
  /^[\p{Ll}]+(?:-[\p{Ll}]+)*$/u.test(lemma)
  && /(?:er|[iï]r|re|oir)$/u.test(lemma)
  && paradigm.W?.includes(lemma)
  && Object.entries(paradigm).some(([tense, forms]) =>
    tense !== 'W' && forms.some((form) => form && form !== 'NA')),
).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)
const selectedLemmas = new Set(selected.map(([lemma]) => lemma))
for (const lemma of preferred) {
  if (!selectedLemmas.has(lemma)) throw new Error('Forma ausente en Lefff: ' + lemma)
}
if (selected.length < 7_000) throw new Error('La fuente de francés no alcanzó la cobertura esperada')

const destination = new URL('../public/conjugador-datos/', import.meta.url)
const rows = selected.map(([lemma, paradigm]) => JSON.stringify(lemma) + ':' + JSON.stringify(paradigm))
const sourceNotice = {
  resource: 'Lefff, Benoît Sagot y colaboradores',
  source: 'french-verbs-lefff 3.4.0',
  license: 'LGPL-LR · lefff-licencia.txt',
  change: 'Selección ampliada por WeLearn el 1 de diciembre de 2026. Se excluyen códigos internos y entradas sin paradigma.',
  warranty: 'Sin garantía.',
}
await writeFile(
  new URL('frances.json', destination),
  '{"source":' + JSON.stringify(sourceNotice) + ',"preferred":' + JSON.stringify(preferred) + ',"paradigms":{\n' + rows.join(',\n') + '\n}}\n',
)
const license = await readFile(join(source, 'LICENSE'), 'utf8')
await writeFile(new URL('lefff-licencia.txt', destination), license.replace(/[ \t]+$/gm, ''))
console.log(selected.length + ' paradigmas de Lefff seleccionados.')
