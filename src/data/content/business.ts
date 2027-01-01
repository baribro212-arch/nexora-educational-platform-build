import type { CourseContent } from '../types'

// Paragraphs that start with "code:" are shown as code samples.
const content: Record<string, CourseContent> = {
  'financial-statements': {
    lessons: [
      {
        body: [
          'A balance sheet is a photograph of one day. On one side are assets, the things a company controls. On the other are liabilities, which it owes, and equity, the part that belongs to the owners. The two sides are always equal.',
          'Suppose our bakery has an oven, flour and cash worth $90,000 and owes the bank $50,000. Equity is the remaining $40,000. If the oven loses value, equity falls by the same amount, and the sides still match.',
        ],
        practice: 'Draw a balance sheet for yourself: what you own, what you owe and the difference.',
      },
      {
        body: [
          'Current assets should turn into cash within a year, and current liabilities must be paid within one. Dividing the first by the second gives the current ratio.',
          'If the bakery has $18,000 in current assets and $12,000 in current liabilities, the ratio is 1.5. Below 1 is a reason to ask questions. A very high ratio may be one too, since idle cash or unsold stock can inflate it.',
        ],
        practice: 'Find a public company’s balance sheet and calculate its current ratio. Compare it with a competitor.',
      },
      {
        body: [
          'An income statement is a film, not a photograph: it covers a period. It starts with revenue, takes away the cost of the goods sold, then the running costs, interest and tax. What is left is net income.',
          'Revenue is recorded when it is earned, not when the customer pays. A wedding cake delivered in June counts in June, even if the couple pays in August.',
        ],
        practice: 'List the bakery’s costs from memory. Sort them into cost of goods and running costs.',
      },
      {
        body: [
          'A margin turns an amount into a proportion, so that you can compare a small business with a large one. Gross margin is revenue minus cost of goods, divided by revenue.',
          'If the bakery sells $200,000 of bread that cost $80,000 to make, gross margin is 60 percent. If next year it is 52 percent, either prices fell or ingredients rose. The statement tells you to look, and the owner tells you why.',
        ],
        practice: 'Calculate gross margin for revenue of $150,000 and cost of goods of $90,000. The answer should be 40 percent.',
      },
      {
        body: [
          'A profitable company can run out of money. If customers pay in 60 days and suppliers want payment in 15, every new order makes the gap wider. Growth can make it worse.',
          'The cash flow statement shows the movement in three groups: operations, investing and financing. Healthy businesses usually earn cash from operations and spend some of it on equipment.',
        ],
        practice: 'The bakery buys an oven for $20,000 in cash. Decide which of the three groups it belongs in, and why profit does not fall by $20,000 that year.',
      },
      {
        body: [
          'The statements meet in two places. Net income raises equity on the balance sheet, apart from what is paid out to owners. The cash flow statement explains why the cash balance changed between two dates.',
          'Read them in one pass. Is it earning a profit? Does that profit turn into cash? Can it pay what is due this year? Any two answers that disagree show you where to look.',
        ],
        practice: 'Write three questions you would ask the bakery if profit rose while cash from operations fell.',
      },
    ],
    quiz: [
      { q: 'A company has assets of $90,000 and liabilities of $50,000. What is its equity?', options: ['$40,000', '$140,000', '$90,000', '$50,000'], why: 'Assets equal liabilities plus equity, so equity is the difference.' },
      { q: 'Which statement describes a single day?', options: ['The balance sheet', 'The income statement', 'The cash flow statement', 'All three'], why: 'The other two cover a period of time.' },
      { q: 'Revenue is $200,000 and cost of goods is $80,000. What is gross margin?', options: ['60%', '40%', '80%', '120%'], why: '(200,000 − 80,000) ÷ 200,000 = 0.6.' },
      { q: 'How can a profitable company run out of cash?', options: ['Customers pay later than suppliers must be paid', 'Its margins are positive', 'Its equity is growing', 'It records revenue when earned'], why: 'Profit is recorded when it is earned, but bills are paid with money that has arrived.' },
      { q: 'Where does buying an oven appear in the cash flow statement?', options: ['Investing', 'Operations', 'Financing', 'It does not appear'], why: 'Buying equipment that lasts for years is an investing activity.' },
    ],
  },
  'pricing-product': {
    lessons: [
      {
        body: [
          'Fixed costs stay the same however much you sell: rent, software, insurance. Variable costs come with each sale: materials, packaging, card fees. A price below the variable cost loses money on every sale.',
          'Take a candle with $6 of variable cost. Sold at $16, it leaves $10 to pay towards the fixed costs. That $10 is called the contribution.',
        ],
        practice: 'List the costs of something you could sell. Mark each one fixed or variable.',
      },
      {
        body: [
          'Break-even is the quantity at which contribution covers the fixed costs. Divide fixed costs by contribution per unit.',
          'With $2,000 of monthly fixed costs and $10 contribution, you need 200 candles. At a price of $18 the contribution is $12 and you need 167. A small change in price moves this number a long way.',
        ],
        practice: 'Work out the break-even for your product at three prices. Ask which quantity you could honestly sell.',
      },
      {
        body: [
          'Customers compare your price with what they would do instead: a competitor, a homemade version or nothing. Their best alternative sets a reference, and the ways you are better or worse adjust it.',
          'Ask about past behavior, not opinions. “What did you last buy for this, and what did it cost?” gives better evidence than “Would you pay $20?”, because agreeing in an interview is free.',
        ],
        practice: 'Ask two people what they last bought for the same purpose. Write down the price and why they chose it.',
      },
      {
        body: [
          'When a price rises, quantity usually falls. What matters is by how much. If a 10 percent increase loses 5 percent of sales, revenue grows. If it loses 20 percent, revenue shrinks.',
          'Look at contribution and not only at revenue. Selling fewer units also avoids their variable costs, so a higher price can earn more even when revenue stays flat.',
        ],
        practice: 'At $16 you sell 300 candles with a contribution of $10. At $18 you sell 260 with $12. Find out which price earns more.',
      },
      {
        body: [
          'Tiers let different customers pay different amounts for different value. Separate them by something customers understand, such as number of users or level of support, not by a long table of small features.',
          'Three tiers are usually enough. Make each step a clear answer to “who is this for?” If you cannot describe the customer for a tier in one sentence, remove it.',
        ],
        practice: 'Sketch three tiers for your product. Write one sentence about who each tier is for.',
      },
      {
        body: [
          'Test a new price with new customers first, and run it long enough to cover a normal cycle of sales. Decide in advance what result would make you keep it.',
          'When you raise the price for existing customers, give notice, state the new price and the date plainly, and say what stays the same. People forgive an increase sooner than a surprise.',
        ],
        practice: 'Write a four-sentence notice of a price change. Include the old price, the new price and the date.',
      },
    ],
    quiz: [
      { q: 'A candle sells for $16 and has $6 of variable cost. What is the contribution?', options: ['$10', '$16', '$22', '$6'], why: 'Contribution is the price minus the variable cost per unit.' },
      { q: 'Fixed costs are $2,000 and contribution is $10. What is break-even?', options: ['200 units', '20 units', '2,000 units', '125 units'], why: 'Divide fixed costs by contribution: 2,000 ÷ 10 = 200.' },
      { q: 'Which question gives the best evidence about price?', options: ['What did you last buy for this, and what did it cost?', 'Would you pay $20?', 'Do you like the product?', 'Is $20 fair?'], why: 'Past purchases cost people something. Opinions about the future do not.' },
      { q: 'Price rises by 10% and sales fall by 5%. What happens to revenue?', options: ['It rises', 'It falls', 'It stays the same', 'It cannot be known'], why: '1.10 × 0.95 = 1.045, which is a rise of 4.5 percent.' },
      { q: 'Who should usually see a test price first?', options: ['New customers', 'Your oldest customers', 'Everyone at once', 'Only friends'], why: 'New customers have no earlier price to compare with, so the test is cleaner and fairer.' },
    ],
  },
  'writing-at-work': {
    lessons: [
      {
        body: [
          'Before writing, answer two questions: who will read this, and what should they do afterwards? If you cannot finish the sentence “After reading, they will…”, the message may not be needed.',
          'Consider what the reader already knows. A colleague on the project needs the change since yesterday. A director needs the decision and its cost. Sending both the same message serves neither.',
        ],
        practice: 'Take the last long email you sent. Complete the sentence “After reading, they will…” and check whether the email says so.',
      },
      {
        body: [
          'Put the point in the first sentence. Readers decide early whether to continue, and many read on a phone where only the first lines show. Background can follow for those who want it.',
          'Compare “As you may know, we have been reviewing suppliers since March” with “I recommend we move to the new supplier on June 1. It saves $400 a month.” The second can be answered at once.',
        ],
        practice: 'Find the real point in a draft. It is often in the last paragraph. Move it to the top and delete what now repeats it.',
      },
      {
        body: [
          'First drafts contain the writer’s warm-up. Cut openings such as “I am writing to inform you that”, pairs such as “each and every” and words such as “very” and “basically”.',
          'Then cut ideas, not only words. If a paragraph does not change what the reader will think or do, remove it. Keep the deleted text in another file if that makes it easier. You will rarely go back for it.',
        ],
        practice: 'Cut a 150-word message to 100 words. Read both aloud and decide what was lost.',
      },
      {
        body: [
          '“Mistakes were made” hides the person. “We sent the wrong file” does not. Name who did what, especially when a task or a responsibility is involved.',
          'Look for actions disguised as nouns. “Conduct an evaluation of” is “evaluate”. “Make a decision” is “decide”. Each change removes words and makes the sentence move.',
        ],
        practice: 'Rewrite this sentence: “An investigation into the delay will be carried out.” Say who will do it and by when.',
      },
      {
        body: [
          'A good request has three parts: what you need, by when and why it matters. “Could you check the figures on page 2 by Thursday? They go to the printer on Friday.”',
          'Ask one person. A question sent to five people is often answered by none, because each supposes that another will reply. If several people must act, give each a line with their name.',
        ],
        practice: 'Rewrite a vague request such as “Let me know your thoughts” so that the reader knows exactly what to send and when.',
      },
      {
        body: [
          'One page is enough for most decisions. Start with the recommendation, then give the two or three reasons that matter, the cost, the main risk and the next step.',
          'Use headings that say something. “Costs fall by 12 percent” tells a skimming reader more than “Financial overview”. If someone reads only your headings, they should still understand the report.',
        ],
        practice: 'Write a one-page recommendation for something small, such as a new coffee machine. Ask a colleague what you recommend after one minute.',
      },
    ],
    quiz: [
      { q: 'Where should the main point of a work email go?', options: ['In the first sentence', 'After the background', 'In the last paragraph', 'In an attachment'], why: 'Readers decide quickly, and many see only the first lines.' },
      { q: 'Which sentence says who is responsible?', options: ['Priya will send the contract on Monday.', 'The contract will be sent on Monday.', 'It is expected that the contract will be sent.', 'Sending of the contract is planned.'], why: 'Only the first names a person. The others hide who acts.' },
      { q: 'What is the shorter form of “conduct an evaluation of”?', options: ['Evaluate', 'Do an evaluation', 'Be evaluating', 'Make evaluations of'], why: 'The action was hidden in a noun. Use the verb.' },
      { q: 'Why address a request to one person?', options: ['With several, each may expect another to reply', 'It is more formal', 'Email allows only one', 'It makes the message longer'], why: 'Shared responsibility is easily dropped. A named person knows it is theirs.' },
      { q: 'Which heading is most useful to someone skimming?', options: ['Costs fall by 12 percent', 'Financial overview', 'Section 3', 'Information'], why: 'It states the finding, so the headings alone tell the story.' },
    ],
  },
}

export default content
