// Debug Lab II. Harder bank: almost every program runs to completion and prints a
// plausible but wrong answer. `line` lists every line that may fairly be called the
// fault. `trace` asks what the BROKEN program really does — not what it should do.
module.exports = [
{
  id: 1, title: "Age check that will not compare",
  brief: "Reads two ages, rejects anything outside 12 to 16, and stores the rest.",
  cat: "TYPE", line: [4],
  code: `ages = []
for i in range(2):
    age = input("Enter age: ")
    if age < 12 or age > 16:
        print("Invalid age")
    else:
        ages.append(age)
print("Stored:", len(ages))`,
  trace: { q: "Run it and enter 14, then 15. What does the program do?",
           in: "14\n15\n", accept: ["error", "an error", "it crashes", "crashes", "typeerror", "type error", "stops with an error"],
           hint: "one or two words" },
  tests: [
    { in: "14\n15\n", need: [["noerr"], ["has", "Stored: 2"]], label: "both ages are inside the range, so both are stored" },
    { in: "11\n14\n", need: [["noerr"], ["has", "Invalid age"], ["has", "Stored: 1"]], label: "the first age is outside the range and must be rejected" }
  ]
},
{
  id: 2, title: "Average that collapses",
  brief: "Totals three reaction times and divides by how many there are.",
  cat: "ARITH", line: [5],
  code: `times = [0.31, 0.47, 0.22]
total = 0
for i in range(len(times)):
    total += times[i]
average = total // len(times)
print("Average reaction time:", average)`,
  trace: { q: "What number does it print?", in: "", accept: ["0.0", "0"], hint: "a number" },
  tests: [
    { in: "", need: [["noerr"], ["num", 0.3333]], label: "the mean of the three times in the list" },
    { in: "", patch: [["[0.31, 0.47, 0.22]", "[0.40, 0.60, 0.50]"]], need: [["noerr"], ["num", 0.5]],
      label: "same program, different times" }
  ]
},
{
  id: 3, title: "Two names, one list",
  brief: "Takes the whole-school list, then builds a Saturn list from it and adds a late Saturn student.",
  cat: "REFERENCE", line: [2],
  code: `all_times = [0.30, 0.50, 0.40]
saturn_times = all_times
saturn_times.append(0.90)
print("All students:", len(all_times))
print("Saturn students:", len(saturn_times))`,
  trace: { q: "What number does it print for All students?", in: "", accept: ["4"], hint: "a number" },
  tests: [
    { in: "", need: [["noerr"], ["has", "All students: 3"], ["has", "Saturn students: 4"]],
      label: "the school list must stay at 3 while the Saturn list grows to 4" }
  ]
},
{
  id: 4, title: "Removing the slow ones",
  brief: "Deletes every reaction time above 0.90 from the list.",
  cat: "CONTROL", line: [2, 4],
  code: `times = [0.20, 0.95, 0.99, 0.30]
for t in times:
    if t > 0.90:
        times.remove(t)
print("Remaining:", len(times), times)`,
  trace: { q: "How many values are left in the list at the end?", in: "", accept: ["3"], hint: "a number" },
  tests: [
    { in: "", need: [["noerr"], ["has", "Remaining: 2"]], label: "every value above 0.90 is removed and the rest stay" },
    { in: "", patch: [["[0.20, 0.95, 0.99, 0.30]", "[0.93, 0.94, 0.10, 0.95, 0.20]"]],
      need: [["noerr"], ["has", "Remaining: 2"]], label: "same program, three values above 0.90" }
  ]
},
{
  id: 5, title: "Validation that never fires",
  brief: "Keeps asking until the age is from 12 to 16, then accepts it.",
  cat: "COMPARE", line: [2],
  code: `age = int(input("Enter age: "))
while age < 12 and age > 16:
    print("Age must be from 12 to 16")
    age = int(input("Enter age: "))
print("Age accepted:", age)`,
  trace: { q: "Run it and enter 9. What does it print after that?", in: "9\n",
           accept: ["age accepted: 9", "age accepted 9", "accepted: 9", "accepted 9", "9"], hint: "the line it prints" },
  tests: [
    { in: "9\n14\n", need: [["noerr"], ["has", "Age must be"], ["has", "Age accepted: 14"]], label: "9 is rejected, then 14 is accepted" },
    { in: "14\n", need: [["noerr"], ["has", "Age accepted: 14"], ["nothas", "Age must be"]], label: "14 is valid first time" },
    { in: "17\n12\n", need: [["noerr"], ["has", "Age must be"], ["has", "Age accepted: 12"]], label: "17 is rejected, 12 is accepted" }
  ]
},
{
  id: 6, title: "House names that nearly match",
  brief: "Keeps asking until the house is Saturn or Mars.",
  cat: "COMPARE", line: [2],
  code: `house = input("Enter house: ")
while house not in "SaturnMars":
    print("Invalid house")
    house = input("Enter house: ")
print("House accepted:", house)`,
  trace: { q: "Run it and enter urn. What does it print after that?", in: "urn\n",
           accept: ["house accepted: urn", "house accepted urn", "accepted: urn", "accepted urn", "urn"],
           hint: "the line it prints" },
  tests: [
    { in: "urn\nSaturn\n", need: [["noerr"], ["has", "Invalid house"], ["has", "House accepted: Saturn"]],
      label: "urn is not a house, so it is rejected before Saturn is accepted" },
    { in: "Saturn\n", need: [["noerr"], ["has", "House accepted: Saturn"], ["nothas", "Invalid house"]],
      label: "Saturn is valid first time" },
    { in: "Mars\n", need: [["noerr"], ["has", "House accepted: Mars"], ["nothas", "Invalid house"]],
      label: "Mars is valid first time" }
  ]
},
{
  id: 7, title: "A total that refuses to equal",
  brief: "Adds the two reaction times and checks whether they come to exactly 0.3.",
  cat: "ARITH", line: [5],
  code: `times = [0.1, 0.2]
total = 0
for i in range(len(times)):
    total += times[i]
if total == 0.3:
    print("Total is exactly 0.3")
else:
    print("Total is not 0.3:", total)`,
  trace: { q: "Does it say the total is exactly 0.3? Answer yes or no.", in: "", accept: ["no", "n"], hint: "yes or no" },
  tests: [
    { in: "", need: [["noerr"], ["has", "exactly"]], label: "0.1 + 0.2 should be treated as 0.3" },
    { in: "", patch: [["[0.1, 0.2]", "[0.25, 0.05]"]], need: [["noerr"], ["has", "exactly"]],
      label: "same program, 0.25 + 0.05 also comes to 0.3" }
  ]
},
{
  id: 8, title: "The oldest student",
  brief: "Finds the largest age in the list.",
  cat: "INDEX", line: [3],
  code: `ages = [12, 13, 16]
oldest = ages[0]
for i in range(len(ages) - 1):
    if ages[i] > oldest:
        oldest = ages[i]
print("Oldest:", oldest)`,
  trace: { q: "What number does it print?", in: "", accept: ["13"], hint: "a number" },
  tests: [
    { in: "", need: [["noerr"], ["has", "Oldest: 16"]], label: "the largest age in the list" },
    { in: "", patch: [["[12, 13, 16]", "[14, 12, 13, 15]"]], need: [["noerr"], ["has", "Oldest: 15"]],
      label: "same program, four ages with the largest one last" }
  ]
},
{
  id: 9, title: "Reporting too often",
  brief: "Totals the Saturn reaction times and reports the total once, at the end.",
  cat: "CONTROL", line: [7],
  code: `houses = ["Saturn", "Mars", "Saturn"]
times = [0.20, 0.50, 0.30]
saturn_total = 0
for i in range(len(houses)):
    if houses[i] == "Saturn":
        saturn_total += times[i]
    print("Saturn total:", saturn_total)`,
  trace: { q: "How many lines does this program print?", in: "", accept: ["3"], hint: "a number" },
  tests: [
    { in: "", need: [["noerr"], ["count", "Saturn total", 1], ["num", 0.5]],
      label: "one line only, showing the finished total" },
    { in: "", patch: [["[0.20, 0.50, 0.30]", "[0.15, 0.80, 0.25]"]],
      need: [["noerr"], ["count", "Saturn total", 1], ["num", 0.4]], label: "same program, different times" }
  ]
},
{
  id: 10, title: "Counting the wrong students",
  brief: "Averages the reaction times of the Saturn students only.",
  cat: "CONTROL", line: [8],
  code: `houses = ["Saturn", "Mars", "Saturn"]
times = [0.20, 0.50, 0.30]
total = 0
count = 0
for i in range(len(houses)):
    if houses[i] == "Saturn":
        total += times[i]
    count += 1
print("Saturn average:", total / count)`,
  trace: { q: "What number does the program divide by?", in: "", accept: ["3"], hint: "a number" },
  tests: [
    { in: "", need: [["noerr"], ["num", 0.25]], label: "the mean of the Saturn students only" },
    { in: "", patch: [["[0.20, 0.50, 0.30]", "[0.10, 0.90, 0.50]"]], need: [["noerr"], ["num", 0.3]],
      label: "same program, different times" }
  ]
},
{
  id: 11, title: "A search that gives up",
  brief: "Searches the list for a reaction time the user types in.",
  cat: "CONTROL", line: [7],
  code: `times = [0.45, 0.22, 0.61, 0.18]
target = float(input("Enter a time to find: "))
found = False
for i in range(len(times)):
    if times[i] == target:
        found = True
    break
print("Found:", found)`,
  trace: { q: "Run it and enter 0.61. What does it print?", in: "0.61\n",
           accept: ["found: false", "found false", "false"], hint: "the line it prints" },
  tests: [
    { in: "0.61\n", need: [["noerr"], ["has", "Found: True"]], label: "a time that is in the list is found" },
    { in: "0.18\n", need: [["noerr"], ["has", "Found: True"]], label: "the last value in the list is found too" },
    { in: "0.99\n", need: [["noerr"], ["has", "Found: False"]], label: "a time that is not in the list is not found" }
  ]
},
{
  id: 12, title: "The house with nobody in it",
  brief: "Stores three students, asks which house to report on, and averages that house.",
  cat: "ZERO", line: [13],
  code: `houses = []
times = []
for i in range(3):
    houses.append(input("Enter house: "))
    times.append(float(input("Enter reaction time: ")))
chosen = input("Which house? ")
total = 0
count = 0
for i in range(len(houses)):
    if houses[i] == chosen:
        total += times[i]
        count += 1
print("Average for", chosen, "is", total / count)`,
  trace: { q: "Enter three Saturn students, then ask for Mars. What does the program do?",
           in: "Saturn\n0.2\nSaturn\n0.3\nSaturn\n0.4\nMars\n",
           accept: ["error", "an error", "it crashes", "crashes", "zerodivisionerror", "division by zero",
                    "divides by zero", "stops with an error"], hint: "one or two words" },
  tests: [
    { in: "Saturn\n0.2\nMars\n0.6\nSaturn\n0.4\nSaturn\n", need: [["noerr"], ["num", 0.3]],
      label: "the mean of the Saturn students only" },
    { in: "Saturn\n0.2\nSaturn\n0.3\nSaturn\n0.4\nMars\n", need: [["noerr"]],
      label: "nobody is in Mars — the program must still finish without crashing" }
  ]
}
];
