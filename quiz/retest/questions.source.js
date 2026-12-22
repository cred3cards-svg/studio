// Cambridge 0478 — targeted retest, 50 marks.
// Built from Riyanssh's own dropped marks: arrays (never reached), operator
// precedence, string slicing, trace tables, the and/or range rule, and answering
// to the tariff. Fresh questions, same skills.
module.exports = {
  title: "Computer Science retest",
  subtitle: "Weak areas only",
  sections: [
  {
    name: "Section A", heading: "Arrays and lists",
    blurb: "The section left blank on the midterm. 20 marks.",
    questions: [

{ n: 1, marks: 4, stem: "A program stores marks in a Python list.",
  parts: [
    { type: "mcq", marks: 1, q: "State the index of the first item in a list.",
      options: ["0", "1", "-1", "It has no index"], answer: 0 },
    { type: "mcq", marks: 1, q: "State the value of <code>len([4, 8, 15])</code>.",
      options: ["3", "27", "15", "2"], answer: 0 },
    { type: "mcq", marks: 1, q: "Identify the method that adds an item to the <strong>end</strong> of a list.",
      options: ["append()", "insert()", "add()", "extend_end()"], answer: 0 },
    { type: "mcq", marks: 1, q: "<code>nums = [5, 10, 15]</code>. State the value of <code>nums[2]</code>.",
      options: ["15", "10", "5", "An error"], answer: 0 }
  ] },

{ n: 2, marks: 4, stem: "Consider the following algorithm.",
  code: `values = []
n = 1
while n <= 9:
    if n % 4 != 0:
        values.append(n * 2)
    n = n + 1
print(values)`,
  lead: "Trace the algorithm and state the following.",
  parts: [
    { type: "fill", marks: 2, q: "The contents of <code>values</code> when the loop ends.",
      accept: ["2,4,6,10,12,14,18", "[2,4,6,10,12,14,18]", "2 4 6 10 12 14 18"],
      normalise: "list", hint: "the numbers, in order" },
    { type: "numeric", marks: 2, q: "The number of items in <code>values</code>.", answer: 7, tol: 0 }
  ] },

{ n: 3, marks: 6, type: "code", fn: "above_average",
  stem: "A teacher wants the marks that beat the class mean.",
  q: `Write the function <code>above_average(marks)</code>, which returns a <strong>new</strong> list containing only
the marks that are <strong>greater than</strong> the mean of the list, in the order they appeared.

<ul><li>A mark equal to the mean is not included.</li>
<li>An empty list returns an empty list.</li>
<li>The list passed in must <strong>not</strong> be changed.</li></ul>`,
  starter: `def above_average(marks):
    # Your code here
    return []
`,
  tests: [
    { args: [[10, 20, 30]], expect: [30], immutable: true,
      label: "the mean is 20, so only one mark beats it — and the original list is untouched" },
    { args: [[]], expect: [], label: "an empty list" },
    { args: [[5, 5, 5]], expect: [], label: "every mark equals the mean, so none is above it" },
    { args: [[1, 2, 3, 4]], expect: [3, 4], immutable: true, label: "two marks beat the mean, order kept" },
    { args: [[50, 10, 40, 20]], expect: [50, 40], immutable: true,
      label: "two marks beat the mean of 30 — and they must stay in the order they appeared, not be sorted" }
  ] },

{ n: 4, marks: 6, type: "code", fn: "student_totals",
  stem: "Marks for several students are stored in a two-dimensional list. Each inner list holds one student's marks.",
  q: `Write the function <code>student_totals(rows)</code>, which returns a list holding the total for each student,
in the same order.

For example, <code>student_totals([[10, 20], [5, 5, 5]])</code> returns <code>[30, 15]</code>.
A student with no marks totals 0, and an empty outer list returns an empty list.`,
  starter: `def student_totals(rows):
    # Your code here
    return []
`,
  tests: [
    { args: [[[10, 20], [5, 5, 5]]], expect: [30, 15], immutable: true, label: "the worked example" },
    { args: [[]], expect: [], label: "no students at all" },
    { args: [[[]]], expect: [0], label: "one student with no marks" },
    { args: [[[1, 2, 3], [4], [5, 6]]], expect: [6, 4, 11], label: "three students with different numbers of marks" }
  ] }
  ] },

  {
    name: "Section B", heading: "Precedence, strings and tracing",
    blurb: "The three places marks were dropped on the midterm. 14 marks.",
    questions: [

{ n: 5, marks: 5, stem: "State the value of each Python expression.",
  parts: [
    { type: "numeric", marks: 1, q: "<code>19 // 4</code>", answer: 4, tol: 0 },
    { type: "numeric", marks: 1, q: "<code>19 % 4</code>", answer: 3, tol: 0 },
    { type: "numeric", marks: 1, q: "<code>3 ** 2 ** 2</code>", answer: 81, tol: 0 },
    { type: "numeric", marks: 1, q: "<code>12 - 3 * 2 + 4</code>", answer: 10, tol: 0 },
    { type: "numeric", marks: 1, q: "<code>int(\"9\") % 4</code>", answer: 1, tol: 0 }
  ] },

{ n: 6, marks: 5, stem: "A program contains the line <code>s = \"Algorithm\"</code>.",
  lead: "State the value of each expression. Write text without quotation marks.",
  parts: [
    { type: "numeric", marks: 1, q: "<code>len(s)</code>", answer: 9, tol: 0 },
    { type: "fill", marks: 1, q: "<code>s[0:3]</code>", accept: ["Alg"], hint: "text" },
    { type: "fill", marks: 1, q: "<code>s[-2]</code>", accept: ["h"], hint: "one letter" },
    { type: "fill", marks: 1, q: "<code>s.upper()</code>", accept: ["ALGORITHM"], hint: "text" },
    { type: "fill", marks: 1, q: "<code>s[2] + s[4]</code>", accept: ["gr"], hint: "two letters" }
  ] },

{ n: 7, marks: 4, stem: "Consider the following algorithm.",
  code: `P ← 1
Q ← 0
FOR R ← 2 TO 8
    IF R MOD 3 = 0 THEN
        P ← P * R
    ELSE
        Q ← Q + R
    ENDIF
NEXT R`,
  lead: "Complete a trace table and state the final values.",
  parts: [
    { type: "numeric", marks: 2, q: "The final value of P", answer: 18, tol: 0 },
    { type: "numeric", marks: 2, q: "The final value of Q", answer: 26, tol: 0 }
  ] }
  ] },

  {
    name: "Section C", heading: "Validation, and answering in full",
    blurb: "The and/or rule, and two written answers worth four marks each. 16 marks.",
    questions: [

{ n: 8, marks: 4, stem: "A program must reject invalid input.",
  parts: [
    { type: "mcq", marks: 2, q: "A mark must be from 0 to 100 <strong>inclusive</strong>. Identify the condition that correctly keeps asking while the mark is invalid.",
      options: ["while mark &lt; 0 or mark &gt; 100:", "while mark &lt; 0 and mark &gt; 100:",
                "while mark &lt;= 0 or mark &gt;= 100:", "while mark &gt; 0 or mark &lt; 100:"], answer: 0 },
    { type: "mcq", marks: 2, q: "A house must be either Saturn or Mars. Identify the condition that correctly keeps asking while the house is invalid.",
      options: ['while house != "Saturn" and house != "Mars":', 'while house != "Saturn" or house != "Mars":',
                'while house == "Saturn" and house == "Mars":', 'while house not in "SaturnMars":'], answer: 0 }
  ] },

{ n: 9, marks: 4, stem: "A student writes this validation for an age that must be from 11 to 19 inclusive.",
  code: `age = int(input("Enter age: "))
while age < 11 and age > 19:
    print("Age must be from 11 to 19")
    age = int(input("Enter age: "))
print("Accepted:", age)`,
  parts: [
    { type: "mcq", marks: 2, q: "The program is run and 7 is entered. State what happens.",
      options: ["7 is accepted straight away", "7 is rejected and the age is asked for again",
                "The program stops with an error", "The program loops forever"], answer: 0 },
    { type: "numeric", marks: 2, q: "The ages 7, 15 and 25 are each tried. State how many of them this program would reject.",
      answer: 0, tol: 0 }
  ] },

{ n: 10, marks: 4, type: "written",
  stem: "A form checks the data a user types in.",
  q: "Explain the difference between <strong>validation</strong> and <strong>verification</strong>, giving <strong>one example of each</strong>.",
  scheme: [
    "Validation: an automatic check by the program that data is reasonable / sensible / of the right form before it is accepted (1).",
    "Example of validation: range check, length check, type check, presence check, format check (1).",
    "Verification: a check that data has been copied or entered accurately — that it matches the source (1).",
    "Example of verification: double entry (typing a password or email twice), or a visual check against the original document (1).",
    "RETEST NOTE: he scored 3/4 on this exact question last time by giving no verification example. The example is the fourth mark — check it is there.",
    "Award up to 4."
  ] },

{ n: 11, marks: 4, type: "written",
  stem: "A teacher stores the marks of 30 students in 30 separate variables: <code>mark1</code>, <code>mark2</code>, and so on.",
  q: "Explain <strong>two</strong> advantages of using a one-dimensional array instead, and describe how a <strong>two-dimensional</strong> array could store those 30 students' marks in 4 subjects.",
  scheme: [
    "Advantage: one name holds all 30 values, so the code is shorter and easier to read (1).",
    "Advantage: values are reached by index, so a loop can process every mark — impossible with 30 separate names (1).",
    "(Also credit: easy to total/search/find the highest; changing the number of students needs little code change.)",
    "2D: a table of rows and columns — one dimension the student, the other the subject, e.g. marks[student][subject] (1).",
    "Size correct, e.g. 30 rows by 4 columns = 120 values, processed with a nested loop (1).",
    "Award up to 4: maximum 2 for the advantages, maximum 2 for the 2D description.",
    "RETEST NOTE: this is the question he never reached on the midterm."
  ] }
  ] }
  ]
};
