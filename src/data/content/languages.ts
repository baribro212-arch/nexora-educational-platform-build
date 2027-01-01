import type { CourseContent } from '../types'

// Paragraphs that start with "code:" are shown as code samples.
const content: Record<string, CourseContent> = {
  'spanish-first': {
    lessons: [
      {
        body: [
          'Hola works at any hour. Buenos días is for the morning, buenas tardes for the afternoon and buenas noches for the evening, both on arriving and on leaving.',
          'To ask how someone is, say ¿Qué tal? It suits almost everyone. A simple answer is Bien, gracias. ¿Y tú? To leave, say Hasta luego, which means “see you later” even if you will not.',
          'Spanish marks a question at both ends. The upside-down ¿ tells you to raise your voice before you reach the end.',
        ],
        practice: 'Say the whole exchange aloud three times, playing both people: Hola, ¿qué tal? Bien, gracias. ¿Y tú?',
      },
      {
        body: [
          'Me llamo Ana means “I call myself Ana”. Soy Ana, “I am Ana”, is just as common. To say where you are from, use soy de: Soy de Canadá.',
          'To ask in return, say ¿Cómo te llamas? and ¿De dónde eres? With someone you would address formally, use ¿Cómo se llama? and ¿De dónde es?',
          'The word for “I”, yo, is usually left out. The verb already shows who is speaking, so adding it sounds like emphasis.',
        ],
        practice: 'Record yourself giving your name, where you are from and where you live (Vivo en…). Listen once and record it again.',
      },
      {
        body: [
          'Spanish has two verbs for “to be”. Ser describes what something is: identity, origin, profession, character. Soy profesora. El libro es interesante.',
          'The forms you need first are soy (I am), eres (you are), es (he, she or it is) and somos (we are). Ser also tells the time: Son las tres, “it is three o’clock”.',
        ],
        practice: 'Describe a friend in four sentences using es. Include a job, a place of origin and two qualities.',
      },
      {
        body: [
          'Estar describes how something is now, and where it is. Estoy cansado, “I am tired”. El café está frío, “the coffee is cold”. Madrid está en España.',
          'Location uses estar even when it never changes, so do not think only of temporary and permanent. Compare es aburrido, “he is boring”, with está aburrido, “he is bored”.',
        ],
        practice: 'Say where five objects in the room are, using está: La taza está en la mesa.',
      },
      {
        body: [
          'To order, say Quisiera or Me pone, por favor. Me pone is common in Spain, while Quisiera is polite everywhere. Quisiera un café con leche, por favor.',
          'Un goes with masculine nouns and una with feminine ones: un café, una ensalada. When you finish, ask for the bill: La cuenta, por favor.',
        ],
        practice: 'Order a drink, a main course and the bill aloud. Then do it again without looking at the phrases.',
      },
      {
        body: [
          'Learn one to ten as a rhythm: uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez. Then add veinte (20), treinta (30) and cuarenta (40).',
          'From 31 on, join the parts with y: treinta y dos is 32. To ask a price, say ¿Cuánto cuesta? for one thing and ¿Cuánto cuestan? for several.',
        ],
        practice: 'Read the prices on a receipt aloud in Spanish. Round each one to a whole number first.',
      },
    ],
    quiz: [
      { q: 'Which greeting fits at 4 in the afternoon?', options: ['Buenas tardes', 'Buenos días', 'Buenas noches', 'Hasta luego'], why: 'Tardes covers the afternoon. Hasta luego is said when leaving.' },
      { q: 'How do you say “I am from Canada”?', options: ['Soy de Canadá', 'Estoy de Canadá', 'Me llamo Canadá', 'Vivo Canadá'], why: 'Origin uses ser, followed by de.' },
      { q: 'Choose the right verb: Madrid ___ en España.', options: ['está', 'es', 'soy', 'eres'], why: 'Location uses estar, even for a city that never moves.' },
      { q: 'How do you ask for the bill?', options: ['La cuenta, por favor', 'El café, por favor', '¿Qué tal?', 'Me llamo la cuenta'], why: 'La cuenta is the bill.' },
      { q: 'What is treinta y dos?', options: ['32', '23', '302', '12'], why: 'Treinta is 30, and y dos adds 2.' },
    ],
  },
  'french-pronunciation': {
    lessons: [
      {
        body: [
          'English has no sound like the u in tu. Say “ee” and hold your tongue still. Now round your lips as if to whistle. The sound you get is the French u.',
          'The ou in tout is close to the “oo” in “food”. The difference changes meaning: rue is a street and roue is a wheel. Practice them as a pair, not one at a time.',
        ],
        practice: 'Alternate tu and tout ten times in front of a mirror. Your lips stay round for both, and only the tongue moves.',
      },
      {
        body: [
          'For a nasal vowel, air passes through the nose as well as the mouth, and the n or m after it is not pronounced. Un bon vin blanc contains the whole set.',
          'The vowel stops being nasal when another vowel follows the n. Bon is nasal, but in bonne you hear a clear n. This difference often marks masculine and feminine.',
        ],
        practice: 'Say bon and bonne, then plein and pleine. Hold your nose: only the nasal vowel should sound blocked.',
      },
      {
        body: [
          'The French r is made at the back of the mouth, near where you say a g or k. It is a light friction, not a roll. Start from the “ch” in Scottish “loch” and add your voice.',
          'Keep it gentle. After p, t or k, as in très, it is almost a breath. Learners tend to push too hard, and a weak r sounds more natural than a forced one.',
        ],
        practice: 'Say these slowly: gris, cri, très, Paris, rouge. Move from the easiest position to the hardest.',
      },
      {
        body: [
          'Final consonants are usually silent: petit, grand, trop. The letters in the English word “careful”, c, r, f and l, are the ones most often heard, as in avec, hiver, neuf and avril.',
          'The r in verbs that end in -er is silent, so parler ends with the sound “ay”. A final e without an accent is silent too, but it lets you hear the consonant before it: petit, petite.',
        ],
        practice: 'Predict which endings are silent: chat, sac, parler, froid, animal, beaucoup. Then check with a recording.',
      },
      {
        body: [
          'A silent final consonant can wake up when the next word starts with a vowel. Les amis is said “lay-zah-mee”. This is liaison, and the s sounds like z.',
          'Liaison is expected after articles, pronouns and numbers: nous avons, deux heures. It is never made after et, so et elle stays separate.',
        ],
        practice: 'Mark the links and read aloud: Les enfants ont un petit ami et un grand arbre.',
      },
      {
        body: [
          'English stresses certain words and squeezes the rest. French gives each syllable about the same length and places a slight stress on the last one in a group.',
          'Read in groups, not in words: Je voudrais / un café / s’il vous plaît. Each group runs together with no pause, and the last syllable is a little longer.',
        ],
        practice: 'Tap one finger for every syllable as you read the example. Keep the taps even, and lengthen the last one of each group.',
      },
    ],
    quiz: [
      { q: 'How do you find the French u in tu?', options: ['Say “ee” and round your lips', 'Say “oo” and smile', 'Say “uh” through the nose', 'Say “you” quickly'], why: 'The tongue stays forward as for “ee” while the lips become round.' },
      { q: 'In which word do you hear a clear n?', options: ['bonne', 'bon', 'vin', 'blanc'], why: 'The n is followed by a vowel letter, so the vowel before it is no longer nasal.' },
      { q: 'How is the s in les amis pronounced?', options: ['Like z', 'Like s', 'It is silent', 'Like sh'], why: 'In liaison, a final s joins the next word with a z sound.' },
      { q: 'After which word is liaison never made?', options: ['et', 'les', 'nous', 'deux'], why: 'The t of et always stays silent, so et elle is not linked.' },
      { q: 'Where does the stress fall in a French phrase?', options: ['On the last syllable of the group', 'On the first syllable', 'On every noun', 'On the longest word'], why: 'Syllables are fairly even, with a slight stress at the end of each group.' },
    ],
  },
  'academic-english': {
    lessons: [
      {
        body: [
          'A thesis is a claim that a reasonable person could dispute. “This essay discusses remote work” announces a topic. “Remote work widens the gap between new and established staff” takes a position.',
          'Test it by writing the opposite. If nobody would defend the opposite, you have a fact or a platitude. Then ask how you will support it, and add the scope: where, when and for whom.',
        ],
        practice: 'Write a thesis and its opposite on a subject you know. Find the best reason for each side.',
      },
      {
        body: [
          'Build each paragraph around one claim. State it, give evidence, then explain how the evidence supports it. Students often leave out that last step, and it is the one that earns the marks.',
          'Read only the first sentence of every paragraph. Together they should tell the whole argument. Where the thread breaks, a paragraph is missing or in the wrong place.',
        ],
        practice: 'Copy the first sentences of an essay you wrote into a list. Check whether the argument still makes sense.',
      },
      {
        body: [
          'To paraphrase, read the passage, close it and write the idea from memory. Then compare. Changing a few words while keeping the sentence is still copying, even with a citation.',
          'Quote when the exact words matter, such as a definition or a phrase you will analyze. Otherwise paraphrase. Both need a citation, since the idea belongs to someone else either way.',
        ],
        practice: 'Paraphrase one paragraph from a source without looking. Underline any phrase longer than three words that matches.',
      },
      {
        body: [
          'Academic writers show how sure they are. “Causes” is stronger than “contributes to”, which is stronger than “is associated with”. Choose the verb that your evidence can carry.',
          'One hedge is enough. “This may possibly suggest” says the same thing three times. Hedge the claim that is uncertain and state the rest directly.',
        ],
        practice: 'Find three strong verbs in your draft. For each, name the evidence and decide whether the verb is fair.',
      },
      {
        body: [
          'Words such as however, therefore and moreover only label a connection. If the connection is not there, the label will not create it. Check that what follows however really does contrast.',
          'A quieter method is to begin a sentence with something the last one ended on. Old information comes first and new information last, so the reader always has a place to stand.',
        ],
        practice: 'Remove every linking word from a paragraph. Put back only those without which the meaning changes.',
      },
      {
        body: [
          'Revise in separate passes. First look at the argument, then at the paragraphs, then at the sentences and finally at the references and spelling. Polishing a paragraph you later delete is wasted work.',
          'Leave time between passes, and read the last one aloud. Your ear will catch a missing word or an endless sentence that your eye has learned to skip.',
        ],
        practice: 'Plan four passes for your next essay, with a date for each. Keep the final one for reading aloud.',
      },
    ],
    quiz: [
      { q: 'Which of these is a thesis?', options: ['Remote work widens the gap between new and established staff', 'This essay is about remote work', 'Many people work remotely', 'What is remote work?'], why: 'It makes a claim that someone could reasonably dispute.' },
      { q: 'When does a paraphrase need a citation?', options: ['Always', 'Only if it is long', 'Only if it uses the same words', 'Never'], why: 'The words are yours, but the idea comes from the source.' },
      { q: 'Which phrase makes the weakest claim?', options: ['is associated with', 'causes', 'leads to', 'proves'], why: 'It reports that two things occur together and says nothing about cause.' },
      { q: 'What is wrong with “this may possibly suggest”?', options: ['It hedges the same claim several times', 'It is too strong', 'It lacks a citation', 'It is too informal'], why: 'May, possibly and suggest all express doubt. One is enough.' },
      { q: 'What should you revise first?', options: ['The argument', 'Spelling', 'Individual sentences', 'The reference list'], why: 'Work from large to small, so that you do not polish text you will later remove.' },
    ],
  },
}

export default content
