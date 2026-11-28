module.exports = {
  house_report: {
    good: `def house_report(records):
    totals = {}
    for r in records:
        if r["time"] > 0:
            h = r["house"]
            if h not in totals:
                totals[h] = [0.0, 0]
            totals[h][0] += r["time"]
            totals[h][1] += 1
    out = {}
    for h in totals:
        s, c = totals[h]
        out[h] = {"count": c, "mean": round(s / c, 3)}
    return out
`,
    bad: {
      "counts invalid records in the mean": `def house_report(records):
    totals = {}
    for r in records:
        h = r["house"]
        if h not in totals: totals[h] = [0.0, 0]
        totals[h][0] += r["time"]; totals[h][1] += 1
    return {h: {"count": c, "mean": round(s / c, 3)} for h, (s, c) in totals.items()}
`,
      "forgets to round": `def house_report(records):
    totals = {}
    for r in records:
        if r["time"] > 0:
            h = r["house"]
            if h not in totals: totals[h] = [0.0, 0]
            totals[h][0] += r["time"]; totals[h][1] += 1
    return {h: {"count": c, "mean": s / c} for h, (s, c) in totals.items()}
`,
      "keeps empty houses": `def house_report(records):
    out = {}
    for r in records:
        out.setdefault(r["house"], {"count": 0, "mean": 0.0})
    for r in records:
        if r["time"] > 0:
            out[r["house"]]["count"] += 1
    return out
`
    }
  },
  deep_total: {
    good: `def deep_total(data):
    total = 0
    for item in data:
        if isinstance(item, list):
            total += deep_total(item)
        elif isinstance(item, (int, float)):
            total += item
    return total
`,
    bad: {
      "not recursive, only one level": `def deep_total(data):
    total = 0
    for item in data:
        if isinstance(item, (int, float)): total += item
    return total
`,
      "crashes on strings": `def deep_total(data):
    total = 0
    for item in data:
        if isinstance(item, list): total += deep_total(item)
        else: total += item
    return total
`
    }
  }
};
