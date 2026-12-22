module.exports = {
  above_average: {
    good: `def above_average(marks):
    if len(marks) == 0:
        return []
    mean = sum(marks) / len(marks)
    result = []
    for m in marks:
        if m > mean:
            result.append(m)
    return result
`,
    bad: {
      "uses >= so a mark equal to the mean slips in": `def above_average(marks):
    if not marks: return []
    mean = sum(marks) / len(marks)
    return [m for m in marks if m >= mean]
`,
      "crashes on an empty list": `def above_average(marks):
    mean = sum(marks) / len(marks)
    return [m for m in marks if m > mean]
`,
      "sorts the result instead of keeping order": `def above_average(marks):
    if not marks: return []
    mean = sum(marks) / len(marks)
    return sorted([m for m in marks if m > mean])
`,
      "removes the low marks from the caller's list": `def above_average(marks):
    if not marks: return []
    mean = sum(marks) / len(marks)
    for m in list(marks):
        if m <= mean: marks.remove(m)
    return marks
`
    }
  },
  student_totals: {
    good: `def student_totals(rows):
    totals = []
    for row in rows:
        total = 0
        for mark in row:
            total = total + mark
        totals.append(total)
    return totals
`,
    bad: {
      "returns one grand total instead of one per student": `def student_totals(rows):
    total = 0
    for row in rows:
        for mark in row: total += mark
    return [total]
`,
      "resets the total in the wrong place": `def student_totals(rows):
    totals = []
    total = 0
    for row in rows:
        for mark in row: total += mark
        totals.append(total)
    return totals
`
    }
  }
};
