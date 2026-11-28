// IB DP Computer Science SL — composite mock paper, 100 marks.
// Original questions written in IB style (command terms, tariffs, markbands).
// Part types: mcq | numeric | fill | code (auto-marked) and written (examiner-marked).
module.exports = {
  title: "Computer Science SL",
  subtitle: "Composite mock paper",
  sections: [
  {
    name: "Section A", heading: "Concepts of computer science",
    blurb: "Theme A. Answer all questions.",
    questions: [

{ n: 1, marks: 4, stem: "A CPU executes one instruction of a stored program.",
  lead: "Identify the register responsible for each action.",
  parts: [
    { type: "mcq", marks: 1, q: "Holds the address of the memory location to be read from or written to.",
      options: ["Memory Address Register (MAR)", "Memory Data Register (MDR)", "Program Counter (PC)", "Accumulator (ACC)"], answer: 0 },
    { type: "mcq", marks: 1, q: "Holds the address of the <em>next</em> instruction to be fetched.",
      options: ["Program Counter (PC)", "Current Instruction Register (CIR)", "Memory Address Register (MAR)", "Status Register"], answer: 0 },
    { type: "mcq", marks: 1, q: "Holds the instruction currently being decoded.",
      options: ["Current Instruction Register (CIR)", "Memory Data Register (MDR)", "Accumulator (ACC)", "Program Counter (PC)"], answer: 0 },
    { type: "mcq", marks: 1, q: "Holds the intermediate result of an arithmetic operation.",
      options: ["Accumulator (ACC)", "Memory Data Register (MDR)", "Index Register", "Current Instruction Register (CIR)"], answer: 0 }
  ] },

{ n: 2, marks: 6, stem: "A system stores integers in 8 bits.",
  parts: [
    { type: "fill", marks: 2, q: "State the 8-bit two's complement representation of &minus;45. Give 8 binary digits.",
      accept: ["11010011"], hint: "8 binary digits" },
    { type: "numeric", marks: 2, q: "The hexadecimal value BEEF is stored in 16 bits. Calculate the number of bits set to 1.",
      answer: 13, tol: 0 },
    { type: "numeric", marks: 2, q: "The 8-bit unsigned values 11001010 and 01111000 are added. State the decimal value actually stored in the 8-bit register.",
      answer: 66, tol: 0, hint: "a decimal number" }
  ] },

{ n: 3, marks: 4, stem: "A logic circuit has three inputs A, B and C.",
  parts: [
    { type: "numeric", marks: 2, q: "For F = NOT(A OR B) AND (C OR A), calculate how many of the eight possible input combinations give F = 1.",
      answer: 1, tol: 0 },
    { type: "mcq", marks: 2, q: "Simplify (A AND B) OR (A AND NOT B).",
      options: ["A", "B", "A AND B", "A OR B"], answer: 0 }
  ] },

{ n: 4, marks: 6, type: "written",
  stem: "A computer has 16 GB of main memory, a three-level cache and a solid-state drive used for virtual memory.",
  q: "Explain how the cache and virtual memory each affect the performance of this computer when a large application is run.",
  scheme: [
    "Cache: small, fast memory between CPU and RAM; holds recently/frequently used instructions and data.",
    "Locality of reference — spatial and temporal — makes a hit likely; a hit avoids the slower RAM access.",
    "Levels L1/L2/L3 trade size against speed; miss penalty cascades down the hierarchy.",
    "Virtual memory: pages of the process held on the SSD, giving an address space larger than physical RAM.",
    "A page fault forces a transfer from SSD, which is orders of magnitude slower than RAM.",
    "Thrashing: if the working set exceeds RAM, time is dominated by paging and throughput collapses.",
    "Award up to 6: cache improves speed (up to 3), virtual memory allows size at a cost in speed (up to 3)."
  ] },

{ n: 5, marks: 4, stem: "A client requests a web page from a server.",
  lead: "Identify the TCP/IP layer at which each operates.",
  parts: [
    { type: "mcq", marks: 1, q: "HTTPS", options: ["Application", "Transport", "Internet", "Network access"], answer: 0 },
    { type: "mcq", marks: 1, q: "TCP", options: ["Transport", "Application", "Internet", "Network access"], answer: 0 },
    { type: "mcq", marks: 1, q: "IP", options: ["Internet", "Transport", "Application", "Network access"], answer: 0 },
    { type: "mcq", marks: 1, q: "Ethernet framing and MAC addressing", options: ["Network access", "Internet", "Transport", "Application"], answer: 0 }
  ] },

{ n: 6, marks: 4, stem: "A school is allocated the network 192.168.10.0/24. It must be divided into equal-sized subnets, each supporting at least 28 usable host addresses, using as many subnets as possible.",
  parts: [
    { type: "numeric", marks: 1, q: "State the prefix length of each subnet. Give the number only, without the slash.",
      answer: 27, tol: 0 },
    { type: "numeric", marks: 1, q: "Calculate how many subnets this produces.", answer: 8, tol: 0 },
    { type: "fill", marks: 2, q: "State the broadcast address of the <em>third</em> subnet, counting 192.168.10.0/27 as the first.",
      accept: ["192.168.10.95"], hint: "a dotted-decimal address" }
  ] },

{ n: 7, marks: 6, type: "written",
  stem: "A hospital transmits live patient monitoring data and also transfers large archive files between sites.",
  q: "Compare circuit switching and packet switching with reference to <em>both</em> of these uses.",
  scheme: [
    "Circuit switching: dedicated path reserved for the duration; constant bandwidth and predictable latency/jitter.",
    "Circuit switching wastes capacity when idle and blocks when all circuits are in use.",
    "Packet switching: data divided into packets routed independently; links shared, so capacity is used efficiently.",
    "Packets may arrive out of order or be lost; reassembly and retransmission add variable delay (jitter).",
    "Live monitoring favours low jitter — circuit switching, or packet switching with QoS prioritisation.",
    "Archive transfer favours throughput and resilience — packet switching, where delay does not matter.",
    "Award up to 6. A response that does not address both uses is capped at 4."
  ] },

{ n: 8, marks: 6,
  stem: "A single database table <strong>BOOKING</strong> stores:<br><code>BookingID, StudentName, StudentEmail, ClubID, ClubName, SessionDate</code><br>One student may book many clubs. ClubID determines ClubName. BookingID is the primary key.",
  parts: [
    { type: "mcq", marks: 2, q: "Identify the highest normal form this table currently satisfies.",
      options: ["Second normal form (2NF)", "First normal form (1NF)", "Third normal form (3NF)", "It is unnormalised"], answer: 0 },
    { type: "written", marks: 4,
      q: "Explain why the table is not in third normal form, and describe the tables that would result from normalising it to 3NF.",
      scheme: [
        "3NF requires no transitive dependency on the primary key.",
        "ClubName depends on ClubID, which is not the primary key — ClubName is transitively dependent on BookingID.",
        "StudentEmail likewise depends on the student, not on BookingID.",
        "Resulting tables: STUDENT(StudentID, StudentName, StudentEmail); CLUB(ClubID, ClubName); BOOKING(BookingID, StudentID*, ClubID*, SessionDate).",
        "Foreign keys identified; update/insert/delete anomalies removed.",
        "Award up to 4: identifying the transitive dependency (2), correct decomposition with keys (2)."
      ] }
  ] }
  ] },

  {
    name: "Section B", heading: "Computational thinking and problem-solving",
    blurb: "Theme B. Answer all questions. Code is written in Python.",
    questions: [

{ n: 9, marks: 6, stem: "Consider the following algorithm.",
  code: `TOTAL = 0
COUNT = 0
I = 1
loop while I <= 9
    if I mod 3 != 0 then
        TOTAL = TOTAL + I
        COUNT = COUNT + 1
    end if
    I = I + 2
end loop`,
  lead: "Construct a trace table and state the final values.",
  parts: [
    { type: "numeric", marks: 2, q: "Final value of TOTAL", answer: 13, tol: 0 },
    { type: "numeric", marks: 2, q: "Final value of COUNT", answer: 3, tol: 0 },
    { type: "numeric", marks: 2, q: "Final value of I", answer: 11, tol: 0 }
  ] },

{ n: 10, marks: 5, stem: "A list contains n items.",
  parts: [
    { type: "mcq", marks: 2, q: "State the time complexity of:<br><code>for i in range(n):<br>&nbsp;&nbsp;&nbsp;&nbsp;for j in range(i, n):<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;total += 1</code>",
      options: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"], answer: 0 },
    { type: "mcq", marks: 2, q: "A program builds a list of unique items by testing <code>if item not in result</code> before each append, for n inputs. State the worst-case time complexity.",
      options: ["O(n²)", "O(n)", "O(n log n)", "O(1)"], answer: 0 },
    { type: "mcq", marks: 1, q: "State the worst-case time complexity of binary search on a sorted list of n items.",
      options: ["O(log n)", "O(n)", "O(1)", "O(n log n)"], answer: 0 }
  ] },

{ n: 11, marks: 4,
  stem: "The list <code>[29, 10, 14, 37, 13]</code> is sorted into ascending order using a bubble sort that makes repeated passes from left to right.",
  parts: [
    { type: "fill", marks: 4, q: "State the contents of the list after <strong>two complete passes</strong>.",
      accept: ["10,14,13,29,37", "[10,14,13,29,37]", "10 14 13 29 37"],
      normalise: "list", hint: "five numbers, in order" }
  ] },

{ n: 12, marks: 12, type: "code", fn: "house_report",
  stem: "A research platform stores each reaction-time record as a dictionary:<br><code>{'name': str, 'house': str, 'age': int, 'time': float}</code>",
  q: `Write the function <code>house_report(records)</code>.

It must return a dictionary mapping each house name to a dictionary with keys <code>'count'</code> and <code>'mean'</code>, where:
<ul>
<li>a record is <strong>invalid</strong> and must be ignored if its <code>'time'</code> is not greater than 0;</li>
<li><code>'count'</code> is the number of valid records for that house;</li>
<li><code>'mean'</code> is the mean of their times, rounded to 3 decimal places;</li>
<li>a house with no valid records must not appear in the result;</li>
<li>an empty list of records returns an empty dictionary.</li>
</ul>`,
  starter: `def house_report(records):
    # Your code here
    return {}
`,
  tests: [
    { args: [[{name:"A",house:"Saturn",age:14,time:0.2},{name:"B",house:"Saturn",age:15,time:0.3},{name:"C",house:"Mars",age:14,time:0.5}]],
      expect: {Saturn:{count:2,mean:0.25}, Mars:{count:1,mean:0.5}}, label: "two houses, all records valid" },
    { args: [[]], expect: {}, label: "no records at all" },
    { args: [[{name:"A",house:"Mars",age:14,time:0},{name:"B",house:"Mars",age:14,time:-0.1}]],
      expect: {}, label: "every record invalid, so no house appears" },
    { args: [[{name:"A",house:"Saturn",age:14,time:0.1},{name:"B",house:"Saturn",age:14,time:0.2},{name:"C",house:"Saturn",age:14,time:0.0}]],
      expect: {Saturn:{count:2,mean:0.15}}, label: "an invalid record is excluded from the mean" },
    { args: [[{name:"A",house:"Mars",age:14,time:1/3},{name:"B",house:"Mars",age:14,time:1/3},{name:"C",house:"Mars",age:14,time:1/3}]],
      expect: {Mars:{count:3,mean:0.333}}, label: "the mean is rounded to 3 decimal places" }
  ] },

{ n: 13, marks: 8, type: "code", fn: "deep_total",
  stem: "Sensor readings arrive as a list that may contain numbers, strings and further lists, nested to any depth.",
  q: `Write the <strong>recursive</strong> function <code>deep_total(data)</code> that returns the sum of every number anywhere in the structure, ignoring any value that is not a number.

For example, <code>deep_total([1, [2, "x", [3.5]], "y"])</code> returns <code>6.5</code>. An empty list returns <code>0</code>.`,
  starter: `def deep_total(data):
    # Your code here
    return 0
`,
  tests: [
    { args: [[1, [2, "x", [3.5]], "y"]], expect: 6.5, label: "the worked example" },
    { args: [[]], expect: 0, label: "an empty list" },
    { args: [["a", ["b", ["c"]]]], expect: 0, label: "no numbers anywhere" },
    { args: [[1, [2, [3, [4, [5]]]]]], expect: 15, label: "nested five levels deep" },
    { args: [[0.1, [0.2], [[0.3]]]], expect: 0.6000000000000001, tol: 0.0001, label: "floats at several depths" }
  ] },

{ n: 14, marks: 10, type: "written",
  stem: "The platform must find whether a given reaction time appears in a dataset of 2 million records. A developer proposes replacing a linear search with a binary search. The dataset is rebuilt from scratch each morning and then queried roughly 50,000 times during the day.",
  q: "Evaluate the developer's proposal.",
  scheme: [
    "Linear search O(n): ~2,000,000 comparisons worst case per query; no precondition on the data.",
    "Binary search O(log n): ~21 comparisons worst case per query — around five orders of magnitude fewer.",
    "Binary search requires the data to be sorted: a one-off O(n log n) cost each morning.",
    "Amortisation: the sort is paid once per day but saves on 50,000 queries, so the proposal is sound here.",
    "Candidate should quantify: 50,000 × 2,000,000 vs 50,000 × 21 plus one sort.",
    "Counter-considerations: memory/stability of the sort, cost if data changed between queries, duplicates.",
    "Alternative: a hash table gives O(1) average lookup and may beat both — credit this strongly.",
    "Markbands — 1-3: describes the two searches with little comparison. 4-6: correct complexities and a comparison, limited justification. 7-8: quantified comparison that accounts for the sorting cost and reaches a supported judgement. 9-10: as above plus a considered alternative or limitation, with a clear evaluative conclusion."
  ] },

{ n: 15, marks: 15, type: "written",
  stem: `<strong>Case study.</strong> A school research project collects reaction-time measurements from 650 students. The data is currently held in a single spreadsheet on one teacher's laptop. The school proposes moving to a cloud-hosted database with a web front end, and later using a machine learning model trained on the collected data to predict a student's reaction time from their age, house and time of day.`,
  parts: [
    { type: "written", marks: 3,
      q: "Outline <strong>three</strong> advantages of moving the data from the spreadsheet to a cloud-hosted database.",
      scheme: ["1 mark each, max 3: concurrent multi-user access; access control / authentication per user; automatic backup and recovery; data integrity through constraints and types; scalability beyond spreadsheet row limits; remote access from any device; audit trail; reduced redundancy through normalisation."] },
    { type: "written", marks: 5,
      q: "Explain the measures the school should take to protect this data, given that it concerns named students aged under 16.",
      scheme: [
        "Encryption in transit (TLS/HTTPS) and at rest.",
        "Authentication and role-based access control; least privilege for teachers vs administrators.",
        "Pseudonymisation or anonymisation — replace names with identifiers for analysis.",
        "Informed consent from parents/guardians; data minimisation; stated retention period.",
        "Backup strategy and tested recovery; audit logging of access.",
        "Legal duty of care for minors' data; compliance regime (e.g. GDPR-style).",
        "Award up to 5. Expect technical AND procedural/ethical measures; purely technical answers capped at 3."
      ] },
    { type: "written", marks: 7,
      q: "Discuss whether the school should deploy the proposed machine learning model.",
      scheme: [
        "Training data of 650 students from one school is small and unrepresentative — limited generalisation.",
        "Correlation vs causation: age/house/time-of-day may be proxies for confounders.",
        "'House' carries no causal relationship to reaction time; including it risks spurious or unfair inference.",
        "Risk of the prediction being used to label or stream students — consequential harm from a low-stakes dataset.",
        "Bias: students with disabilities or differing access to practice may be systematically mispredicted.",
        "Transparency and explainability; who is accountable for a wrong prediction.",
        "Consent for a secondary purpose: data gathered for a science experiment reused for prediction.",
        "Mitigations: keep it descriptive rather than predictive; validate against a held-out set; publish limitations.",
        "Markbands — 1-2: states an advantage or risk with no development. 3-4: describes benefits and risks, little balance. 5-6: balanced discussion covering both technical limitations and ethical implications. 7: sustained, balanced discussion reaching a justified conclusion, with explicit reference to the small and unrepresentative dataset."
      ] }
  ] }
  ] }
  ]
};
