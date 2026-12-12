#!/bin/bash
set -e
cd /home/claude/uk-reel-studio
python3 jobs/wifi4/mk_sfx.py 2>&1 | tail -1 || true
export REEL_HDR=1 REEL_WARM=0.45
python3 engine/reel.py overlay jobs/wifi4 T
echo OVERLAYS
python3 engine/reel.py comp jobs/wifi4
echo COMP
cd jobs/wifi4 && python3 versions.py
echo ALLDONE
