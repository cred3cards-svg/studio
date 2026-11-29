import sys, builtins, io, traceback, json, math, copy

def _runfn(user_code, fn_name, calls):
    """exec the student's code, then call fn_name with each argument list."""
    out = io.StringIO(); real_out = sys.stdout; sys.stdout = out
    results = []
    try:
        ns = {"__name__": "__main__"}
        try:
            exec(compile(user_code, "answer.py", "exec"), ns)
        except SyntaxError as e:
            return {"fatal": "SyntaxError: %s (line %s)" % (e.msg or "", e.lineno), "results": []}
        except Exception as e:
            return {"fatal": "%s: %s" % (type(e).__name__, e), "results": []}
        fn = ns.get(fn_name)
        if not callable(fn):
            return {"fatal": "No function named %s was defined" % fn_name, "results": []}
        for args in calls:
            steps = [0]
            def _trace(f, ev, a):
                steps[0] += 1
                if steps[0] > 300000: raise RuntimeError("ran too long (endless loop?)")
                return _trace
            before = copy.deepcopy(args)
            try:
                sys.settrace(_trace)
                val = fn(*args)
                sys.settrace(None)
                results.append({"ok": True, "value": val, "mutated": args != before})
            except Exception as e:
                sys.settrace(None)
                results.append({"ok": False, "error": "%s: %s" % (type(e).__name__, e)})
    finally:
        sys.settrace(None); sys.stdout = real_out
    return {"fatal": "", "results": results}

def _same(a, b, tol):
    if isinstance(a, bool) != isinstance(b, bool): return False
    if isinstance(a, (int, float)) and isinstance(b, (int, float)):
        return abs(a - b) <= tol
    if isinstance(a, dict) and isinstance(b, dict):
        if set(a.keys()) != set(b.keys()): return False
        return all(_same(a[k], b[k], tol) for k in a)
    if isinstance(a, list) and isinstance(b, list):
        return len(a) == len(b) and all(_same(x, y, tol) for x, y in zip(a, b))
    return a == b
