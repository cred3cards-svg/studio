# First Semester CS Assessments

Two Cambridge IGCSE / O Level Computer Science assessments, published with
GitHub Pages from the `gh-pages` branch.

| | |
|---|---|
| **Theory paper** — 100 MCQs | https://cred3cards-svg.github.io/studio/ |
| **Programming task** — write a full program | https://cred3cards-svg.github.io/studio/code/ |

Neither shows the candidate a mark, a tick, or a correct answer.

---

## Theory paper

100 multiple-choice questions (Chapter 7 to 7.5, Chapter 8 to 8.2), taken from
the first-semester question paper.

## How it works

- `index.html` is the whole thing — one self-contained file, no build step, no server.
- Option order is shuffled per attempt. In the source paper the keyed answer was
  option A on all 100 questions, so a fixed order would not have tested anything.
- Nothing is marked on screen. No score, no ticks, no correct answers, at any point.
- Progress is saved in the browser, so the paper can be closed and resumed.
- On submit the candidate gets a **result code**: their answers, base64-encoded.

The question bank is XOR-obfuscated in the page so the answers are not readable
from View Source. That is obfuscation, not security — any client-side quiz ships
its answers to the browser, and a determined reader can recover them.

## Marking a result code

```sh
node quiz/mark.js <resultCode>
```

Prints the score and grade, a topic breakdown weakest-first, and every missed
question with its correct answer. It reads the bank out of `index.html`, so there
is no plaintext answer key anywhere in this repository.


---

## Programming task

The 0478/22/F/M/17 pre-release scenario: reaction times for 650 students aged
12-16 in houses Saturn and Mars, across three tasks (arrays and validated input,
house averages, statistics filtered by age and house).

- `code/index.html` runs real Python in the browser via Pyodide, loaded from a CDN
  on first run. The candidate writes the whole program and runs it against their
  own test inputs, seeing Python's genuine error messages.
- **Pasting into the editor is blocked** and paste attempts are counted in the
  submission, so the program has to be typed.
- `input()` is fed from the Inputs box, `stdout` is captured, and a statement
  counter stops runaway loops rather than hanging the phone.
- On submit the page records the program, an AST analysis (lists, loops,
  branches, built-ins, identifier names, comments) and the result of a final run.

### Marking a programming submission

```sh
node quiz/mark-code.js <resultCode>
```

Prints the automated checks and the numbered source. Syntax and runtime errors
are decided by Python itself; logic is graded by reading the program.

---

## Debug Lab

Ten broken programs from the same reaction-times world, hardest-leaning on
finding and naming errors rather than writing code.

| | |
|---|---|
| **Debug Lab** | https://cred3cards-svg.github.io/studio/debug/ |

Each level runs in two phases:

- **Diagnose** — pick the error category (syntax, name, type, index, division by
  zero, logic) and tap the one faulty line. The candidate is told nothing about
  whether they were right; it is marked silently.
- **Repair** — fix the code until hidden tests pass. Failures show the inputs
  used and what the program printed, never the expected answer.

Coverage: a missing colon, an unquoted string, a `for/else` that silently
mis-totals, indexing a scalar, an off-by-one `range`, division by zero on an
empty group, the wrong denominator in an average, an exclusive boundary where
the spec says inclusive, `<` where `>` was meant, and an accumulator reset
inside its own loop. Several were taken from mistakes made in the main task.

Levels whose data is a list literal carry a second test that rewrites that
literal before running, so an answer printed as a constant fails.

`debug/template.html` plus `debug/levels.source.js` build `debug/index.html` via
`node debug/build.js`; the level bank is XOR-obfuscated in the page so fault
lines and expected values are not in page source.

### Marking a Debug Lab submission

```sh
node quiz/mark-debug.js <resultCode>
```

Scores 4 marks of diagnosis and 6 of repair per level (fewer attempts scores
higher), prints a level-by-level table, names where the candidate struggled,
and lists the final code they typed for every level.

---

## Debug Lab II

Twelve subtle bugs, pitched at a strong Grade 9 candidate. Where Debug Lab I
leads with errors Python reports for you, almost every program here **runs to
completion and prints a plausible wrong answer**; the two that do crash only
crash on particular input.

| | |
|---|---|
| **Debug Lab II** | https://cred3cards-svg.github.io/studio/lab2/ |

Three phases per level:

- **Trace** — before touching anything, answer one question about what the
  broken program *really does*, not what it was meant to do. No running it.
- **Diagnose** — pick the error category from nine, and tap the faulty line.
- **Repair** — fix it until hidden tests pass.

Trace and diagnosis are both marked silently. Test failures show the inputs
used and what the program printed, never the expected answer, and no test
label states a value the candidate is supposed to work out.

Coverage: comparing `input()` text against a number, `//` where `/` was meant,
two names bound to one list, mutating a list while looping over it, `and` where
`or` was meant in a range check, `in` matching a substring of `"SaturnMars"`,
`0.1 + 0.2 != 0.3`, `range(len(x) - 1)` missing the last item, a `print` left
inside the loop, a counter outside the `if` it belongs to, a `break` at loop
level instead of under its `if`, and an average that divides by zero only when
a house has no students.

Scoring is 3 marks for the trace, 2 for the error type, 2 for the fault line
and 5 for the repair — 12 a level, 144 in total.

`lab2/template.html` plus `lab2/levels.source.js` build `lab2/index.html` via
`node lab2/build.js`. `lab2/probes.source.js` is validation-only and never
ships: each probe is appended to a broken program so the declared trace answer
can be checked against what the code really does.

### Marking a Debug Lab II submission

```sh
node quiz/mark-debug2.js <resultCode>
```

Result codes start `E1:` (Lab I uses `D1:`). Prints the four score lines, a
level-by-level table, every trace question he got wrong with what he said and
what really happens, and his final code for each level.

---

## IB Computer Science SL — composite mock paper

A 100-mark paper for the **new IB DP Computer Science course, first assessment
May 2027**, written for a strong Grade 9 student as a stretch.

| | |
|---|---|
| **IB CS SL mock** | https://cred3cards-svg.github.io/studio/ib/ |

The questions are **original**, written in IB style — IB command terms, mark
tariffs and markbands. Real IB past papers are copyrighted and are not
reproduced here.

### Shape

| Section | Theme | Marks |
|---|---|---|
| A | Concepts of computer science | 40 |
| B | Computational thinking and problem-solving | 45 |
| C | Case study | 15 |

59 marks are auto-marked (multiple choice, numeric, short answer, two
programming questions run against hidden tests) and 41 are examiner-marked
extended response. Programming is in Python, run in the browser via Pyodide.

Content covered: fetch-decode-execute registers, two's complement and
hexadecimal, Boolean simplification, cache and virtual memory, the TCP/IP
stack, subnetting, circuit vs packet switching, normalisation to 3NF, trace
tables, Big-O, bubble sort state, a dictionary-aggregation function, a
recursive function, evaluating linear vs binary search, and a case study on
cloud migration, data protection for minors, and whether to deploy a machine
learning model trained on 650 records.

The candidate is never shown a mark. Programming test failures show the call
and the returned value, never the expected answer.

`ib/template.html` plus `ib/questions.source.js` build `ib/index.html` via
`node ib/build.js`, which also shuffles every multiple-choice option so the
key is never positional. `node ib/validate.js` checks the paper totals 100,
that each reference solution in `ib/reference-solutions.js` passes its tests,
that the starter code does not, and that plausible wrong solutions are caught.

### Marking

```sh
node quiz/mark-ib.js <resultCode>
```

Result codes start `I1:`. Prints the auto-marked score part by part with the
correct answer for anything dropped, then every written answer beside its
markscheme for the remaining 41 marks.

### Syllabus caveats

Checked against IB's published course updates: two papers at SL, each 1h15 and
worth 35%, with the internal assessment at 30%, and the old Paper 3 and Options
absorbed into the core. **This paper is a composite covering both themes in one
sitting — it is not a replica of a single real paper.** Two details could not be
confirmed from IB's own site: the exact mark totals of the real papers, and
whether *A4 Machine learning* is core or HL-only. Machine learning appears only
in Q15(c); drop that part if his school places it at HL.

---

## Cambridge Grade 9 midterm (0478)

A 100-mark paper pitched at where he actually is: **term 1 of Grade 9**,
covering Chapter 7 up to 7.5 and Chapter 8 up to 8.2 — the same scope as the
original first-semester MCQ paper.

| | |
|---|---|
| **Grade 9 midterm** | https://cred3cards-svg.github.io/studio/g9/ |

| Section | Content | Marks |
|---|---|---|
| A | Algorithms, design and testing | 45 |
| B | Programming concepts | 30 |
| C | Arrays and lists | 25 |

73 marks are auto-marked and 27 are examiner-marked — a much higher objective
share than the IB paper, which suits this level.

Covers: the program development life cycle, decomposition into inputs,
processes and outputs, flowchart symbols and tracing, writing a validated
algorithm, a trace table, validation versus verification, normal/abnormal/
boundary test data, data types, operator precedence (including the
right-associative `**`), nested selection, loop choice and iteration counts,
string handling, totalling and counting, filtering a list without mutating it,
and finding a maximum with its index.

Same engine as the IB paper: `g9/template.html` plus `g9/questions.source.js`
build `g9/index.html` via `node g9/build.js`, which shuffles every
multiple-choice option. `node g9/validate.js` checks the paper totals 100, that
reference solutions pass, that starters do not, and that six plausible wrong
solutions are each caught.

### Marking

```sh
node quiz/mark-g9.js <resultCode>
```

Result codes start `G1:`. Reports on attempted work only.

### Two defects this paper's engine fixed

- **Starter code scored marks.** Returning the supplied stub `{}` satisfied the
  "no records" and "all invalid" tests of an earlier question, earning 5 of 12
  marks for writing nothing. Code identical to the starter now scores zero.
- **Nothing checked that an input list was left unmodified**, although the
  question demanded it. The harness now deep-copies arguments before the call
  and fails any test flagged `immutable` if they come back changed.

---

## Targeted retest

A 50-mark paper built from Riyanssh's own dropped marks on the Grade 9 midterm,
rather than from the syllabus. Fresh questions, same skills.

| | |
|---|---|
| **Retest** | https://cred3cards-svg.github.io/studio/retest/ |

| Section | Why it is here | Marks |
|---|---|---|
| A — Arrays and lists | The 25 marks he left blank | 20 |
| B — Precedence, strings, tracing | The three places he dropped marks | 14 |
| C — Validation and answering in full | The and/or rule, plus two 4-mark written answers | 16 |

42 marks auto-marked, 8 examiner-marked. Suggested time 50 minutes.

Each question re-tests a specific failure from his script:

- **Q3** `above_average` requires a new list, order preserved, and the caller's
  list untouched — catching the mutation habit, a `>=` boundary slip and sorting.
- **Q4** `student_totals` is a 2D list, the topic he never reached, and catches an
  accumulator reset in the wrong block.
- **Q5(c)** is `3 ** 2 ** 2`; he answered the equivalent midterm part as `(2**3)**2`.
- **Q6(b)** is a slice with an exclusive end; he over-read one by a character.
- **Q8 and Q9** are the `and`/`or` range rule from both directions: pick the right
  condition, then say what a broken one actually accepts.
- **Q10** is the validation-vs-verification question he scored 3/4 on by omitting
  an example. Its markscheme says so.
- **Q11** is the arrays-vs-variables question he never reached.

### Marking

```sh
node quiz/mark-rt.js <resultCode>
```

Result codes start `R1:`. Reports on attempted work only.
