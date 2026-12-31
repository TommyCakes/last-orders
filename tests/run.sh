#!/bin/bash
# Builds, serves and plays the game in a headless browser. Needs: pip install playwright && playwright install chromium
# bash tests/run.sh        every quick test      bash tests/run.sh tour   screenshots of every screen, in shots/
cd "$(dirname "$0")/.." && python3 tools/build.py && mkdir -p shots/shots || exit 1
node tools/serve.js & S=$!; trap 'kill $S' EXIT; sleep 1; cd shots
for t in ${@:-antes endless daily seats requests sound}; do echo "== $t"; timeout 580 python3 ../tests/$t.py || echo "FAILED $t"; done
