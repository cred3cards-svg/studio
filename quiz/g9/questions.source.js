// Cambridge IGCSE / O Level Computer Science (0478) — Grade 9 midterm, 100 marks.
// Scope: Chapter 7 up to 7.5 and Chapter 8 up to 8.2 — the term 1 content.
// Original questions in Cambridge style. Python, as taught.
module.exports = {
  title: "Computer Science 0478",
  subtitle: "Grade 9 midterm",
  sections: [
  {
    name: "Section A", heading: "Algorithms, design and testing",
    blurb: "Chapter 7. Answer all questions.",
    questions: [

{ n: 1, marks: 5, stem: "A team is building a program for a school library.",
  lead: "Identify the stage of the program development life cycle being described.",
  parts: [
    { type: "mcq", marks: 1, q: "Working out exactly what the program must do, and what its inputs and outputs are.",
      options: ["Analysis", "Design", "Coding", "Testing"], answer: 0 },
    { type: "mcq", marks: 1, q: "Drawing flowcharts and writing pseudocode before any program is written.",
      options: ["Design", "Analysis", "Coding", "Evaluation"], answer: 0 },
    { type: "mcq", marks: 1, q: "Writing the program in Python.",
      options: ["Coding", "Design", "Testing", "Analysis"], answer: 0 },
    { type: "mcq", marks: 1, q: "Running the program with normal, abnormal and boundary data to find errors.",
      options: ["Testing", "Coding", "Analysis", "Design"], answer: 0 },
    { type: "mcq", marks: 1, q: "Breaking the library problem into smaller sub-problems such as 'issue a book' and 'return a book'.",
      options: ["Decomposition", "Validation", "Verification", "Iteration"], answer: 0 }
  ] },

{ n: 2, marks: 6, type: "written",
  stem: "A vending machine accepts coins, lets the user choose a drink, dispenses the drink and returns any change.",
  q: "Describe this system in terms of its <strong>inputs</strong>, <strong>processes</strong> and <strong>outputs</strong>. Give at least two of each.",
  scheme: [
    "Inputs (up to 2): coins inserted / value of money; drink selection button pressed; (accept: cancel button).",
    "Processes (up to 2): total the money inserted; compare total against the price of the chosen drink; calculate change; check the drink is in stock; update stock level.",
    "Outputs (up to 2): the drink dispensed; the change returned; a message on the display (e.g. 'insufficient money', 'out of stock').",
    "Award 1 mark each to a maximum of 2 inputs, 2 processes and 2 outputs.",
    "Do not credit an output listed as a process or vice versa."
  ] },

{ n: 3, marks: 6, stem: "Flowcharts are used to design algorithms.",
  parts: [
    { type: "mcq", marks: 1, q: "State the shape used for a decision.",
      options: ["Diamond", "Rectangle", "Oval", "Parallelogram"], answer: 0 },
    { type: "mcq", marks: 1, q: "State the shape used for input or output.",
      options: ["Parallelogram", "Diamond", "Oval", "Rectangle"], answer: 0 },
    { type: "mcq", marks: 1, q: "State the shape used for a process.",
      options: ["Rectangle", "Oval", "Diamond", "Parallelogram"], answer: 0 },
    { type: "numeric", marks: 3, q: "An algorithm is shown below. State the value that is output.", answer: 9, tol: 0,
      hint: "a number" }
  ],
  code: `T ← 0
N ← 5
WHILE N > 0 DO
    T ← T + N
    N ← N - 2
ENDWHILE
OUTPUT T` },

{ n: 4, marks: 8, type: "written",
  stem: "A teacher needs a program that reads in the marks of 20 students. Each mark must be a whole number from 0 to 100. The program then outputs the highest mark and the average mark.",
  q: "Write an algorithm for this program, using pseudocode or Python. Your algorithm must validate each mark on entry and reject any invalid mark.",
  scheme: [
    "Initialisation: total set to 0 and a highest variable initialised (to 0, or to the first valid mark).",
    "A counted loop that repeats exactly 20 times.",
    "Input of a mark inside the loop.",
    "Validation: a loop (not a single IF) that re-asks while the mark is below 0 or above 100 — rejecting, not just warning.",
    "Boundary handled correctly: 0 and 100 are accepted.",
    "Totalling: total = total + mark inside the loop.",
    "Finding the highest: IF mark > highest THEN highest = mark.",
    "Average calculated AFTER the loop as total / 20, and both values output with a suitable message.",
    "Award up to 8, 1 mark per point. A single IF used for validation instead of a loop caps the validation mark at 0."
  ] },

{ n: 5, marks: 8, stem: "Consider the following algorithm.",
  code: `A ← 0
B ← 1
FOR C ← 1 TO 6
    IF C MOD 2 = 0 THEN
        A ← A + C
    ELSE
        B ← B * C
    ENDIF
NEXT C`,
  lead: "Complete a trace table and state the following.",
  parts: [
    { type: "numeric", marks: 2, q: "The final value of A", answer: 12, tol: 0 },
    { type: "numeric", marks: 2, q: "The final value of B", answer: 15, tol: 0 },
    { type: "numeric", marks: 2, q: "The number of times the condition <code>C MOD 2 = 0</code> was true", answer: 3, tol: 0 },
    { type: "numeric", marks: 2, q: "The value of A + B at the end", answer: 27, tol: 0 }
  ] },

{ n: 6, marks: 7, stem: "A form asks a user for their date of birth, their email address and their examination number, which must be exactly 7 digits.",
  parts: [
    { type: "mcq", marks: 1, q: "Identify the validation check that makes sure the examination number is exactly 7 digits long.",
      options: ["Length check", "Range check", "Type check", "Presence check"], answer: 0 },
    { type: "mcq", marks: 1, q: "Identify the validation check that makes sure an age entered is between 11 and 19.",
      options: ["Range check", "Length check", "Format check", "Check digit"], answer: 0 },
    { type: "mcq", marks: 1, q: "Identify the validation check that makes sure the email address field has not been left empty.",
      options: ["Presence check", "Range check", "Length check", "Type check"], answer: 0 },
    { type: "written", marks: 4,
      q: "Explain the difference between <strong>validation</strong> and <strong>verification</strong>, giving one example of each.",
      scheme: [
        "Validation: an automatic check by the program that data is reasonable / sensible / of the right form before it is accepted (1).",
        "Example of validation: range check, length check, type check, presence check, format check (1).",
        "Verification: a check that data has been accurately copied or entered — that it matches the source (1).",
        "Example of verification: double entry (typing a password twice), or a visual check against the original document (1).",
        "Key discrimination: validation does not prove the data is correct, only that it is sensible — credit this.",
        "Award up to 4."
      ] }
  ] },

{ n: 7, marks: 5, stem: "A program accepts a percentage mark from 0 to 100 inclusive.",
  parts: [
    { type: "mcq", marks: 1, q: "Classify the test value <strong>57</strong>.",
      options: ["Normal", "Abnormal", "Boundary", "Extreme"], answer: 0 },
    { type: "mcq", marks: 1, q: "Classify the test value <strong>101</strong>.",
      options: ["Abnormal", "Normal", "Boundary", "Live"], answer: 0 },
    { type: "mcq", marks: 1, q: "Classify the test value <strong>100</strong>.",
      options: ["Boundary", "Normal", "Abnormal", "Live"], answer: 0 },
    { type: "written", marks: 2,
      q: "State why testing with boundary data is particularly important.",
      scheme: [
        "Boundary values are where errors most often occur, because a programmer may use < instead of <= (1).",
        "Testing the value on each side of the limit shows whether the limit itself is accepted or rejected correctly (1).",
        "Award up to 2."
      ] }
  ] }
  ] },

  {
    name: "Section B", heading: "Programming concepts",
    blurb: "Chapter 8.1. Answer all questions. Programs are written in Python.",
    questions: [

{ n: 8, marks: 5, stem: "A program stores several different values.",
  lead: "Identify the most suitable data type for each value.",
  parts: [
    { type: "mcq", marks: 1, q: "The number of students in a class", options: ["Integer", "Real", "String", "Boolean"], answer: 0 },
    { type: "mcq", marks: 1, q: "A reaction time of 0.25 seconds", options: ["Real", "Integer", "Char", "Boolean"], answer: 0 },
    { type: "mcq", marks: 1, q: "Whether a student has paid, yes or no", options: ["Boolean", "String", "Integer", "Real"], answer: 0 },
    { type: "mcq", marks: 1, q: "A student's full name", options: ["String", "Char", "Integer", "Boolean"], answer: 0 },
    { type: "mcq", marks: 1, q: "A single grade letter such as A", options: ["Char", "String", "Integer", "Boolean"], answer: 0 }
  ] },

{ n: 9, marks: 5, stem: "State the value of each Python expression.",
  parts: [
    { type: "numeric", marks: 1, q: "<code>17 // 5</code>", answer: 3, tol: 0 },
    { type: "numeric", marks: 1, q: "<code>17 % 5</code>", answer: 2, tol: 0 },
    { type: "numeric", marks: 1, q: "<code>2 ** 3 ** 2</code>", answer: 512, tol: 0 },
    { type: "numeric", marks: 1, q: "<code>10 - 2 * 3 + 1</code>", answer: 5, tol: 0 },
    { type: "numeric", marks: 1, q: "<code>int(\"7\") + 3</code>", answer: 10, tol: 0 }
  ] },

{ n: 10, marks: 5, stem: "Consider the following program.",
  code: `if score >= 80:
    grade = "A"
elif score >= 70:
    grade = "B"
elif score >= 60:
    grade = "C"
else:
    grade = "D"
print(grade)`,
  lead: "State the letter that is printed for each value of score.",
  parts: [
    { type: "fill", marks: 2, q: "score = 72", accept: ["B"], hint: "a letter" },
    { type: "fill", marks: 2, q: "score = 60", accept: ["C"], hint: "a letter" },
    { type: "fill", marks: 1, q: "score = 59", accept: ["D"], hint: "a letter" }
  ] },

{ n: 11, marks: 5, stem: "A program must repeat a set of instructions.",
  parts: [
    { type: "mcq", marks: 2, q: "Identify the most suitable loop when the number of repetitions is known before the loop starts.",
      options: ["A count-controlled (for) loop", "A condition-controlled (while) loop", "A nested if", "A function"], answer: 0 },
    { type: "numeric", marks: 3, q: "State how many times the body of <code>for i in range(3, 12, 3):</code> is executed.",
      answer: 3, tol: 0 }
  ] },

{ n: 12, marks: 5, stem: "A program contains the line <code>s = \"Computer\"</code>.",
  lead: "State the value of each expression. Write strings without quotation marks.",
  parts: [
    { type: "numeric", marks: 1, q: "<code>len(s)</code>", answer: 8, tol: 0 },
    { type: "fill", marks: 1, q: "<code>s[0:4]</code>", accept: ["Comp"], hint: "text" },
    { type: "fill", marks: 1, q: "<code>s.upper()</code>", accept: ["COMPUTER"], hint: "text" },
    { type: "fill", marks: 1, q: "<code>s[-1]</code>", accept: ["r"], hint: "one letter" },
    { type: "fill", marks: 1, q: "<code>s[2] + s[5]</code>", accept: ["mt"], hint: "two letters" }
  ] },

{ n: 13, marks: 5, type: "code", fn: "mark_summary",
  stem: "A pass is a mark of 50 or more.",
  q: `Write the function <code>mark_summary(marks)</code>, which is given a list of whole-number marks and returns a dictionary with two keys:
<ul><li><code>'total'</code> — the total of all the marks;</li>
<li><code>'passes'</code> — how many of them are 50 or more.</li></ul>
An empty list returns a total of 0 and 0 passes.`,
  starter: `def mark_summary(marks):
    # Your code here
    return {}
`,
  tests: [
    { args: [[60, 45, 80]], expect: {total:185, passes:2}, label: "three marks, two of them passes" },
    { args: [[]], expect: {total:0, passes:0}, label: "an empty list" },
    { args: [[50, 49]], expect: {total:99, passes:1}, label: "50 is a pass, 49 is not" },
    { args: [[0, 0, 0]], expect: {total:0, passes:0}, label: "all zeros — no passes" }
  ] }
  ] },

  {
    name: "Section C", heading: "Arrays and lists",
    blurb: "Chapter 8.2. Answer all questions.",
    questions: [

{ n: 14, marks: 10, type: "code", fn: "valid_marks",
  stem: "Marks are collected from a form and may contain mistakes.",
  q: `Write the function <code>valid_marks(marks)</code>, which is given a list of numbers and returns a <strong>new</strong> list containing only the marks from 0 to 100 inclusive, in the order they appeared.

The list that was passed in must <strong>not</strong> be changed.`,
  starter: `def valid_marks(marks):
    # Your code here
    return []
`,
  tests: [
    { args: [[45, 120, 0, -3, 100]], expect: [45, 0, 100], immutable: true,
      label: "out-of-range marks are removed, order kept, and the original list is untouched" },
    { args: [[]], expect: [], label: "an empty list" },
    { args: [[-1, 101, 200]], expect: [], immutable: true, label: "nothing is valid, and the original list is untouched" },
    { args: [[0, 100]], expect: [0, 100], label: "0 and 100 are both inside the range" },
    { args: [[55, 55, 55]], expect: [55, 55, 55], label: "repeated values are all kept" }
  ] },

{ n: 15, marks: 8, type: "code", fn: "highest",
  stem: "A teacher needs the best mark and where it is in the list.",
  q: `Write the function <code>highest(marks)</code>, which returns a dictionary with:
<ul><li><code>'value'</code> — the largest mark in the list;</li>
<li><code>'index'</code> — its position, counting from 0.</li></ul>
If the same largest mark appears more than once, give the position of the <strong>first</strong> one. For an empty list return <code>{'value': None, 'index': -1}</code>.`,
  starter: `def highest(marks):
    # Your code here
    return {}
`,
  tests: [
    { args: [[12, 37, 14]], expect: {value:37, index:1}, label: "the largest is in the middle" },
    { args: [[90, 20, 90]], expect: {value:90, index:0}, label: "a tie takes the first position" },
    { args: [[]], expect: {value:null, index:-1}, label: "an empty list" },
    { args: [[5]], expect: {value:5, index:0}, label: "a list with one mark" },
    { args: [[1, 2, 3, 99]], expect: {value:99, index:3}, label: "the largest is last" }
  ] },

{ n: 16, marks: 7, type: "written",
  stem: "A teacher currently stores the marks of 30 students in 30 separate variables: <code>mark1</code>, <code>mark2</code>, and so on.",
  q: "Explain why a one-dimensional array would be better, and describe how a <strong>two-dimensional</strong> array could store the marks of those 30 students in 4 different subjects.",
  scheme: [
    "One name holds all 30 values, so the code is far shorter and easier to read (1).",
    "Values can be accessed by index, so a loop can process every mark — impossible with 30 separate names (1).",
    "Easy to total, count, find the highest, or search the whole set with a few lines (1).",
    "Changing the number of students needs little or no change to the code (1).",
    "2D array: think of it as a table of rows and columns (1).",
    "One dimension is the student and the other the subject, e.g. marks[student][subject] (1).",
    "Size stated correctly, e.g. 30 rows by 4 columns, giving 120 values; a nested loop processes it (1).",
    "Award up to 7, maximum 4 for the 1D advantages and maximum 3 for the 2D description."
  ] }
  ] }
  ]
};
