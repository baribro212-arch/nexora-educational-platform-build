import type { CourseContent } from '../types'

// Paragraphs that start with "code:" are shown as code samples.
const content: Record<string, CourseContent> = {
  'typography-fundamentals': {
    lessons: [
      {
        body: [
          'Letters sit on a baseline. The height of a lowercase x, called the x-height, decides how large a typeface looks. Strokes that rise above it are ascenders, and those that drop below the baseline are descenders.',
          'Two typefaces at 16 pixels can look very different in size, because the number measures the body of the type and not the letters. Compare the x-height when you swap one for another.',
        ],
        practice: 'Set the word “handgloves” in three typefaces at the same size. Draw a line along the top of the x in each.',
      },
      {
        body: [
          'A text face must survive small sizes and long reading. Look for open shapes, generous spacing and letters that cannot be confused. Test Il1 and O0 if your text contains codes.',
          'Set a real paragraph from your project, including numbers, accents and punctuation. A typeface can look beautiful in its name and fail on a phone number.',
        ],
        practice: 'Choose two candidates and set the same paragraph in each. Read both for a minute, then note where you stumbled.',
      },
      {
        body: [
          'The measure is the length of a line. For continuous reading, aim for about 45 to 75 characters. Longer lines make it hard to find the start of the next one, and shorter lines break up phrases.',
          'Leading, the distance between lines, depends on the measure. Longer lines need more. Around 1.5 times the type size suits body text, while large headings need closer to 1.1.',
        ],
        practice: 'Take a paragraph and set it at 40, 65 and 110 characters. Adjust the leading until each one reads comfortably.',
      },
      {
        body: [
          'Left-aligned text keeps word spaces even and gives the eye a fixed edge to return to. The uneven right side is called the rag. A good rag is gently uneven, without steps or holes.',
          'Justified text makes both edges straight by stretching spaces. In narrow columns this opens visible gaps. Use it only with hyphenation and a wide enough column.',
        ],
        practice: 'Justify a narrow column and squint at it. Look for white rivers running down through the text, then set it back to left.',
      },
      {
        body: [
          'Most pages need four or five sizes. Give each a job: text, caption, subheading, heading and perhaps one display size. If two sizes are hard to tell apart, readers see a mistake instead of a hierarchy.',
          'Size is only one tool. Weight, space and position also show importance. A heading the same size as the text can work well if it is bold and has room above it.',
        ],
        practice: 'List every text size on a page you have made. Reduce the list to five and decide what each one is for.',
      },
      {
        body: [
          'Start with one family and its weights. Add a second only when it does something the first cannot, such as setting code or giving long articles a different texture from the controls around them.',
          'When you do pair, choose clear contrast or clear kinship. Two similar sans serifs look like an accident. Matching x-heights helps different typefaces sit in the same line.',
        ],
        practice: 'Design a small page in one family. Then add a second typeface and write down the reason in one sentence.',
      },
    ],
    quiz: [
      { q: 'What does the x-height measure?', options: ['The height of lowercase letters such as x', 'The height of capitals', 'The space between lines', 'The width of the letter x'], why: 'It runs from the baseline to the top of a lowercase x and strongly affects apparent size.' },
      { q: 'What is a comfortable line length for continuous reading?', options: ['45 to 75 characters', '20 to 30 characters', '100 to 120 characters', 'As wide as the screen'], why: 'The eye can find the next line easily, and phrases are not broken too often.' },
      { q: 'A line of text gets longer. What should happen to the leading?', options: ['It should increase', 'It should decrease', 'It should stay at 1.0', 'It should match the margin'], why: 'More space between lines helps the eye travel back to the right place.' },
      { q: 'What is the risk of justified text in a narrow column?', options: ['Uneven gaps between words', 'Smaller letters', 'Ragged edges', 'Missing accents'], why: 'With few words on a line, the spaces must stretch to fill it.' },
      { q: 'When is a second typeface justified?', options: ['When it does a job the first cannot', 'Always, for variety', 'When the page looks empty', 'When the first has many weights'], why: 'One family often covers everything. Add another only for a reason you can state.' },
    ],
  },
  'interface-design': {
    lessons: [
      {
        body: [
          'Write down the question a person arrives with. On our booking form it is “Can I come on Saturday at three?” The screen should answer that before it asks for a phone number.',
          'Give the screen one primary action and make everything else quieter. If two buttons shout equally, people stop to work out the difference. Secondary actions can be plain text.',
        ],
        practice: 'Take a screenshot of a form you use. Write its one job in a sentence, and circle everything that does not help.',
      },
      {
        body: [
          'Things that are close together look related. Before adding a box or a line, try moving items nearer or farther apart. A label should be closer to its own field than to the one above.',
          'Use a small set of spacing values, such as 4, 8, 16, 24, 40 and 64. The exact numbers matter less than using them consistently, because repeated distances let people see the structure.',
        ],
        practice: 'Remove every border from a screen and restore its groups using space alone. Put back only the lines you miss.',
      },
      {
        body: [
          'Label a button with what it does: “Book table”, not “Submit”. The person should be able to predict the result without reading anything around it.',
          'Respond to every press within about a tenth of a second, even if the work takes longer. Show that the press was received, then show the result where the person is looking.',
        ],
        practice: 'List the buttons in your form. For each, write what the person sees immediately, and after success and failure.',
      },
      {
        body: [
          'Every field costs effort. Remove those you can do without, work out or ask for later. Keep labels visible above the fields, because placeholder text disappears as soon as it is needed.',
          'Put an error beside its field and say how to fix it: “Enter a date after today” helps, while “Invalid input” does not. Never clear what the person has already typed.',
        ],
        practice: 'Cut your booking form to the fewest fields that still work. Write an error message for each one that remains.',
      },
      {
        body: [
          'Most designs show a perfect screen. Real ones are empty on the first day, slow on a train and sometimes broken. Design those states too, since new customers meet them first.',
          'An empty state should say what will appear here and how to begin. A loading state should hold the layout steady. An error should explain what happened and offer a way forward.',
        ],
        practice: 'Draw the booking list with no bookings, with one and with forty. Add the screen that appears when the connection fails.',
      },
      {
        body: [
          'Give a person a realistic task and watch. “Book a table for Saturday” is a task. “What do you think of this page?” is not. Stay quiet when they hesitate, as the hesitation is what you came for.',
          'A handful of people is enough to reveal the biggest problems. Fix those, then test again with others. Several small rounds teach more than one large study at the end.',
        ],
        practice: 'Write three tasks for your form and watch two people try them. Note where each one paused.',
      },
    ],
    quiz: [
      { q: 'Which button label is best on a booking form?', options: ['Book table', 'Submit', 'OK', 'Continue to next'], why: 'It tells people exactly what will happen when they press it.' },
      { q: 'What should you try before adding a box around related items?', options: ['Moving them closer together', 'Making them bold', 'Changing their color', 'Adding an icon'], why: 'Closeness already signals that items belong together.' },
      { q: 'What is wrong with using placeholder text as the only label?', options: ['It disappears when typing starts', 'It is too large', 'It cannot be translated', 'It slows the page'], why: 'People lose the label at the moment they might want to check it.' },
      { q: 'Which error message is most helpful?', options: ['Enter a date after today', 'Invalid input', 'Error 422', 'Something went wrong'], why: 'It names the problem and the way to fix it.' },
      { q: 'During a usability test, a person hesitates. What should you do?', options: ['Wait and watch', 'Explain the screen', 'Move to the next task', 'Ask if they like it'], why: 'The hesitation shows where the design is unclear. Helping would hide it.' },
    ],
  },
  'color-that-works': {
    lessons: [
      {
        body: [
          'Three properties describe a color. Hue is its family, such as green or red. Lightness runs from black to white. Chroma is strength, from gray to vivid.',
          'When a palette feels wrong, name the property that is off. Usually several colors share the same lightness and compete with each other. Change that before you change any hue.',
        ],
        practice: 'Pick five colors from a photograph. Arrange them by lightness alone, then convert the image to grayscale to check.',
      },
      {
        body: [
          'A color never appears alone. The same gray looks lighter on black than on white, and slightly warm beside blue. The eye measures differences, not absolute values.',
          'So judge a color where it will be used. A green chosen in a picker on white may turn heavy on a dark header. Small areas and thin text also look paler than large blocks.',
        ],
        practice: 'Put the same mid-gray square on a dark and a light background. Adjust one until they look equal, then compare their values.',
      },
      {
        body: [
          'Contrast between text and background can be calculated. The widely used WCAG guidelines ask for a ratio of at least 4.5 to 1 for normal text and 3 to 1 for large text.',
          'Black on white reaches 21 to 1. Light gray text often falls below 4.5, which makes it a struggle in sunlight or for older eyes. Use a contrast checker, not your own judgment on a good monitor.',
        ],
        practice: 'Check every text color on a page you use. Darken each failing color just enough to pass.',
      },
      {
        body: [
          'Around one in twelve men and one in two hundred women have some form of color vision deficiency. For many of them, red and green are hard to separate.',
          'Add a second signal whenever color carries meaning. Use a word, an icon or a position. A chart can label its lines directly, and an error can say “error”.',
        ],
        practice: 'View a screen in grayscale. List any meaning that vanished, and add a second signal for it.',
      },
      {
        body: [
          'Write a job next to each color: background, text, quiet text, border and action. If a color has no job, remove it. If a job has two colors, choose one.',
          'Reserve the strongest color for what people can act on. When links, headings and decoration all share it, it no longer shows where to press.',
        ],
        practice: 'Build a palette with five roles. Apply it to a real page without adding a sixth color.',
      },
      {
        body: [
          'A dark theme is not an inverted light theme. Pure white on pure black can glare, and vivid colors seem to vibrate. Use a very dark gray, slightly softened text and less saturated accents.',
          'Show depth with lightness, because shadows hardly appear on dark surfaces. Then check the contrast again, since every pair of colors has changed.',
        ],
        practice: 'Make a dark version of your five roles. Keep the names and change only the values.',
      },
    ],
    quiz: [
      { q: 'Which property separates a pale green from a dark green?', options: ['Lightness', 'Hue', 'Chroma', 'Contrast ratio'], why: 'Both belong to the same hue family but sit at different points from black to white.' },
      { q: 'What ratio does WCAG AA ask for with normal text?', options: ['4.5 to 1', '3 to 1', '2 to 1', '21 to 1'], why: 'Large text may use 3 to 1, while normal text needs at least 4.5 to 1.' },
      { q: 'Why does the same gray look different on black and on white?', options: ['The eye judges differences between neighbors', 'The screen changes it', 'Gray has no hue', 'Black reflects more light'], why: 'Perception is relative, so the surroundings shift how light a color seems.' },
      { q: 'A chart uses red and green lines. What is the best fix?', options: ['Label the lines directly', 'Make the lines thicker', 'Use brighter red', 'Add a shadow'], why: 'A label carries the meaning for people who cannot separate the colors.' },
      { q: 'Where should the strongest color in a palette go?', options: ['On things people can act on', 'On the background', 'On every heading', 'Wherever space is empty'], why: 'Used sparingly, it shows people where to press.' },
    ],
  },
}

export default content
