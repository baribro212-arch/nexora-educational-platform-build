import type { Course, Instructor, LearningPath, Module } from './types'

type ModuleInput = [title: string, lessons: [title: string, minutes: number][]]

/** Lesson ids run l1, l2, … across the whole course. */
function modules(...input: ModuleInput[]): Module[] {
  let n = 0
  return input.map(([title, lessons]) => ({
    title,
    lessons: lessons.map(([lessonTitle, minutes]) => ({
      id: `l${++n}`,
      title: lessonTitle,
      minutes,
    })),
  }))
}

// Instructors are fictional, as the site's footer says.
const people = {
  ilse: {
    name: 'Ilse Brandt',
    role: 'Software engineer and teacher',
    bio: 'Ilse builds internal tools for hospitals and teaches evening programming classes. The lessons start from chores people already do by hand.',
  },
  tomasz: {
    name: 'Tomasz Wilk',
    role: 'Data engineer',
    bio: 'Tomasz has spent a decade looking after databases that other people write queries for, and teaches the habits that keep those queries honest.',
  },
  ngozi: {
    name: 'Ngozi Adeyemi',
    role: 'Finance lead for small companies',
    bio: 'Ngozi has kept the books for a bakery, a publisher and two software firms, and explains finance with the numbers those owners actually asked about.',
  },
  daniel: {
    name: 'Daniel Roth',
    role: 'Editor and writing coach',
    bio: 'Daniel edited reports for a public agency before coaching teams on writing. Most of the course is cutting.',
  },
  hana: {
    name: 'Hana Sato',
    role: 'Type and interface designer',
    bio: 'Hana has designed timetables, forms and two text typefaces, and teaches design through decisions you can defend.',
  },
  lucia: {
    name: 'Lucía Ferrer',
    role: 'Language teacher',
    bio: 'Lucía teaches Spanish and French to adults who have forty minutes a day at most, so every lesson ends with something said aloud.',
  },
  priya: {
    name: 'Priya Raman',
    role: 'Mathematics lecturer',
    bio: 'Priya teaches first-year students who were told they were not good at mathematics. Pictures come first and notation follows.',
  },
  marek: {
    name: 'Marek Novotný',
    role: 'Science writer',
    bio: 'Marek studied physics and now writes about biology, weather and the sky for general readers.',
  },
} satisfies Record<string, Instructor>

export const courses: Course[] = [
  {
    id: 'python-everyday',
    title: 'Python for everyday problems',
    category: 'Technology',
    level: 'Beginner',
    price: 0,
    published: '2026-03-02',
    summary: 'Write small programs that rename files, tidy lists and save you an afternoon.',
    overview:
      'You will learn enough Python to hand repetitive work to the computer. Each lesson adds one idea and uses it on a job you might have on your desk today. No earlier programming experience is needed.',
    objectives: [
      'Store and change information using variables, lists and dictionaries',
      'Repeat work with loops and make decisions with conditions',
      'Package a useful step as a function',
      'Read a file, change it and save the result',
    ],
    instructor: people.ilse,
    modules: modules(
      ['First steps', [['Values and names', 12], ['Lists of things', 14]]],
      ['Making decisions', [['Repeating with loops', 16], ['Choosing with if', 14]]],
      ['Real work', [['Writing a function', 18], ['Reading and writing files', 20]]],
    ),
  },
  {
    id: 'how-the-web-works',
    title: 'How the web works',
    category: 'Technology',
    level: 'Beginner',
    price: 24,
    published: '2026-05-18',
    summary: 'Follow a single click from your keyboard to a server and back again.',
    overview:
      'The web is a set of simple agreements between computers. This course follows one request from start to finish, so that terms such as DNS, HTTPS and cache become things you can picture.',
    objectives: [
      'Describe what happens between typing an address and seeing a page',
      'Read a URL and say what each part does',
      'Explain what HTTPS protects and what it does not',
      'Use browser developer tools to inspect a request',
    ],
    instructor: people.ilse,
    modules: modules(
      ['Finding a server', [['What a URL says', 10], ['Names into numbers', 12]]],
      ['The conversation', [['Requests and responses', 15], ['What HTTPS protects', 14]]],
      ['The page', [['From HTML to pixels', 16], ['Why caching matters', 13]]],
    ),
  },
  {
    id: 'sql-data',
    title: 'Asking questions with SQL',
    category: 'Technology',
    level: 'Intermediate',
    price: 39,
    published: '2026-08-10',
    summary: 'Turn a plain question into a query, and check that the answer is right.',
    overview:
      'SQL is how you ask a database a question. You will work with one small bookshop database throughout and learn to notice when a query runs without errors but answers something you did not ask.',
    objectives: [
      'Select, filter and sort rows',
      'Summarize data with GROUP BY',
      'Join tables without losing or doubling rows',
      'Check a result before you share it',
    ],
    instructor: people.tomasz,
    modules: modules(
      ['One table', [['Selecting rows', 14], ['Missing values', 12]]],
      ['Summaries', [['Grouping and counting', 18], ['Filtering groups', 14]]],
      ['Several tables', [['Joining two tables', 22], ['Checking your answer', 16]]],
    ),
  },
  {
    id: 'financial-statements',
    title: 'Reading financial statements',
    category: 'Business',
    level: 'Intermediate',
    price: 45,
    published: '2026-02-09',
    summary: 'Understand what three pages of numbers say about a company’s health.',
    overview:
      'Three statements describe almost any business: what it owns, what it earned and where its cash went. You will read all three for one bakery and see how they connect.',
    objectives: [
      'Explain what each of the three statements is for',
      'Tell profit and cash apart',
      'Calculate gross margin and the current ratio',
      'Spot questions worth asking an owner',
    ],
    instructor: people.ngozi,
    modules: modules(
      ['What a company has', [['The balance sheet', 16], ['Short term and long term', 14]]],
      ['What it earned', [['The income statement', 16], ['Margins', 15]]],
      ['Where cash went', [['Profit is not cash', 18], ['Reading all three together', 21]]],
    ),
  },
  {
    id: 'pricing-product',
    title: 'Pricing a small product',
    category: 'Business',
    level: 'Intermediate',
    price: 29,
    published: '2026-09-21',
    summary: 'Set a price you can explain, test it and change it without panic.',
    overview:
      'Most first prices are guesses. This course replaces the guess with three numbers: what it costs you, what customers would otherwise pay and how demand moves when the price does.',
    objectives: [
      'Work out a price floor from your costs',
      'Use alternatives to judge what customers will pay',
      'Calculate a break-even quantity',
      'Plan a fair price test',
    ],
    instructor: people.ngozi,
    modules: modules(
      ['Finding the floor', [['Fixed and variable costs', 14], ['Break-even', 16]]],
      ['Finding the ceiling', [['What else could they buy?', 13], ['How demand responds', 17]]],
      ['Putting it on the page', [['Designing tiers', 15], ['Changing a price', 12]]],
    ),
  },
  {
    id: 'writing-at-work',
    title: 'Clear writing at work',
    category: 'Business',
    level: 'Beginner',
    price: 0,
    published: '2026-10-05',
    summary: 'Write emails and reports that people finish, understand and act on.',
    overview:
      'Good work writing respects the reader’s time. You will practice on messages you already have to send: putting the point first, cutting what nobody needs and asking clearly for what you want.',
    objectives: [
      'Open with the point and the request',
      'Cut a draft by a third without losing meaning',
      'Replace vague wording with specifics',
      'Structure a one-page report',
    ],
    instructor: people.daniel,
    modules: modules(
      ['The reader', [['Who reads this, and why', 9], ['Point first', 11]]],
      ['The sentence', [['Cutting', 13], ['Saying who does what', 12]]],
      ['The document', [['Asking for something', 10], ['The one-page report', 17]]],
    ),
  },
  {
    id: 'typography-fundamentals',
    title: 'Typography fundamentals',
    category: 'Design',
    level: 'Beginner',
    price: 32,
    published: '2026-06-15',
    summary: 'Choose, size and space type so that people read without noticing it.',
    overview:
      'Typography is mostly spacing. You will learn the few measurements that decide whether text is comfortable, then apply them to a page of your own, one setting at a time.',
    objectives: [
      'Name the parts of a letter that affect legibility',
      'Set line length and line height together',
      'Build a type scale with few sizes',
      'Pair typefaces for a reason',
    ],
    instructor: people.hana,
    modules: modules(
      ['Letters', [['How a letter is built', 12], ['Choosing a text face', 14]]],
      ['Lines', [['Measure and leading', 15], ['Alignment and rag', 11]]],
      ['Pages', [['A scale with few sizes', 16], ['Pairing typefaces', 14]]],
    ),
  },
  {
    id: 'interface-design',
    title: 'Interface design in practice',
    category: 'Design',
    level: 'Intermediate',
    price: 49,
    published: '2026-11-02',
    summary: 'Design screens that stay usable with real content, errors and small phones.',
    overview:
      'A screen is a set of answers to questions people bring with them. You will redesign one booking form from first sketch to edge cases, and learn to justify each decision.',
    objectives: [
      'Give a screen one clear priority',
      'Group and align content so that structure is visible',
      'Design empty, loading and error states',
      'Run a short usability test',
    ],
    instructor: people.hana,
    modules: modules(
      ['Structure', [['One job per screen', 14], ['Grouping with space', 15]]],
      ['Behavior', [['Buttons and feedback', 14], ['Forms people finish', 18]]],
      ['Reality', [['Empty, loading, error', 16], ['Testing with five people', 20]]],
    ),
  },
  {
    id: 'color-that-works',
    title: 'Color that works',
    category: 'Design',
    level: 'Beginner',
    price: 24,
    published: '2026-01-12',
    summary: 'Build small palettes that hold together and remain readable for everyone.',
    overview:
      'Color looks like taste but behaves like a system. This course covers how colors change one another, how to measure contrast and how to give each color in a palette a job.',
    objectives: [
      'Describe a color by hue, lightness and chroma',
      'Predict how a background changes a color',
      'Check text contrast against a standard',
      'Assign every color in a palette one role',
    ],
    instructor: people.hana,
    modules: modules(
      ['Seeing', [['Hue, lightness, chroma', 12], ['Colors change each other', 13]]],
      ['Measuring', [['Contrast you can check', 14], ['Not by color alone', 11]]],
      ['Building', [['A palette with jobs', 17], ['Light and dark themes', 15]]],
    ),
  },
  {
    id: 'spanish-first',
    title: 'Spanish: first conversations',
    category: 'Languages',
    level: 'Beginner',
    price: 0,
    published: '2026-04-20',
    summary: 'Greet people, introduce yourself and order lunch, speaking from day one.',
    overview:
      'Six short conversations you are likely to have, taken apart and put back together. You will say everything aloud, because recognizing a phrase and producing it are different skills.',
    objectives: [
      'Greet people and ask how they are',
      'Introduce yourself and where you are from',
      'Use ser and estar in common phrases',
      'Order food and ask what it costs',
    ],
    instructor: people.lucia,
    modules: modules(
      ['Meeting people', [['Hello and goodbye', 9], ['Saying who you are', 12]]],
      ['Two verbs for “to be”', [['Ser: what something is', 13], ['Estar: how and where', 13]]],
      ['Out and about', [['Ordering lunch', 14], ['Numbers and prices', 12]]],
    ),
  },
  {
    id: 'french-pronunciation',
    title: 'French pronunciation',
    category: 'Languages',
    level: 'Beginner',
    price: 19,
    published: '2026-07-06',
    summary: 'Learn the sounds English lacks, and which letters to leave silent.',
    overview:
      'French spelling is more regular than it looks. You will learn the vowels that English does not have, the rules for silent endings and how words join up in a sentence.',
    objectives: [
      'Produce the vowels in tu, peu and sœur',
      'Hear and say the nasal vowels',
      'Predict which final consonants are silent',
      'Link words with liaison',
    ],
    instructor: people.lucia,
    modules: modules(
      ['Vowels', [['Tu and tout', 11], ['Nasal vowels', 14]]],
      ['Consonants', [['The French r', 12], ['Silent endings', 12]]],
      ['Sentences', [['Liaison', 15], ['Rhythm', 10]]],
    ),
  },
  {
    id: 'academic-english',
    title: 'Academic English writing',
    category: 'Languages',
    level: 'Advanced',
    price: 42,
    published: '2026-09-07',
    summary: 'Build an argument, use sources fairly and sound like yourself doing it.',
    overview:
      'Academic writing is an argument that shows its working. You will plan, draft and revise a short essay, with attention to the phrases that signal how certain you are.',
    objectives: [
      'Write a thesis someone could disagree with',
      'Structure a paragraph around one claim',
      'Paraphrase and cite a source accurately',
      'Match the strength of a claim to its evidence',
    ],
    instructor: people.daniel,
    modules: modules(
      ['The argument', [['A thesis worth defending', 16], ['One paragraph, one claim', 15]]],
      ['The sources', [['Paraphrase and quotation', 18], ['Hedging with care', 14]]],
      ['The draft', [['Linking ideas', 13], ['Revising in passes', 20]]],
    ),
  },
  {
    id: 'statistics-clear',
    title: 'Statistics without the fog',
    category: 'Mathematics',
    level: 'Beginner',
    price: 29,
    published: '2026-08-24',
    summary: 'Read averages, charts and survey results without being misled.',
    overview:
      'You meet statistics every day, usually attached to a claim. This course teaches the handful of ideas that help you judge those claims, with arithmetic you can do on paper.',
    objectives: [
      'Choose between the mean and the median',
      'Describe how spread out data is',
      'Explain why samples vary',
      'Tell correlation from cause',
    ],
    instructor: people.priya,
    modules: modules(
      ['Describing data', [['Mean and median', 13], ['Spread', 15]]],
      ['Samples', [['Why samples vary', 16], ['Margins of error', 16]]],
      ['Claims', [['Correlation and cause', 14], ['Reading a headline', 12]]],
    ),
  },
  {
    id: 'calculus-change',
    title: 'Calculus: the idea of change',
    category: 'Mathematics',
    level: 'Intermediate',
    price: 45,
    published: '2026-03-30',
    summary: 'See what derivatives and integrals mean before you learn the rules.',
    overview:
      'Calculus answers two questions: how fast is this changing, and how much has built up? You will meet both ideas as pictures first and then learn just enough notation to use them.',
    objectives: [
      'Interpret a derivative as a rate and a slope',
      'Differentiate powers and sums',
      'Interpret an integral as an accumulated total',
      'State how the two ideas are connected',
    ],
    instructor: people.priya,
    modules: modules(
      ['Rates', [['Speed at an instant', 15], ['Slope of a curve', 16]]],
      ['Derivatives', [['The power rule', 18], ['Finding a maximum', 20]]],
      ['Totals', [['Area under a curve', 17], ['The two ideas meet', 18]]],
    ),
  },
  {
    id: 'linear-algebra',
    title: 'Linear algebra, visually',
    category: 'Mathematics',
    level: 'Advanced',
    price: 54,
    published: '2026-10-19',
    summary: 'Treat matrices as movements of space, not as tables to memorize.',
    overview:
      'A matrix is an instruction for moving every point in space at once. Once you see that, the rules for multiplying, inverting and finding determinants stop being arbitrary.',
    objectives: [
      'Add and scale vectors geometrically',
      'Read a matrix as a transformation',
      'Explain why the order of multiplication matters',
      'Interpret determinants and eigenvectors',
    ],
    instructor: people.priya,
    modules: modules(
      ['Vectors', [['Arrows and lists', 14], ['Span and independence', 18]]],
      ['Matrices', [['A matrix moves space', 20], ['Doing one, then another', 19]]],
      ['What survives', [['Determinants as area', 17], ['Eigenvectors', 22]]],
    ),
  },
  {
    id: 'how-cells-work',
    title: 'How cells work',
    category: 'Science',
    level: 'Beginner',
    price: 24,
    published: '2026-05-04',
    summary: 'Tour the smallest living thing and learn how it feeds, builds and divides.',
    overview:
      'Every living thing is made of cells, and they solve the same problems you do: getting energy, following instructions and keeping the outside out. This course visits each part by asking what it is for.',
    objectives: [
      'Name the main parts of an animal cell and their jobs',
      'Explain how a membrane controls what enters',
      'Follow a gene from DNA to protein',
      'Describe the purpose of mitosis',
    ],
    instructor: people.marek,
    modules: modules(
      ['Inside and outside', [['The parts of a cell', 13], ['The membrane', 14]]],
      ['Energy and instructions', [['Where energy comes from', 16], ['From DNA to protein', 18]]],
      ['Making more', [['Cell division', 15], ['When control fails', 12]]],
    ),
  },
  {
    id: 'night-sky',
    title: 'A beginner’s night sky',
    category: 'Science',
    level: 'Beginner',
    price: 0,
    published: '2026-11-16',
    summary: 'Find your way around the sky with your eyes and a clear evening.',
    overview:
      'You need no telescope for this course, only a place away from streetlights. You will learn a few reliable landmarks and use them to find everything else.',
    objectives: [
      'Find north using the stars',
      'Explain why stars appear to move',
      'Tell a planet from a star',
      'Describe the cause of the Moon’s phases',
    ],
    instructor: people.marek,
    modules: modules(
      ['Landmarks', [['Finding north', 11], ['Orion and the winter sky', 12]]],
      ['Motion', [['Why the sky turns', 13], ['Phases of the Moon', 14]]],
      ['Wanderers', [['Planets or stars?', 10], ['Looking back in time', 13]]],
    ),
  },
  {
    id: 'climate-systems',
    title: 'The climate system',
    category: 'Science',
    level: 'Intermediate',
    price: 35,
    published: '2026-12-01',
    summary: 'Learn how sunlight, air, oceans and ice settle the temperature of a planet.',
    overview:
      'Climate is an energy budget. You will start with sunlight arriving at the Earth and add one part at a time until you can explain feedbacks, and read a climate chart with confidence.',
    objectives: [
      'Distinguish weather from climate',
      'Explain the greenhouse effect with an energy budget',
      'Describe one amplifying feedback',
      'Interpret a temperature anomaly chart',
    ],
    instructor: people.marek,
    modules: modules(
      ['The budget', [['Weather and climate', 11], ['Energy in, energy out', 16]]],
      ['The parts', [['The greenhouse effect', 17], ['What oceans do', 15]]],
      ['Change', [['Feedbacks', 16], ['Reading the record', 15]]],
    ),
  },
]

const courseById = new Map(courses.map((c) => [c.id, c]))

export const getCourse = (id: string | undefined) => (id ? courseById.get(id) : undefined)
export const courseLessons = (c: Course) => c.modules.flatMap((m) => m.lessons)
export const courseMinutes = (c: Course) => courseLessons(c).reduce((n, l) => n + l.minutes, 0)

export const featuredIds = ['typography-fundamentals', 'statistics-clear', 'python-everyday', 'night-sky']

export const paths: LearningPath[] = [
  {
    id: 'work-with-data',
    title: 'Work with data',
    summary: 'For people who are handed spreadsheets and asked what they mean.',
    outcome: 'By the end you can pull the figures yourself, summarize them and say how far they can be trusted.',
    courseIds: ['statistics-clear', 'python-everyday', 'sql-data'],
  },
  {
    id: 'design-clear-screens',
    title: 'Design clear screens',
    summary: 'For developers, founders and anyone who designs without the title.',
    outcome: 'By the end you can take a rough form or page, fix its type, color and structure, and explain each change.',
    courseIds: ['typography-fundamentals', 'color-that-works', 'interface-design'],
  },
  {
    id: 'run-a-small-business',
    title: 'Run a small business',
    summary: 'For owners who know their craft and now need to know their numbers.',
    outcome: 'By the end you can read your own accounts, set a price with reasons and write a proposal people answer.',
    courseIds: ['financial-statements', 'pricing-product', 'writing-at-work'],
  },
]
export const getPath = (id: string | undefined) => paths.find((p) => p.id === id)
