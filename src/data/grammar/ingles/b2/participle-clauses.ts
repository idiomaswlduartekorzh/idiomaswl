import { createSupplementalTopic } from '../create-supplemental-topic.ts'

export const participleClauses = createSupplementalTopic({
  slug: 'participle-clauses-b2',
  order: '04',
  color: '#047857',
  category: 'Complex sentences',
  level: 'B2',
  title: 'Participle clauses and simultaneous actions in English B2',
  shortTitle: 'Participle clauses',
  metaTitle: 'Participle clauses B2 | Simultaneous actions and passive forms',
  description: 'Use while driving, while being interviewed and having finished to distinguish overlapping actions, ongoing passive events and earlier completed actions.',
  lead: 'While driving to Manchester, we stopped twice for food. Driving sets the scene for the journey. Stopped tells you when the story happened. Choose the participle by checking who acts, who receives the action and how the events line up.',
  outcomes: [
    'Describe actions that overlap with (while) + -ing.',
    'Distinguish an ongoing passive action from a passive description or an earlier completed action.',
    'Identify who does the -ing action in a reduced clause, after a perception verb or after a noun.',
  ],
  guide: {
    goal: 'Link events while keeping the subject, voice and timing clear.',
    model: 'While the burglar was being chased, he twisted his ankle. → While being chased, the burglar twisted his ankle.',
    formula: 'While building | While being interviewed | Damaged | Having finished',
    decisions: [
      'For an opening time or reason clause, check that its understood subject is the main subject. Keep the full clause when the subjects differ.',
      'If the subject does the overlapping action, use verb-ing. Keep while to make the time relation explicit.',
      'If the subject receives an action in progress, use being + past participle. Use a bare past participle to describe a passive situation such as a damaged device.',
      'If the subject completed an earlier action, use having + past participle. After + verb-ing is a direct alternative when the sequence is clear.',
    ],
    table: [
      ['Form', 'Meaning', 'Example'],
      ['(while) + -ing', 'Active overlap', 'While scanning the contract, they noticed a forged signature.'],
      ['(while) being + past participle', 'Passive action in progress', 'While being chased, the burglar twisted his ankle.'],
      ['Past participle', 'Passive description', 'Damaged in transit, the device failed.'],
      ['Having + past participle', 'Earlier completed action', 'Having finished the report, Maya sent it.'],
    ],
    mistakes: [
      'Change “Being driving to Manchester” to “While driving to Manchester”. In a reduced active time clause, remove the finite subject and the auxiliary was or were.',
      'Repair “While scanning the contract, a forged signature stood out” by writing “While scanning the contract, they noticed a forged signature”. The main subject must be the scanner.',
      'Choose the preposition with care. “We stopped to eat while driving to Manchester” places the stops within the journey. “We ate while driving” puts eating and driving at the same time.',
    ],
  },
  seo: [
    {
      heading: 'Active overlap with while + -ing',
      paragraphs: [
        'In “While the engineers were building the bridge, they discovered an old burial site”, the engineers do both actions. The shorter version keeps while and building, and states the engineers as the subject of discovered.',
        'The -ing clause has no tense of its own. “I listen to music while driving”, “I listened to music while driving” and “I’ll listen to music while driving” use the same driving clause. The main verb sets the time.',
        'A participle can also express a reason or a result. “Knowing the risks, they cancelled the launch” gives a reason. “The pipe burst, flooding the basement” gives a result. Keep while when you want to say explicitly that two events overlapped.',
      ],
      table: [
        ['Full clause', 'Reduced clause'],
        ['While the engineers were building the bridge, they discovered an old burial site.', 'While building the bridge, the engineers discovered an old burial site.'],
        ['As I was walking home, I called Ana.', 'Walking home, I called Ana.'],
        ['While I was watching TV, I ate popcorn.', 'I ate popcorn while watching TV.'],
      ],
    },
    {
      heading: 'Being + past participle for an ongoing passive action',
      paragraphs: [
        'Ask who receives the action. In “While being interviewed, Maya mentioned the delay”, Maya receives the questions. In “While interviewing Maya, the reporter noticed the time”, the reporter asks the questions.',
        'A bare past participle can describe a state or give background. “Damaged in transit, the device failed” describes the device’s condition. “While being tested, the device failed” locates the failure during the test.',
      ],
      table: [
        ['Perspective', 'Example'],
        ['The team scans the contract', 'While scanning the contract, the team found an error.'],
        ['Someone scans the contract', 'While being scanned, the contract jammed the machine.'],
      ],
    },
    {
      heading: 'Having + past participle for a completed earlier action',
      paragraphs: [
        '“Having read the report, Maya called the client” places the reading before the call. “Reading the report, Maya noticed a missing page” places the discovery during the reading.',
        'A present or future main verb can also anchor the sequence. In “Having finished your homework, you can go out now”, the homework is already complete. “After finishing your homework, you can go out” also works and is common in conversation.',
      ],
      table: [
        ['Full clause', 'Reduced clause'],
        ['After Maya had read the report, she called the client.', 'Having read the report, Maya called the client.'],
      ],
    },
    {
      heading: 'After see, hear and watch',
      paragraphs: [
        'In “I saw them swimming”, I did the seeing and they did the swimming. The object them identifies who was swimming. This is a different pattern from an opening time clause.',
        'With see, hear, watch and notice, object + -ing highlights the activity in progress. Object + base verb presents the event as a whole. In the second pattern the base verb follows the object directly, without to.',
        'An -ing clause can also identify a noun. “There’s a man talking on the platform” means “There’s a man who is talking on the platform”. The man is the one talking. In “I couldn’t bear someone talking to me that way”, someone is the person talking, and the whole situation is what the speaker finds unbearable.',
      ],
      table: [
        ['Activity in progress', 'Event as a whole'],
        ['I saw the children crossing the street.', 'I saw the children cross the street.'],
        ['I heard Ana opening the door.', 'I heard Ana open the door.'],
      ],
    },
    {
      heading: 'Check the subject before shortening a sentence',
      paragraphs: [
        '“While driving to Manchester, it started raining” mistakenly gives the driving clause the subject it. Write “While we were driving to Manchester, it started raining”. The complete clause keeps we as the driver’s subject.',
        'Choose the conjunction that matches your meaning. “I called the clients while writing notes” puts the two actions together. “I called the clients and then wrote down their appointments” puts them in order. “The reporter said that a bridge was on fire” keeps the reporter and the bridge in their own clauses.',
      ],
    },
  ],
  visual: {
    mode: 'transformation',
    teacherLens: 'Locate the overlap or sequence, then check who performs or receives the action.',
    graphicPrompt: 'Compare four full clauses with their reduced forms.',
    scene: [
      ['was driving', 'driving'],
      ['was being tested', 'being tested'],
      ['because it was damaged', 'damaged'],
      ['after she had finished', 'having finished'],
    ],
    learnerModes: ['visual: compare forms', 'analytical: identify the subject', 'writing: preserve timing'],
    practiceVerbs: ['Identify', 'Compare', 'Complete', 'Reduce', 'Edit', 'Apply'],
    reviewFocus: ['active overlap', 'ongoing passive', 'completed earlier action', 'perception verbs'],
  },
  practice: {
    choice: [
      { scene: 'An unexpected discovery', prompt: 'While ___ the bridge, the engineers discovered an old burial site.', options: ['being built', 'building', 'being building', 'built'], answer: 'building', explain: 'The engineers were doing the building at the time of the discovery.' },
      { scene: 'An interview in progress', prompt: 'While ___ by the reporter, Maya received a text.', options: ['interviewing', 'having interviewed', 'being interviewed', 'being interviewing'], answer: 'being interviewed', explain: 'Maya was receiving the questions when the text arrived.' },
      { scene: 'A finished task', prompt: '___ the report in full, Maya called the client to discuss it.', options: ['Having read', 'Being read', 'Having reading', 'Read by'], answer: 'Having read', explain: 'Maya had finished reading before she called.' },
      { scene: 'A damaged device', prompt: '___ in transit, the device was returned unopened.', options: ['Damaging', 'Having damage', 'Damage', 'Damaged'], answer: 'Damaged', explain: 'The device received the damage. The past participle describes its condition.' },
      { scene: 'A glance from the bus', prompt: 'I saw the children ___ the street as my bus passed. I caught only a moment of it.', options: ['to cross', 'crossed', 'crossing', 'were crossing'], answer: 'crossing', explain: 'Object + -ing presents the part of the crossing the speaker saw.' },
      { scene: 'The entire event', prompt: 'From my window, I saw the van ___ at the kerb. Which form presents the stop as a whole event?', options: ['to stop', 'stop', 'stopping', 'stopped'], answer: 'stop', explain: 'The base verb after saw + object presents the stop as a whole. Stopping would put the focus on the action in progress.' },
    ],
    dual: [
      { scene: 'Two sides of an interview', prompt: 'While [[0]] Maya, the reporter received a text. While [[1]], Maya mentioned the delay.', blanks: [{ options: ['interviewing', 'being interviewed', 'having interviewed'], answer: 'interviewing', explain: 'The reporter asks the questions.' }, { options: ['interviewing', 'being interviewed', 'having interviewed'], answer: 'being interviewed', explain: 'Maya receives the questions during the interview.' }] },
      { scene: 'Contract review', prompt: 'While [[0]] the contract, the team noticed an error. [[1]] every page and saved the edits, they sent the final version.', blanks: [{ options: ['scanning', 'being scanned', 'scanned'], answer: 'scanning', explain: 'The team notices the error during the scan.' }, { options: ['Having checked', 'Being checked', 'Have checked'], answer: 'Having checked', explain: 'The team finished checking before sending the contract.' }] },
      { scene: 'From the platform', prompt: 'I caught a glimpse of the passengers [[0]] onto the train. Then I heard the doors [[1]] with a single click.', blanks: [{ options: ['getting', 'got', 'to get'], answer: 'getting', explain: 'The speaker sees part of an activity in progress.' }, { options: ['close', 'closed', 'to close'], answer: 'close', explain: 'The base verb presents the doors closing as one complete event.' }] },
    ],
    guided: {
      scene: 'A visit to a bridge under repair',
      text: 'While [[0]] across the bridge, Maya saw two workers [[1]] the rail. While [[2]] by the safety inspector, the rail started to shake. [[3]] by a passing truck the previous day, it was already loose. [[4]] the visit, Maya filed her report.',
      blanks: [
        { options: ['walking', 'being walked', 'walked'], answer: 'walking', explain: 'Maya walks during the visit.' },
        { options: ['replacing', 'replaced', 'to replace'], answer: 'replacing', explain: 'The workers are in the middle of the job when Maya sees them.' },
        { options: ['being tested', 'testing', 'having tested'], answer: 'being tested', explain: 'The inspector was testing the rail when it shook.' },
        { options: ['Damaged', 'Damaging', 'Having damaged'], answer: 'Damaged', explain: 'The rail received the impact.' },
        { options: ['Having completed', 'Being completed', 'Have completed'], answer: 'Having completed', explain: 'Maya filed her report after the visit ended.' },
      ],
    },
    free: {
      scene: 'Five ways to shorten a clause',
      text: 'While we were driving to Manchester, we listened to music. → While [[0]], we listened to music. While Maya was being interviewed, she received a text. → While [[1]], Maya received a text. Because the device was damaged in transit, it failed. → [[2]], the device failed. After I had read the report, I called Ana. → [[3]], I called Ana. I saw them while they were swimming. → I saw them [[4]].',
      blanks: [
        { answer: 'driving to Manchester', explain: 'We did both actions during the journey.' },
        { answer: 'being interviewed', explain: 'Maya received the questions in an interview in progress.' },
        { answer: 'Damaged in transit', explain: 'The past participle describes the device’s condition.' },
        { answer: 'Having read the report', accepted: ['After reading the report'], explain: 'The reading came first. Both forms express that order.' },
        { answer: 'swimming', explain: 'Them refers to the people who were swimming.' },
      ],
    },
    write: [
      { scene: 'Active overlap', prompt: 'Rewrite with While + -ing. While the engineers were building the bridge, they noticed a crack.', answer: 'While building the bridge, the engineers noticed a crack.', strict: true, explain: 'The engineers both built and noticed.' },
      { scene: 'Ongoing passive', prompt: 'Rewrite with While being. While Maya was being interviewed, she mentioned the delay.', answer: 'While being interviewed, Maya mentioned the delay.', strict: true, explain: 'Maya receives the questions and mentions the delay.' },
      { scene: 'Clear subjects', prompt: 'Fix “While driving home, it started raining” with a full while clause. Use we as the subject of driving.', answer: 'While we were driving home, it started raining.', accepted: ['While we were driving home, it started to rain.'], strict: true, explain: 'The full clause names who was driving.' },
      { scene: 'Something you heard', prompt: 'Combine “I heard them” and “They were typing” with heard + object + -ing.', answer: 'I heard them typing.', strict: true, explain: 'Them identifies the people who were typing.' },
    ],
    mission: [
      { scene: 'A journey', prompt: 'Describe what you do during a journey. Include while + -ing.', answer: 'I listen to music while driving to Manchester.', accepted: ['while driving', 'while travelling', 'while walking'], explain: 'The same traveller does both activities.' },
      { scene: 'An interruption', prompt: 'Describe something that happened during an interview or a test. Begin with While being + past participle.', answer: 'While being interviewed, I received a reminder.', accepted: ['while being interviewed', 'while being tested', 'while being questioned'], explain: 'The subject both receives the ongoing action and experiences the interruption.' },
      { scene: 'Two moments', prompt: 'Use Having + past participle to describe an action you completed before a second action.', answer: 'Having finished my homework, I went out for a walk.', accepted: ['having finished', 'having completed', 'having checked', 'having read'], explain: 'The participle clause presents the action that you had already completed.' },
    ],
  },
}, { language: 'en', translate: false })
