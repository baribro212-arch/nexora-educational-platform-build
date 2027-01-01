/** Prepared answers about studying. Subject questions are answered from the lessons instead. */
export const studyTopics: { keywords: string[]; text: string[] }[] = [
  {
    keywords: ['remember', 'forget', 'memorize', 'memory', 'spaced', 'repetition', 'retention'],
    text: [
      'Test yourself instead of rereading. Close the lesson and write down what you recall, then check. The effort of recalling is what strengthens the memory.',
      'Space the tests out: after a day, after three days, after a week. Each time you succeed, wait a little longer before the next one.',
    ],
  },
  {
    keywords: ['motivation', 'motivated', 'habit', 'consistent', 'consistency', 'procrastinate', 'procrastination', 'lazy', 'discipline'],
    text: [
      'Attach study to something you already do, such as the first coffee of the day, and make it small enough that skipping would feel silly. Ten minutes is fine.',
      'Plan for the missed day as well. Missing once is normal. Decide now what you will do the day after, even if it is only one practice task.',
    ],
  },
  {
    keywords: ['notes', 'note', 'notebook', 'summarize', 'highlight'],
    text: [
      'Write notes after a section, not during it, and in your own words. Copying can feel productive while your attention is elsewhere.',
      'End with two or three questions that the section answers. They become your review sheet, and they are quicker to use than a page of highlights.',
    ],
  },
  {
    keywords: ['exam', 'exams', 'test', 'revision', 'revise', 'prepare', 'cram'],
    text: [
      'Work backward from the date. Reserve the last two days for mixed practice only, and finish new material before then.',
      'Practice under the conditions of the exam: with a timer, without notes and with topics mixed together. Then spend most of your time on the questions you got wrong.',
    ],
  },
  {
    keywords: ['focus', 'concentrate', 'concentration', 'distracted', 'distraction', 'pomodoro', 'phone'],
    text: [
      'Work in short blocks with one stated aim, such as “finish the practice task for lesson 3”. Put your phone in another room, since having it nearby is a distraction in itself.',
      'When your attention fades, take a real break: stand up, and look at something far away. A different screen is not much of a rest.',
    ],
  },
]

export const suggestions = [
  'Explain the median',
  'What does HTTPS protect?',
  'Quiz me on typography',
  'How do I remember what I study?',
]
