// Validation only — never shipped to the page. Each probe is appended to the BROKEN
// program and prints exactly the thing its trace question asks about, so the declared
// answer can be checked against what the code really does.
module.exports = {
  2:  { probe: 'print("__TRACE__", average)' },
  3:  { probe: 'print("__TRACE__", len(all_times))' },
  4:  { probe: 'print("__TRACE__", len(times))' },
  7:  { probe: 'print("__TRACE__", "yes" if total == 0.3 else "no")' },
  8:  { probe: 'print("__TRACE__", oldest)' },
  9:  { derive: 'linecount' },
  10: { probe: 'print("__TRACE__", count)' }
  // 1 and 12 raise an error; 5, 6 and 11 are checked against the last printed line.
};
