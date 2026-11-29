module.exports = {
  mark_summary: {
    good: `def mark_summary(marks):
    total = 0
    passes = 0
    for m in marks:
        total = total + m
        if m >= 50:
            passes = passes + 1
    return {"total": total, "passes": passes}
`,
    bad: {
      "uses > 50 instead of >= 50": `def mark_summary(marks):
    total = 0; passes = 0
    for m in marks:
        total += m
        if m > 50: passes += 1
    return {"total": total, "passes": passes}
`,
      "counts every mark as a pass": `def mark_summary(marks):
    return {"total": sum(marks), "passes": len(marks)}
`
    }
  },
  valid_marks: {
    good: `def valid_marks(marks):
    result = []
    for m in marks:
        if m >= 0 and m <= 100:
            result.append(m)
    return result
`,
    bad: {
      "excludes the boundaries 0 and 100": `def valid_marks(marks):
    return [m for m in marks if m > 0 and m < 100]
`,
      "modifies the list it was given": `def valid_marks(marks):
    for m in list(marks):
        if m < 0 or m > 100: marks.remove(m)
    return marks
`
    }
  },
  highest: {
    good: `def highest(marks):
    if len(marks) == 0:
        return {"value": None, "index": -1}
    best = marks[0]
    pos = 0
    for i in range(len(marks)):
        if marks[i] > best:
            best = marks[i]
            pos = i
    return {"value": best, "index": pos}
`,
    bad: {
      "crashes on an empty list": `def highest(marks):
    best = marks[0]; pos = 0
    for i in range(len(marks)):
        if marks[i] > best: best = marks[i]; pos = i
    return {"value": best, "index": pos}
`,
      "returns the last tie, not the first": `def highest(marks):
    if not marks: return {"value": None, "index": -1}
    best = marks[0]; pos = 0
    for i in range(len(marks)):
        if marks[i] >= best: best = marks[i]; pos = i
    return {"value": best, "index": pos}
`
    }
  }
};
