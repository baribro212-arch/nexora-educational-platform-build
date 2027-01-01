import type { CourseContent } from '../types'

// Paragraphs that start with "code:" are shown as code samples.
const content: Record<string, CourseContent> = {
  'how-cells-work': {
    lessons: [
      {
        body: [
          'Your body has tens of trillions of cells, most of them too small to see. Animal cells share a plan: a membrane around the outside, a watery interior called cytoplasm and a nucleus that holds the DNA.',
          'Smaller structures do particular jobs. Ribosomes build proteins, mitochondria release energy from food, and the Golgi apparatus sorts and packs what the cell has made. Plant cells add a stiff wall and chloroplasts.',
        ],
        practice: 'Draw a cell from memory and label five parts with what each one does, not only its name.',
      },
      {
        body: [
          'The membrane is a double layer of fat-like molecules. Small molecules such as oxygen slip through. Most others, including sugar and salt, need a protein that works as a door or a pump.',
          'Movement from crowded to less crowded costs nothing and is called diffusion. Moving the other way takes energy. Nerve cells spend much of theirs pumping sodium out so that they are ready to fire.',
        ],
        practice: 'Drop food coloring into still water and watch for ten minutes. Explain what you see without the word “wants”.',
      },
      {
        body: [
          'Cells run on a small molecule called ATP. It works like change in your pocket: each one pays for a small job. Mitochondria make most of it, using oxygen to release energy from sugar.',
          'You do not store much. An ATP molecule is used within about a minute and then recharged. This is why losing oxygen becomes dangerous so quickly, above all for the brain.',
        ],
        practice: 'Trace the energy in your breakfast back to sunlight. Write one line for each step.',
      },
      {
        body: [
          'DNA stays in the nucleus. To use a gene, the cell copies it into messenger RNA, which travels out to a ribosome. The ribosome reads the message three letters at a time.',
          'Each group of three, called a codon, stands for an amino acid or a stop signal. The chain of amino acids folds into a protein, and its shape decides what it can do.',
        ],
        practice: 'Explain transcription and translation using a recipe book, a photocopy and a cook. Say what each one stands for.',
      },
      {
        body: [
          'Cells divide so that bodies can grow and repair themselves. Before mitosis, a cell copies all its DNA. It then lines up the copies and pulls one full set to each side.',
          'The result is two cells with the same genes. Making eggs and sperm needs a different process, meiosis, which halves the number of chromosomes and mixes them.',
        ],
        practice: 'Use pairs of socks as chromosomes and act out mitosis. Each side must finish with the same set.',
      },
      {
        body: [
          'Cells check their DNA before dividing. If the damage is serious, they pause, repair it or destroy themselves in an orderly way called apoptosis. Your fingers were shaped partly like this.',
          'Cancer begins when changes in several genes let a cell ignore these checks. That usually takes many years, which is one reason the risk rises with age.',
        ],
        practice: 'Write four sentences for a friend explaining why more divisions mean more chances for error.',
      },
    ],
    quiz: [
      { q: 'Which part of the cell builds proteins?', options: ['Ribosome', 'Nucleus', 'Mitochondrion', 'Membrane'], why: 'Ribosomes read messenger RNA and join amino acids into proteins.' },
      { q: 'Which movement through a membrane needs energy?', options: ['From less crowded to more crowded', 'From more crowded to less crowded', 'Diffusion of oxygen', 'None of them'], why: 'Moving against the gradient requires a pump, and pumps use energy.' },
      { q: 'What is ATP used for?', options: ['Paying for small jobs in the cell', 'Storing genes', 'Forming the cell wall', 'Carrying oxygen in blood'], why: 'It carries energy in small amounts to wherever work is done.' },
      { q: 'How many letters of messenger RNA make up one codon?', options: ['3', '2', '4', '20'], why: 'A ribosome reads three letters at a time.' },
      { q: 'What does mitosis produce?', options: ['Two cells with the same genes', 'Four cells with half the genes', 'One larger cell', 'An egg and a sperm'], why: 'The DNA is copied and then shared equally between two cells.' },
    ],
  },
  'night-sky': {
    lessons: [
      {
        body: [
          'In the northern hemisphere, find the Big Dipper first. Take the two stars at the front of its bowl and follow the line they make, about five times their distance. You arrive at Polaris, the North Star.',
          'Polaris is not especially bright. It is useful because it sits almost exactly above the North Pole, so it stays still while everything else turns. In the southern hemisphere, the Southern Cross points towards south.',
        ],
        practice: 'On a clear night, find Polaris, or the Southern Cross if you live south. Check the direction with a compass.',
      },
      {
        body: [
          'Orion is easy to recognize: three stars in a short, straight row make the belt. In northern winter, it stands high in the south during the evening. Above and below it are two very bright stars.',
          'Betelgeuse looks orange and Rigel blue-white. Color shows temperature, and the blue star is the hotter one. Follow the belt down and to the left, as seen from the north, to reach Sirius, the brightest star at night.',
        ],
        practice: 'Compare the colors of Betelgeuse and Rigel. Look slightly to one side of each star if the color is hard to see.',
      },
      {
        body: [
          'Stars rise in the east and set in the west because the Earth turns. In one hour the sky moves about 15 degrees, roughly the width of a fist with the little finger and index finger spread, held at arm’s length.',
          'The sky also shifts over the year. Each star rises about four minutes earlier every night, because the Earth has moved a little along its orbit. After six months you face the opposite way.',
        ],
        practice: 'Note a bright star’s position above a rooftop. Return an hour later and estimate how far it has moved.',
      },
      {
        body: [
          'Half of the Moon is always lit by the Sun. Its phase depends on how much of that half we can see as it travels around us. One full cycle takes about 29.5 days.',
          'The Earth’s shadow has nothing to do with phases. It falls on the Moon only during a lunar eclipse. Try it with a lamp and a ball: turn slowly with the ball in your hand and watch the phases appear.',
        ],
        practice: 'Draw the Moon at the same time on five evenings. Note its shape and where it is in the sky.',
      },
      {
        body: [
          'Planets usually shine steadily, while stars twinkle. A star is so distant that it is only a point, and moving air makes it flicker. A planet is a tiny disk, and the flickers average out.',
          'Planets also keep to a path called the ecliptic, the same band that the Sun and the Moon follow. A very bright, steady light low in the west after sunset is often Venus.',
        ],
        practice: 'Find a bright object that is not twinkling. Check in a sky app whether you have found a planet.',
      },
      {
        body: [
          'Light travels about 300,000 kilometers each second, and still takes more than eight minutes to reach us from the Sun. From Sirius it takes nearly nine years.',
          'From a dark place you can see the Andromeda galaxy as a faint smudge. Its light set out about 2.5 million years ago, before our species existed. Looking far away means looking back.',
        ],
        practice: 'Find a star whose distance in light years is close to your age. You will see light that left around the time you were born.',
      },
    ],
    quiz: [
      { q: 'Why is Polaris useful for finding north?', options: ['It sits almost directly above the North Pole', 'It is the brightest star', 'It rises in the north', 'It is the closest star'], why: 'Because of its position it hardly moves, so it always marks north.' },
      { q: 'Which star is hotter?', options: ['Blue-white Rigel', 'Orange Betelgeuse', 'They are equal', 'Color says nothing about heat'], why: 'Hotter stars look blue-white, and cooler stars look orange or red.' },
      { q: 'What causes the phases of the Moon?', options: ['Our changing view of its sunlit half', 'The Earth’s shadow', 'Clouds', 'The Moon changing size'], why: 'Half of it is always lit. The Earth’s shadow matters only in an eclipse.' },
      { q: 'How can you usually recognize a planet?', options: ['It shines without twinkling', 'It is always red', 'It moves quickly across the sky', 'It is directly overhead'], why: 'Planets appear as small disks, so the flicker caused by moving air averages out.' },
      { q: 'About how long does sunlight take to reach the Earth?', options: ['8 minutes', '1 second', '8 hours', '1 day'], why: 'The Sun is about 150 million kilometers away, and light covers 300,000 kilometers each second.' },
    ],
  },
  'climate-systems': {
    lessons: [
      {
        body: [
          'Weather is what the air is doing today. Climate is the pattern over decades, usually described using 30 years. One cold week says little about climate, as one bad game says little about a team.',
          'The two are predicted differently. A forecast follows today’s conditions forward and fades after a week or two. A climate projection asks how the averages shift when the energy balance changes.',
        ],
        practice: 'Look up the average temperature for this month where you live. Compare it with this week, and explain the difference.',
      },
      {
        body: [
          'Sunlight warms the Earth, and the Earth sends heat back to space as infrared. When the two are equal, the temperature holds steady. When less heat leaves than arrives, the planet warms until they balance again.',
          'About 30 percent of sunlight is reflected straight back by clouds, ice and bright ground. This share is called the albedo. Darker surfaces reflect less and absorb more.',
        ],
        practice: 'Put a dark and a white sheet of paper in the sun for 15 minutes. Feel both, and link the result to albedo.',
      },
      {
        body: [
          'Water vapor, carbon dioxide and methane let sunlight in but absorb part of the outgoing heat and send some of it back down. Without them, the average surface would be near −18 °C. It is about 15 °C.',
          'So the effect itself is natural and necessary. The concern is a rapid increase. Carbon dioxide has risen from about 280 parts per million before industry to more than 420 today.',
        ],
        practice: 'Draw the energy budget with arrows: sunlight in, reflected light out, heat out and heat returned. Make the last arrow larger and describe what follows.',
      },
      {
        body: [
          'Water holds far more heat than air. The oceans have taken up around 90 percent of the extra heat of recent decades, which slows the warming that we feel and commits us to more later.',
          'Currents also move heat around the planet. Oceans absorb roughly a quarter of the carbon dioxide we emit too. That slows warming, but makes the water more acidic, which harms shell-building life.',
        ],
        practice: 'Compare the yearly temperature range of a coastal city and an inland city at the same latitude. Explain the gap.',
      },
      {
        body: [
          'A feedback is a result that affects its own cause. Warmth melts ice, darker water is exposed, more sunlight is absorbed and it gets warmer. That loop amplifies the first change.',
          'Water vapor works in the same way, since warm air holds more of it. Other feedbacks resist change: a warmer planet radiates more heat to space, and this is what stops the process from running away.',
        ],
        practice: 'Sketch the ice feedback as a loop with arrows. Then draw a dampening one and describe how they differ.',
      },
      {
        body: [
          'Climate charts often show anomalies, which are differences from a chosen average, not actual temperatures. This makes stations on a mountain and at sea comparable. Check which years form the baseline.',
          'Look at the trend across decades, not from one year to the next. Individual years jump because of volcanoes and patterns such as El Niño. Older temperatures come from indirect evidence, including ice cores and tree rings.',
        ],
        practice: 'Find a chart of global temperature anomalies. Write down its baseline, and describe the change since 1980 in one sentence.',
      },
    ],
    quiz: [
      { q: 'Over what period is climate usually described?', options: ['30 years', 'One year', 'One season', '5 years'], why: 'Thirty years is long enough for the noise of single years to average out.' },
      { q: 'What does a high albedo mean?', options: ['More sunlight is reflected', 'More heat is absorbed', 'The air is humid', 'The surface is dark'], why: 'Albedo is the share of sunlight that a surface reflects. Snow has a high one.' },
      { q: 'How do greenhouse gases warm the surface?', options: ['They absorb outgoing heat and return some of it', 'They block sunlight', 'They burn in the upper air', 'They make the Sun hotter'], why: 'Sunlight passes through, but part of the outgoing infrared is absorbed and sent back.' },
      { q: 'Where has most of the extra heat of recent decades gone?', options: ['Into the oceans', 'Into the air', 'Into the ice caps', 'Into space'], why: 'The oceans have taken up around 90 percent of it.' },
      { q: 'Which of these is an amplifying feedback?', options: ['Melting ice exposes dark water, which absorbs more heat', 'A warmer planet radiates more heat', 'Volcanic ash blocks sunlight', 'Night follows day'], why: 'The result strengthens its own cause, so the first change grows.' },
    ],
  },
}

export default content
