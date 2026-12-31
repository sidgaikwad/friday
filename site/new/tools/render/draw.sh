#!/bin/sh
# Draws every picture of the two rooms. draw.sh <folder for the big pictures>
set -e; HERE=$(cd "$(dirname "$0")" && pwd); OUT=${1:?folder}; mkdir -p "$OUT"; APP=${BLENDER:-/Applications/Blender.app/Contents}
draw() { F=$1; shift; "$APP/MacOS/Blender" -b --factory-startup -noaudio --python-exit-code 1 --python "$HERE/$F.py" -- out="$OUT" "$@" | grep "SHOT\|Error" ; }
draw flight dots=420 samples=64 noise=.05
draw kitchen dots=700 do=full,empty samples=112 noise=.03
draw desk dots=304 do=full,empty,glow samples=128 noise=.025
"$(ls "$APP"/Resources/*/python/bin/python3* | head -1)" -I "$HERE/finish.py" "$OUT" "$HERE/../.."
