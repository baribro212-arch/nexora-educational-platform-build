import type { CourseContent } from '../types'

// Paragraphs that start with "code:" are shown as code samples.
const content: Record<string, CourseContent> = {
  'statistics-clear': {
    lessons: [
      {
        body: [
          'The mean adds everything and divides by the count. The median is the middle value once the data is in order. For 2, 3, 3, 4 and 18, the mean is 6 and the median is 3.',
          'One large value pulls the mean but hardly moves the median. That is why incomes and house prices are usually reported as medians. If the two differ a lot, ask what is pulling.',
        ],
        practice: 'Write down how long your last seven meals took. Find the mean and the median, and say which describes a normal meal.',
      },
      {
        body: [
          'Two classes can both average 70 and be very different. In one, everybody scored near 70. In the other, half failed and half did brilliantly. An average without a spread tells half the story.',
          'The standard deviation is, roughly, the typical distance from the mean. When data has the familiar bell shape, about 68 percent of values fall within one standard deviation and about 95 percent within two.',
        ],
        practice: 'Invent two sets of five numbers with a mean of 10: one tight and one wide. Describe the difference in a sentence.',
      },
      {
        body: [
          'Draw twenty people at random from a city and work out their average height. Draw twenty others and the answer changes a little. Nothing went wrong: samples vary, and chance alone explains it.',
          'Larger samples vary less, but slowly. To halve the variation you need four times as many people. How the sample was chosen matters more, because a large biased sample is precisely wrong.',
        ],
        practice: 'Toss a coin 10 times and count heads. Repeat five times and note the range. Then try it with 40 tosses.',
      },
      {
        body: [
          'A poll says 52 percent, plus or minus 3. That means the method usually lands within 3 points of the true figure. The range from 49 to 55 includes both sides of half, so the poll does not show a clear lead.',
          'The margin covers only the luck of the draw. It does not cover leading questions, or people who decline to answer. Those errors can be larger, and no formula prints them beside the result.',
        ],
        practice: 'Find a poll in the news. Write its range and decide whether the headline survives it.',
      },
      {
        body: [
          'Ice cream sales and drownings rise together. Neither causes the other, because hot weather drives both. When two things move together, consider cause, reverse cause, a shared cause and coincidence.',
          'Experiments help because they assign people at random. Shared causes then spread evenly over both groups, so a difference in the result is likely to come from the treatment.',
        ],
        practice: 'People who own more books tend to live longer. List three explanations that do not involve reading.',
      },
      {
        body: [
          '“Risk doubles” may mean from 1 in 10 to 2 in 10, or from 1 in a million to 2 in a million. Always look for the starting point, since a relative change says nothing without it.',
          'Ask four questions of any claim. Compared with what? How many people? Who was left out? Who is telling me? You will not always find the answers, but their absence is useful to know.',
        ],
        practice: 'Take a headline with a percentage in it. Rewrite it using actual numbers of people.',
      },
    ],
    quiz: [
      { q: 'What is the median of 2, 3, 3, 4, 18?', options: ['3', '6', '4', '18'], why: 'The middle of the five ordered values is the third one, which is 3.' },
      { q: 'In a bell-shaped distribution, about how much data lies within one standard deviation of the mean?', options: ['68%', '95%', '50%', '99%'], why: 'About 68 percent lies within one standard deviation and about 95 percent within two.' },
      { q: 'You want to halve the variation between samples. How much larger must each one be?', options: ['4 times', '2 times', '8 times', '10 times'], why: 'Variation shrinks with the square root of the sample size, and the square root of 4 is 2.' },
      { q: 'A poll shows 52% with a margin of 3 points. Is there a clear majority?', options: ['No, the range includes 50%', 'Yes, 52 is more than 50', 'Yes, the margin is small', 'No, polls are always wrong'], why: 'The plausible range runs from 49 to 55 percent, which includes values below half.' },
      { q: 'Why do experiments assign people at random?', options: ['To spread other causes evenly between groups', 'To make the sample larger', 'To save time', 'To remove all variation'], why: 'With other causes balanced, a difference is more likely to come from the treatment.' },
    ],
  },
  'calculus-change': {
    lessons: [
      {
        body: [
          'Drive 120 kilometers in two hours and your average speed is 60. Yet the speedometer shows a number at each moment. What can speed mean at an instant, when no time passes?',
          'Measure over an hour, then a minute, then a second. The averages settle towards one value. That value is the instantaneous speed, and the act of closing in on it is called a limit.',
        ],
        practice: 'If distance is t², find the average speed between t = 3 and 4, then 3 and 3.1, then 3 and 3.01. Say what the numbers approach.',
      },
      {
        body: [
          'Draw a curve and zoom in on one point. The closer you look, the straighter it becomes. The slope of that straight line is the derivative at that point.',
          'A positive slope means the quantity is rising, a negative slope means it is falling, and zero means it is level. The derivative is a new function that tells you the slope everywhere.',
        ],
        practice: 'Sketch a hill and a valley. Under it, sketch the slope: above zero where the curve rises and below zero where it falls.',
      },
      {
        body: [
          'For powers there is a simple pattern: the derivative of xⁿ is n·xⁿ⁻¹. Bring the power down in front and reduce it by one. So x² becomes 2x, and x³ becomes 3x².',
          'Sums are handled one term at a time, and constant multiples stay in front. The derivative of 4x² + 5x + 7 is 8x + 5. The 7 disappears because a constant does not change.',
        ],
        practice: 'Differentiate x⁵, 3x² and 2x³ − 4x + 9. The answers are 5x⁴, 6x and 6x² − 4.',
      },
      {
        body: [
          'At the top of a smooth hill, the slope is zero. To find a maximum, set the derivative equal to zero and solve. Then check both sides, because valleys are level too.',
          'With 20 meters of fence you can enclose a rectangle of width x and height 10 − x. The area is 10x − x², with derivative 10 − 2x. That is zero at x = 5, so the best shape is a square.',
        ],
        practice: 'Repeat the fence problem with 20 meters for three sides, using a wall as the fourth. The best depth is 5 and the width is 10.',
      },
      {
        body: [
          'If you travel at a steady 50 for two hours, the distance is 100, which is the area of a rectangle on a graph of speed against time. When speed changes, the area under the curve still gives distance.',
          'To find it, fill the region with thin rectangles and add them up. Make them thinner and the total settles towards the true area. That limit is the integral.',
        ],
        practice: 'Estimate the area under y = x² from 0 to 1 using four rectangles measured at their midpoints. You should get about 0.33.',
      },
      {
        body: [
          'Differentiation and integration undo each other. If you add up a rate of change over time, you get the total change. This is the fundamental theorem of calculus.',
          'So to find an area, look for a function whose derivative is the curve. For x² that function is x³/3. Between 0 and 1 it rises from 0 to 1/3, which is the area you estimated in the last lesson.',
        ],
        practice: 'Find the area under y = 2x from 0 to 3 with this method. Check it as a triangle: the answer is 9.',
      },
    ],
    quiz: [
      { q: 'What does a derivative tell you?', options: ['The rate of change at a point', 'The area under a curve', 'The highest value', 'The average of a function'], why: 'It is the slope of the curve at a point, which is how fast the quantity is changing there.' },
      { q: 'What is the derivative of x³?', options: ['3x²', 'x²', '3x', 'x⁴/4'], why: 'Bring the power down and reduce it by one.' },
      { q: 'What is the derivative of 4x² + 5x + 7?', options: ['8x + 5', '8x + 12', '4x + 5', '8x² + 5'], why: 'Each term is handled separately, and the constant 7 contributes nothing.' },
      { q: 'What is the slope at the top of a smooth hill?', options: ['Zero', 'One', 'The largest possible', 'Undefined'], why: 'The curve is level at that moment, between rising and falling.' },
      { q: 'What is the area under y = x² from 0 to 1?', options: ['1/3', '1/2', '1', '2/3'], why: 'The function x³/3 has derivative x², and it rises by 1/3 between 0 and 1.' },
    ],
  },
  'linear-algebra': {
    lessons: [
      {
        body: [
          'A vector can be an arrow with a length and direction, or a list of numbers such as (3, 2). They are the same thing seen twice: go 3 to the right and 2 up.',
          'To add vectors, walk along one and then the other. In numbers, add each position: (3, 2) + (1, −1) = (4, 1). To scale one, stretch the arrow: 2 × (3, 2) = (6, 4).',
        ],
        practice: 'Draw (2, 1) and (−1, 2). Add them on paper and then with numbers, and check that the results agree.',
      },
      {
        body: [
          'The span of some vectors is everywhere you can reach by scaling and adding them. Two arrows in different directions span the whole plane. Two along the same line span only that line.',
          'Vectors are independent if none of them can be built from the others. A dependent vector adds nothing to the span, like a second set of directions along the same road.',
        ],
        practice: 'Decide whether (1, 2) and (2, 4) are independent. Then replace one so that together they span the plane.',
      },
      {
        body: [
          'Follow two arrows: (1, 0) and (0, 1). A matrix records where they land, one in each column. Since everything else is built from these two, the matrix decides where every point goes.',
          'code:| 0  -1 |   (1, 0) lands on (0, 1)\n| 1   0 |   (0, 1) lands on (-1, 0)',
          'This matrix turns the plane a quarter turn counterclockwise. Grid lines stay straight, parallel and evenly spaced, and the origin stays fixed. That is what “linear” means.',
        ],
        practice: 'Write the matrix that doubles every width and leaves heights alone. Start by asking where the two arrows land.',
      },
      {
        body: [
          'Multiplying matrices means doing one movement after another. The product AB does B first and then A, because B stands next to the vector it acts on.',
          'Order matters. Rotate a quarter turn and then stretch sideways, and the result differs from stretching first. With paper in your hands this is obvious, and the algebra simply agrees.',
        ],
        practice: 'Draw an L on paper. Rotate it and then mirror it left to right. Start again in the opposite order and compare.',
      },
      {
        body: [
          'A matrix turns the unit square into a parallelogram. The determinant is the area of that shape. For a matrix with rows (a, b) and (c, d), it is ad − bc.',
          'A determinant of 3 makes every area three times as large. A negative one means the plane was flipped over. Zero means it was flattened onto a line or a point, so no inverse can undo it.',
        ],
        practice: 'Find the determinant of the matrix with rows (2, 1) and (4, 2). Explain the answer by looking at its columns.',
      },
      {
        body: [
          'Most vectors change direction when a matrix acts on them. A few only stretch, shrink or reverse. These are eigenvectors, and the amount of stretching is the eigenvalue.',
          'They show the natural axes of a movement. For a matrix that stretches widths by 3 and heights by 2, the horizontal and vertical arrows are eigenvectors, with eigenvalues of 3 and 2.',
        ],
        practice: 'Explain why a quarter turn of the plane has no real eigenvectors. Picture where any arrow would have to land.',
      },
    ],
    quiz: [
      { q: 'What is (3, 2) + (1, −1)?', options: ['(4, 1)', '(4, 3)', '(2, 3)', '(3, −2)'], why: 'Add each position separately: 3 + 1 and 2 + (−1).' },
      { q: 'What do the columns of a 2×2 matrix tell you?', options: ['Where (1, 0) and (0, 1) land', 'The size of the plane', 'Its eigenvalues', 'The order of multiplication'], why: 'Each column records the destination of one basic arrow.' },
      { q: 'In the product AB applied to a vector, which acts first?', options: ['B', 'A', 'Both at once', 'It makes no difference'], why: 'B stands next to the vector, so it acts before A.' },
      { q: 'What does a determinant of zero mean?', options: ['The plane is flattened and cannot be restored', 'Nothing moves', 'Areas are unchanged', 'The plane is rotated'], why: 'The area collapses to zero, so different points land together and no inverse exists.' },
      { q: 'What happens to an eigenvector under its matrix?', options: ['It stays on its own line', 'It always disappears', 'It turns by 90 degrees', 'It always keeps its length'], why: 'It may stretch, shrink or reverse, but it stays on the same line.' },
    ],
  },
}

export default content
