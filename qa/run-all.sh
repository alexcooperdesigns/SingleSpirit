#!/usr/bin/env bash
# Date Creator QA safety net: T02 syntax, T03 integrity, T04 smoke, inline-handler scope (T41/T42 class), T05 a11y.
# Usage: qa/run-all.sh [path/to/index.html]
# Every step runs even if an earlier one fails; exit status is non-zero if any step failed.
# Reports land in qa/out/ (gitignored). Headless Chromium results are not real-device results.
set -u
cd "$(dirname "$0")/.."
TARGET="${1:-index.html}"
OUT="${QA_OUT:-qa/out}"
mkdir -p "$OUT"

declare -a NAMES CODES
run() {
  local name="$1"; shift
  echo
  echo "=== $name: $*"
  "$@" > "$OUT/$name.stdout.json" 2> >(tee "$OUT/$name.stderr.log" >&2)
  local code=$?
  NAMES+=("$name"); CODES+=("$code")
  tail -n 40 "$OUT/$name.stdout.json"
}

echo "Date Creator QA | target: $TARGET | sha256: $(sha256sum "$TARGET" | cut -c1-16) | repo HEAD: $(git rev-parse --short HEAD 2>/dev/null || echo n/a) | node $(node -v)"

run extract   node qa/extract.cjs   "$TARGET"
run integrity node qa/integrity.cjs "$TARGET" --out "$OUT/integrity.json" ${QA_EXPECT:+--expect "$QA_EXPECT"}
run smoke     node qa/smoke.cjs     "$TARGET" --out "$OUT"
run handlers  node qa/handlers.cjs  "$TARGET" --out "$OUT/handlers.json"
run resilience node qa/resilience.cjs "$TARGET"
run a11y      node qa/a11y.cjs      "$TARGET" --out "$OUT"

echo
echo "=== Summary ($TARGET)"
FAIL=0
for i in "${!NAMES[@]}"; do
  c="${CODES[$i]}"
  if [ "$c" = "0" ]; then s="PASS"; else s="FAIL (exit $c)"; FAIL=1; fi
  printf '  %-10s %s\n' "${NAMES[$i]}" "$s"
done
if [ -f "$OUT/smoke.json" ]; then
  node -e '
    const s=require(require("path").resolve(process.argv[1])).summary;
    const uniq=a=>[...new Set(a.map(x=>x.replace(/^\S+ /,"")))];
    if(s.knownFailures.length) console.log("  known failures (not counted):\n    "+uniq(s.knownFailures).join("\n    "));
    if(s.knownNowPassing.length) console.log("  known failures now passing (remove from qa/lib.cjs KNOWN):\n    "+[...new Set(s.knownNowPassing.map(x=>x.replace(/ at \S+$/,"")))].join("\n    "));
  ' "$OUT/smoke.json" || true
fi
if [ "$FAIL" = "0" ]; then echo "QA RESULT: PASS"; else echo "QA RESULT: FAIL"; fi
exit $FAIL
