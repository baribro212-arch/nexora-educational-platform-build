import type { CourseContent } from '../types'

// Paragraphs that start with "code:" are shown as code samples.
const content: Record<string, CourseContent> = {
  'python-everyday': {
    lessons: [
      {
        body: [
          'A program remembers things by giving them names. When you write `price = 4`, Python stores the number 4 and lets you call it `price` from then on. The equals sign here means “becomes”, not “is the same as”.',
          'code:price = 4\nquantity = 3\ntotal = price * quantity\nprint(total)  # 12',
          'Text goes in quotation marks, and numbers do not. That difference matters: `4 + 4` is `8`, but `"4" + "4"` is `"44"`, because Python joins pieces of text end to end.',
        ],
        practice: 'Create names for your hourly rate and the hours you worked today, then print what you earned. Change one value and run it again.',
      },
      {
        body: [
          'A list keeps several values in order, inside square brackets. You reach one item by its position, and counting starts at 0. In the list below, `tasks[0]` is `"email"` and `tasks[2]` is `"invoice"`.',
          'code:tasks = ["email", "call Sam", "invoice"]\ntasks.append("lunch")\nprint(len(tasks))  # 4',
          'When you would rather look something up by name than by position, use a dictionary. It pairs each key with a value: `prices = {"tea": 3, "cake": 4}`, and `prices["tea"]` gives `3`.',
        ],
        practice: 'Make a list of five things on your desk. Print the first, the last and the length of the list.',
      },
      {
        body: [
          'A `for` loop takes each item in a list and runs the same lines for it. The indented lines belong to the loop, and Python uses that indentation to know where the loop ends.',
          'code:names = ["Ana", "Ben", "Chidi"]\nfor name in names:\n    print("Dear", name)',
          'The name after `for` is yours to choose. Pick one that describes a single item, so that the line reads almost like a sentence: `for name in names`.',
        ],
        practice: 'Write a loop that prints each item from your desk list in capitals. The method is `item.upper()`.',
      },
      {
        body: [
          'An `if` statement runs its lines only when a condition is true. Use `==` to ask whether two values are equal, because a single `=` already means “becomes”.',
          'code:for price in [3, 18, 7]:\n    if price > 10:\n        print(price, "needs approval")\n    else:\n        print(price, "is fine")',
          'Loops and conditions together cover a surprising amount of office work: go through everything, and do something different with the unusual ones.',
        ],
        practice: 'Extend the example with an `elif` branch so that prices over 15 print “ask the manager”. Test it with a price that reaches each branch.',
      },
      {
        body: [
          'A function gives a name to a set of steps. You define it once with `def` and call it whenever you need it. Values go in as parameters, and the answer comes back with `return`.',
          'code:def with_tax(amount, rate=0.2):\n    return amount * (1 + rate)\n\nprint(with_tax(50))  # 60.0',
          'Returning is not the same as printing. A printed value is shown to you and then gone, while a returned value can be stored, compared or passed to another function.',
        ],
        practice: 'Write a function that takes a list of numbers and returns their average. Decide what it should do with an empty list.',
      },
      {
        body: [
          'Opening a file with the word `with` makes sure it is closed again, even if something goes wrong. Mode `"r"` reads and `"w"` writes. Take care with `"w"`: it empties an existing file first.',
          'code:with open("names.txt") as f:\n    names = [line.strip() for line in f]\n\nwith open("sorted.txt", "w") as f:\n    for name in sorted(names):\n        f.write(name + "\\n")',
          'Write results to a new file instead of overwriting the original. If the program has a mistake, you still have what you started with.',
        ],
        practice: 'Save a messy list of names in a text file. Write a program that removes blank lines, sorts the rest and saves a clean copy.',
      },
    ],
    quiz: [
      { q: 'What does "4" + "4" give in Python?', options: ['"44"', '8', 'An error', '"8"'], why: 'Quotation marks make the values text, and adding text joins it end to end.' },
      { q: 'In colors = ["red", "green", "blue"], what is colors[1]?', options: ['"green"', '"red"', '"blue"', 'The whole list'], why: 'Positions start at 0, so position 1 holds the second item.' },
      { q: 'Which symbol checks whether two values are equal?', options: ['==', '=', ':=', '=>'], why: 'A single equals sign assigns a value. Two of them compare values.' },
      { q: 'Why return a value instead of printing it?', options: ['Other code can use a returned value', 'Printing is slower', 'Functions cannot print', 'Return also saves it to a file'], why: 'A returned value can be stored or passed on. A printed value is only displayed.' },
      { q: 'What happens when you open an existing file with mode "w"?', options: ['Its contents are erased first', 'New text is added at the end', 'It opens for reading only', 'Python asks for confirmation'], why: 'Mode "w" starts with an empty file. Use "a" to add to the end.' },
    ],
  },
  'how-the-web-works': {
    lessons: [
      {
        body: [
          'A URL is an address with several parts. In https://shop.example/tea?sort=price, https is the way to talk, shop.example is who to talk to, /tea is what you want and ?sort=price adds detail to the request.',
          'Read the host name from right to left. The last part is the most general, and the part just before it is the name someone registered. That is why bank.example.attacker.test belongs to attacker.test, not to the bank.',
        ],
        practice: 'Copy three addresses from your browser. Mark the scheme, host, path and query in each one.',
      },
      {
        body: [
          'Computers find each other by number, called an IP address. People prefer names, so the Domain Name System translates one into the other. Your computer asks a resolver, which knows where to look for the answer.',
          'Answers are kept for a while so that the same question is not asked over and over. Each answer carries a time limit. That is why moving a site to a new server can take hours to reach everyone.',
        ],
        practice: 'Open a terminal and run `nslookup example.com`. Find the address in the answer.',
      },
      {
        body: [
          'The browser sends a request: a method such as GET, a path and some headers. The server sends back a response: a status code, more headers and usually a body, which may be a page, an image or data.',
          'Status codes come in families. Those starting with 2 mean success, 3 means look elsewhere, 4 means the request had a problem and 5 means the server did. A 404 tells you that the server was reached but had nothing at that path.',
        ],
        practice: 'Open developer tools, choose Network and reload a page. Find one request for an image and read its status code.',
      },
      {
        body: [
          'HTTPS does two jobs. It encrypts the conversation, so that people in between cannot read or change it. It also checks a certificate, so that your browser knows it reached the host named in the address.',
          'It does not promise that the host is honest. A dishonest site can have a valid certificate for its own name. The padlock tells you the line is private, not who deserves your trust at the other end.',
        ],
        practice: 'View the certificate of a site you use. Note who issued it and when it expires.',
      },
      {
        body: [
          'HTML arrives as text. The browser turns it into a tree of elements, applies the CSS, works out where every box goes and then paints. Scripts can change the tree afterwards, which may cause part of that work to run again.',
          'Order matters. A large script at the top can hold up everything beneath it, and an image without a stated size pushes text down when it arrives. Many slow pages are slow for reasons this simple.',
        ],
        practice: 'In developer tools, set the network speed to slow and reload a page. Write down what appears first and what moves.',
      },
      {
        body: [
          'A cache is a nearby copy. Your browser keeps images and styles, and companies keep copies of pages in many cities. The fastest request is the one that never has to be made.',
          'The difficulty is knowing when a copy is out of date. A common solution is to change the file’s name whenever its contents change, so that an old copy can be kept forever and never be wrong.',
        ],
        practice: 'Reload a page twice with Network open. Find a file that came from the cache the second time.',
      },
    ],
    quiz: [
      { q: 'Who controls the host login.bank.example.test?', options: ['Whoever registered example.test', 'Whoever registered bank.example', 'The bank', 'Whoever owns login'], why: 'Read from the right. The registered name is the part just before the ending, here example.test.' },
      { q: 'What does DNS do?', options: ['Translates names into IP addresses', 'Encrypts traffic', 'Stores web pages', 'Checks for viruses'], why: 'People use names and computers use numbers. DNS looks up one from the other.' },
      { q: 'A page returns status 503. Where is the problem most likely?', options: ['On the server', 'In the address you typed', 'In your browser settings', 'In the page’s CSS'], why: 'Codes that start with 5 mean the server could not handle a request.' },
      { q: 'What does HTTPS not tell you?', options: ['Whether the site is honest', 'Whether the connection is encrypted', 'Whether the host matches its certificate', 'Whether data was altered on the way'], why: 'It protects the connection and identifies the host. It says nothing about the intentions of its owner.' },
      { q: 'Why put a version in a file name, such as style.4f2a.css?', options: ['So that old cached copies are never used by mistake', 'To hide the file', 'To make it smaller', 'Because browsers require it'], why: 'New contents get a new name, so a cached copy of the old name can never be stale.' },
    ],
  },
  'sql-data': {
    lessons: [
      {
        body: [
          'A query says what you want, not how to find it. `SELECT` names the columns, `FROM` names the table, `WHERE` keeps some rows and `ORDER BY` sorts them.',
          "code:SELECT title, price\nFROM books\nWHERE price < 15\nORDER BY price DESC;",
          'Without `ORDER BY`, the database may return rows in any order. They often look sorted, which makes the mistake easy to miss until the day they are not.',
        ],
        practice: 'Write a query for the titles of all books published after 2020, newest first.',
      },
      {
        body: [
          '`NULL` means that a value is unknown. Comparing anything with an unknown gives an unknown result, so `WHERE discount = NULL` never matches a row. Ask with `IS NULL` instead.',
          'This has a quieter effect. `WHERE genre <> \'Crime\'` also leaves out books with no genre recorded, because the database cannot say whether they differ. Add `OR genre IS NULL` if you want them.',
        ],
        practice: 'Count the books with no genre. Then check whether crime, other genres and `NULL` add up to the total.',
      },
      {
        body: [
          '`GROUP BY` sorts rows into piles and returns one row per pile. Every column you select must either name the pile or summarize it, using `COUNT`, `SUM`, `AVG`, `MIN` or `MAX`.',
          'code:SELECT genre, COUNT(*) AS titles, AVG(price) AS avg_price\nFROM books\nGROUP BY genre;',
          '`COUNT(*)` counts rows, while `COUNT(discount)` counts only rows where discount is known. The difference between them tells you how many are missing.',
        ],
        practice: 'For each author, show the number of books and the most expensive price.',
      },
      {
        body: [
          '`WHERE` filters rows before they are grouped. `HAVING` filters the groups afterwards. To find genres with more than ten cheap books, you need both.',
          'code:SELECT genre, COUNT(*) AS cheap_titles\nFROM books\nWHERE price < 10\nGROUP BY genre\nHAVING COUNT(*) > 10;',
          'If a condition mentions a summary such as `COUNT`, it belongs in `HAVING`. If it is about a single row, put it in `WHERE`, where it also saves the database work.',
        ],
        practice: 'Find authors whose average price is above 20, considering only books in print.',
      },
      {
        body: [
          'A join matches rows from two tables using a condition. An inner join keeps only rows that match. A left join keeps every row of the first table and fills the gaps with `NULL`.',
          'code:SELECT b.title, s.sold_on\nFROM books AS b\nLEFT JOIN sales AS s ON s.book_id = b.id;',
          'One book with three sales becomes three rows. If you then add up a column from books, you count that book three times. This is the most common cause of totals that are too large.',
        ],
        practice: 'List books that have never been sold. Use a left join and look for `NULL` on the sales side.',
      },
      {
        body: [
          'A query that runs is not always a query that is right. Before sharing a number, count the rows before and after each join, and test the query on a case small enough to work out by hand.',
          'Compare the total with a second source, such as last month’s report. If they differ, find out why before choosing one. Then write a sentence beside the number that says exactly what it includes.',
        ],
        practice: 'Take your sales query and check one book by hand. Write the sentence that describes the result.',
      },
    ],
    quiz: [
      { q: 'How do you find rows with no value in discount?', options: ['WHERE discount IS NULL', 'WHERE discount = NULL', "WHERE discount = ''", 'WHERE NOT discount'], why: 'A comparison with NULL is unknown, so an equals sign never matches it.' },
      { q: 'Where does a condition on COUNT(*) belong?', options: ['HAVING', 'WHERE', 'FROM', 'ORDER BY'], why: 'HAVING filters groups after counting. WHERE runs before any groups exist.' },
      { q: 'A left join keeps…', options: ['Every row of the first table', 'Only rows that match', 'Every row of the second table only', 'One row per key'], why: 'Rows from the first table without a match stay, with NULL in the other columns.' },
      { q: 'A total doubled after you added a join. What is the likely cause?', options: ['One row matched several rows', 'The join was too slow', 'NULL counts as 2', 'ORDER BY is missing'], why: 'Each match produces a row, so values from the first table are repeated.' },
      { q: 'What order do rows come in without ORDER BY?', options: ['No guaranteed order', 'Alphabetical', 'By primary key', 'Oldest first'], why: 'The database is free to return rows however is convenient.' },
    ],
  },
}

export default content
