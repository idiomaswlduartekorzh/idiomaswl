import type { GrammarTopic } from '../../types'

import passeComposeAvoir from './passe-compose-avoir'
import passeComposeEtre from './passe-compose-etre'
import imparfait from './imparfait'
import passeComposeVsImparfait from './passe-compose-vs-imparfait'
import futurSimple from './futur-simple'
import conditionnelPresent from './conditionnel-present'
import comparatifs from './comparatifs'
import superlatifs from './superlatifs'
import pronomsCoi from './pronoms-coi'
import pronomsYEn from './pronoms-y-en'
import verbesPronominaux from './verbes-pronominaux'
import subjonctifPresent from './subjonctif-present'
import siConditionnel from './si-conditionnel'
import dontRelatif from './dont-relatif'
import negationAvancee from './negation-avancee'
import discoursIndirect from './discours-indirect'
import connecteurs from './connecteurs'
import causeConsequence from './cause-consequence'
import gerondif from './gerondif'
import accordParticipePasse from './accord-participe-passe'
import { closeFrenchFoundationTopic } from '../quality-closeout'

const topics: GrammarTopic[] = [
  passeComposeAvoir,
  passeComposeEtre,
  imparfait,
  passeComposeVsImparfait,
  futurSimple,
  conditionnelPresent,
  comparatifs,
  superlatifs,
  pronomsCoi,
  pronomsYEn,
  verbesPronominaux,
  subjonctifPresent,
  siConditionnel,
  dontRelatif,
  negationAvancee,
  discoursIndirect,
  connecteurs,
  causeConsequence,
  gerondif,
  accordParticipePasse,
].map((topic, index) => closeFrenchFoundationTopic(topic, 'a2', index + 1, {
  expandExplanation: topic !== imparfait,
}))

export default topics
