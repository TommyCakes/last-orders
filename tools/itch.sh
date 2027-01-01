#!/bin/bash
# Builds and zips the game for itch.io: bash tools/itch.sh, then upload dist/last-orders-itch.zip
cd "$(dirname "$0")/.." && python3 tools/build.py && rm -f dist/last-orders-itch.zip && zip -q9 dist/last-orders-itch.zip index.html embers.mp3 pure.mp3 rafters.mp3 tavern.mp3 && unzip -l dist/last-orders-itch.zip
