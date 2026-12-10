#!/usr/bin/env bash
# Fabrique un bruitage (ElevenLabs, identifiant injecté par le proxy) dans assets/sfx/ de l'épisode.
# Usage (depuis video/) : bash ../../papier/scripts/sfx.sh nom durée "description en anglais"
set -euo pipefail
mkdir -p assets/sfx
curl -sS -f -X POST "https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_128" -H "content-type: application/json" \
  -d "$(python3 -I -c 'import json,sys; print(json.dumps({"text":sys.argv[1],"duration_seconds":float(sys.argv[2]),"prompt_influence":0.6}))' "$3" "$2")" \
  -o "assets/sfx/$1.mp3" && echo "$1 ok"
