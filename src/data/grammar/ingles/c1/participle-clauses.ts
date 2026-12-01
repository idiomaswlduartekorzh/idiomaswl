import { createSupplementalTopic } from '../create-supplemental-topic.ts'

export const advancedParticipleClauses = createSupplementalTopic({
  slug: 'advanced-participle-clauses-c1',
  order: '13',
  color: '#A16207',
  category: 'Clause compression',
  level: 'C1',
  title: 'Advanced participle clauses in English C1',
  shortTitle: 'Advanced participle clauses',
  metaTitle: 'Advanced participle clauses C1 | Having been working or repaired',
  description: 'Distinguish having done, having been doing, having been done and being done, and use supplementary -ing to express a result.',
  lead: 'Having been testing the device for hours and having been tested for hours look similar. The testing team performs the first action. The device receives the second. The verb after been gives you the voice, and having locates the activity before the main event.',
  outcomes: [
    'Distinguish a prior activity from an earlier completed action.',
    'Choose between an ongoing passive and an earlier passive event.',
    'Control subject reference and distinguish an accompanying action from a result.',
  ],
  guide: {
    goal: 'Condense a longer clause while preserving voice, duration and timing.',
    model: 'Having been reviewing the footage for hours, the team took a break.',
    formula: 'Having checked | Having been checking | Having been checked | While being checked',
    decisions: [
      'Identify who performs or receives the action. An opening clause normally takes its subject from the main clause.',
      'Use having + past participle to present an earlier action as complete. Use having been + verb-ing to foreground activity or duration leading up to the main event.',
      'Use having been + past participle for an earlier passive event. Use while being + past participle for a passive action in progress at the same time.',
      'Read a final comma + -ing clause against the whole sentence. The event in the main clause may produce the result expressed by -ing.',
    ],
    table: [
      ['Form', 'Focus', 'Example'],
      ['Having + past participle', 'Completed earlier action', 'Having checked every page, Maya sent the report.'],
      ['Having been + verb-ing', 'Earlier activity over time', 'Having been checking figures for hours, Maya took a break.'],
      ['Having been + past participle', 'Earlier passive event', 'Having been checked twice, the report was ready to send.'],
      ['While being + past participle', 'Overlapping passive event', 'While being checked, the report was found to contain an error.'],
    ],
    mistakes: [
      'Connect the opener to its actual actor. “Having been hanging the picture, the wall looked better” gives the wall an impossible role. Name the actor in a full clause to retain the wall as the main subject.',
      'Choose the participle after been carefully. In “having been installing updates” the subject installs them. In “having been updated” the subject receives the update.',
      'Use “while living in London” when an encounter happened during a stay. Use “having been living in London for six months” to emphasise the time that had already elapsed.',
    ],
  },
  seo: [
    {
      heading: 'Earlier completion and earlier activity',
      paragraphs: [
        '“Having reviewed all the footage, Maya filed her report” presents the review as complete. “Having been reviewing the footage for hours, Maya took a break” emphasises the time and effort leading up to the break. She may still have footage left to review.',
        'The perfect continuous can describe an activity that continued up to the main event or ended shortly before it. For simple overlap, use while + -ing. To say when he met people, write “While living in London, he met many wonderful people”. To foreground duration, write “Having been living in London for six months, he already knew his way around”.',
      ],
      table: [
        ['Full clause', 'Reduced clause'],
        ['After Maya had reviewed all the footage, she filed her report.', 'Having reviewed all the footage, Maya filed her report.'],
        ['Because Maya had been reviewing the footage for hours, she took a break.', 'Having been reviewing the footage for hours, Maya took a break.'],
      ],
    },
    {
      heading: 'An earlier passive event or a passive event in progress',
      paragraphs: [
        '“While being interviewed, Maya mentioned the delay” puts the comment during the interview. “Having been interviewed, Maya went home” puts the interview before the trip home. In both sentences, someone else interviews Maya.',
        '“Having installed all the software, the technician restarted the computer” puts the technician in charge of the installation. To keep the computer as the main subject, write “Once all the software had been installed, the computer was ready to use”. This full clause also makes clear that the software was what got installed.',
      ],
      table: [
        ['Timing', 'Reduced clause'],
        ['Earlier passive event', 'Having been warned twice, the operator stopped the test.'],
        ['Passive action in progress', 'While being warned about the fault, the operator heard an alarm.'],
      ],
    },
    {
      heading: 'Keep both subjects when they differ',
      paragraphs: [
        '“Having been inviting guests all week, it was clear that they were over budget” leaves the inviting without the right subject. Write “It became clear that they were over budget after they had spent a week inviting guests”.',
        '“Having been hanging the picture, the wall looked better” attaches the opener to the wall. “After we hung the picture, the wall looked better” assigns each action or state to its own subject. In “After hanging the picture, we stepped back to look”, we both hung the picture and stepped back.',
        'A perfect continuous passive such as “had been being tested” is possible but can be heavy. “The tests had been running for hours” keeps the focus on duration. “The device had been under test for hours” keeps the device as the subject.',
      ],
    },
    {
      heading: 'A final -ing clause can give the result',
      paragraphs: [
        'In “The storm damaged the power lines, leaving several streets without electricity”, the power-line damage caused the outage. Read leaving against the whole preceding event.',
        'Compare “Maya walked home, talking to Ana on the phone”, where talking accompanies walking. If the relation is unclear, state it with while for overlap or so for a result.',
        'The fixed phrase “That said” works differently. It introduces a qualification about the previous statement. In “The figures are preliminary. That said, we can continue the discussion”, that refers to what was just said.',
      ],
      table: [
        ['Participle clause', 'Full sentence'],
        ['The pump failed, flooding the basement.', 'The pump failed, so the basement flooded.'],
        ['Maya walked home, talking to Ana on the phone.', 'Maya walked home while she was talking to Ana on the phone.'],
      ],
    },
  ],
  visual: {
    mode: 'transformation',
    teacherLens: 'Compare where each activity belongs in time and whether the subject acts or receives the action.',
    graphicPrompt: 'Follow each full verb phrase to the form that preserves its meaning.',
    scene: [
      ['had finished', 'having finished'],
      ['had been waiting', 'having been waiting'],
      ['had been warned twice', 'having been warned twice'],
      ['was being interviewed', 'while being interviewed'],
    ],
    learnerModes: ['visual: compare timelines', 'analytical: check voice and duration', 'writing: choose a clear subject'],
    practiceVerbs: ['Distinguish', 'Compare', 'Complete', 'Transform', 'Edit', 'Apply'],
    reviewFocus: ['earlier completion', 'duration up to a past event', 'earlier passive', 'supplementary result'],
  },
  practice: {
    choice: [
      { scene: 'Work still in progress', prompt: '___ the footage for three hours, Maya took a break halfway through the review.', options: ['Having reviewed all', 'Having been reviewing', 'Having been reviewed', 'Having reviewing'], answer: 'Having been reviewing', explain: 'Maya had been working for some time and the review was still unfinished.' },
      { scene: 'A job already complete', prompt: '___ every camera feed and filed his notes, the technician switched off the monitor.', options: ['Having been checked', 'Being checked', 'Having checked', 'Having been checking'], answer: 'Having checked', explain: 'The technician completed both tasks before switching off the monitor.' },
      { scene: 'An earlier warning', prompt: 'The operator had received two warnings. “___ twice the day before, the operator recognised the alarm instantly.”', options: ['Having been warned', 'While being warned', 'Having warned the staff', 'Having been warning others'], answer: 'Having been warned', explain: 'Choose the passive form if the operator received the earlier warnings.' },
      { scene: 'During the test', prompt: 'The technician was still testing the device when it failed. What wording keeps the device as the main subject? “___, the device failed.”', options: ['Having tested the device', 'Having been tested', 'While testing the device', 'While being tested'], answer: 'While being tested', explain: 'The device received the action and the test was still in progress.' },
      { scene: 'Cause and effect', prompt: 'What does the final -ing clause express in “The pump failed, flooding the basement”?', options: ['An action completed beforehand', 'A result of the failure', 'The purpose of the failure', 'An unrelated event'], answer: 'A result of the failure', explain: 'The failure led to the flooding.' },
      { scene: 'Clear agency', prompt: 'The installers hung the picture and the wall looked better afterwards. Which rewrite uses after and keeps the wall as the main subject?', options: ['Having been hanging the picture, the wall looked better.', 'Having hung the picture, the wall looked better.', 'After the installers hung the picture, the wall looked better.', 'While hanging the picture, the wall looked better.'], answer: 'After the installers hung the picture, the wall looked better.', explain: 'The full after clause names the installers as the people who hung it.' },
    ],
    dual: [
      { scene: 'Hours of testing', prompt: '[[0]] the unit since dawn, the engineers took a break halfway through the final test. [[1]] twice the day before, the backup unit was cleared for use.', blanks: [{ options: ['Having tested all of', 'Having been testing', 'Having been tested'], answer: 'Having been testing', explain: 'The engineers had been doing the work for hours and had a test left to finish.' }, { options: ['While testing', 'Having been testing', 'Having been tested'], answer: 'Having been tested', explain: 'The unit received the tests the day before.' }] },
      { scene: 'Before and during an interview', prompt: '[[0]] about the interview format the previous day, the candidate knew what to expect. [[1]] by the panel, she paused to ask for clarification.', blanks: [{ options: ['Having been briefed', 'While being briefed', 'Having been briefing others'], answer: 'Having been briefed', explain: 'The candidate received the briefing before the interview.' }, { options: ['Having been interviewed', 'While being interviewed', 'While interviewing'], answer: 'While being interviewed', explain: 'The pause came during the interview that the candidate was taking.' }] },
      { scene: 'Living abroad', prompt: '[[0]] in London, Sam met a neighbour on his way home. The neighbour dropped his keys, [[1]] Sam an excuse to introduce himself.', blanks: [{ options: ['While living', 'Having been lived', 'Being living'], answer: 'While living', explain: 'Sam lived there at the time of the encounter.' }, { options: ['having given', 'having been given', 'giving'], answer: 'giving', explain: 'Dropping the keys created an opportunity for Sam to speak.' }] },
    ],
    guided: {
      scene: 'A lab inspection',
      text: '[[0]] for six weeks already, the lead engineer knew where to look for the fault. [[1]] the logs, she wrote a summary. [[2]] earlier that morning, the backup unit was ready to use. [[3]] by the engineer, the main unit suddenly shut down. The shutdown interrupted the trial, [[4]] the team to repeat the final test.',
      blanks: [
        { options: ['Having been monitoring the unit', 'Having been monitored by the unit', 'Having monitor the unit'], answer: 'Having been monitoring the unit', explain: 'The engineer’s familiarity grew over six weeks of monitoring.' },
        { options: ['Having checked', 'Having been checked', 'While being checked'], answer: 'Having checked', explain: 'She finished checking before writing the summary.' },
        { options: ['While being tested', 'Having been tested', 'Having been testing'], answer: 'Having been tested', explain: 'The unit was tested earlier and was now ready.' },
        { options: ['While testing', 'Having tested', 'While being tested'], answer: 'While being tested', explain: 'The shutdown occurred during the test.' },
        { options: ['having forced', 'being forced', 'forcing'], answer: 'forcing', explain: 'Having to repeat the test was a consequence of the shutdown.' },
      ],
    },
    free: {
      scene: 'Keep each time relationship',
      text: 'Rewrite each sentence with the cue shown. Because she had been analysing the footage for hours, Maya took a break. (Having) → [[0]], Maya took a break. After he had received the approval, he began production. (Having) → [[1]], he began production. After the device had been repaired, it passed inspection. (Having) → [[2]], the device passed inspection. While the witness was being questioned, she asked for water. (While) → [[3]], the witness asked for water. The pipe burst and as a result flooded the basement. (-ing) → The pipe burst, [[4]].',
      blanks: [
        { answer: 'Having been analysing the footage for hours', accepted: ['Having been analyzing the footage for hours'], explain: 'The perfect continuous foregrounds the hours leading up to the break.' },
        { answer: 'Having received the approval', explain: 'Receiving approval was complete before production began.' },
        { answer: 'Having been repaired', explain: 'The device received the repair before the inspection.' },
        { answer: 'While being questioned', explain: 'The witness was receiving the questions when she asked for water.' },
        { answer: 'flooding the basement', explain: 'The burst pipe caused the flooding.' },
      ],
    },
    write: [
      { scene: 'Prior duration', prompt: 'Rewrite with Having been + -ing. Because Maya had been reviewing the footage for hours, she took a break.', answer: 'Having been reviewing the footage for hours, Maya took a break.', strict: true, explain: 'Maya performs the activity over a period leading up to her break.' },
      { scene: 'Prior passive', prompt: 'Rewrite with Having been + past participle. After the technician repaired the device, the device passed inspection.', answer: 'Having been repaired by the technician, the device passed inspection.', accepted: ['Having been repaired, the device passed inspection.'], strict: true, explain: 'The device receives the repair before passing inspection.' },
      { scene: 'Two subjects', prompt: 'Repair “Having been hanging the picture, the wall looked better”. Begin with After we hung, and keep the wall as the subject of looked.', answer: 'After we hung the picture, the wall looked better.', strict: true, explain: 'We hung the picture. The wall looked better.' },
      { scene: 'A consequence', prompt: 'Join “The storm crossed the coast” and “It damaged several power lines” with a final comma + -ing clause.', answer: 'The storm crossed the coast, damaging several power lines.', strict: true, explain: 'The final clause gives a result of the storm crossing the coast.' },
    ],
    mission: [
      { scene: 'A deadline', prompt: 'Describe a decision made after a long period of work. Open with Having been + -ing.', answer: 'Having been monitoring the readings all night, we decided to stop the trial.', accepted: ['having been monitoring', 'having been reviewing', 'having been working', 'having been testing'], explain: 'Mention the activity and its duration or starting point, then name the decision.' },
      { scene: 'An earlier intervention', prompt: 'Use Having been + past participle to explain why an object was ready to use again.', answer: 'Having been serviced the previous day, the lift was ready to use again.', accepted: ['having been serviced', 'having been repaired', 'having been checked', 'having been inspected'], explain: 'The object receives the earlier action and becomes the main subject.' },
      { scene: 'An outcome', prompt: 'Write a one-sentence incident report with a final comma + -ing clause that states the result.', answer: 'The fault disabled the signal, causing delays along the line.', accepted: ['causing delays', 'forcing the team', 'leaving the building', 'flooding the basement'], explain: 'The reader should be able to replace the final clause with so + a full clause.' },
    ],
  },
}, { language: 'en', translate: false })
