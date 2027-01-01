#!/bin/sh
# Draws every picture of the page. draw.sh <folder for the big pictures>
set -e; HERE=$(cd "$(dirname "$0")" && pwd); OUT=${1:?folder}; mkdir -p "$OUT"; APP=${BLENDER:-/Applications/Blender.app/Contents}
draw() { F=$1; shift; "$APP/MacOS/Blender" -b --factory-startup -noaudio --python-exit-code 1 --python "$HERE/$F.py" -- out="$OUT" "$@" | grep "SHOT\|Error" ; }
draw flight dots=420 samples=64 noise=.05
draw kitchen dots=700 do=full,empty samples=112 noise=.03
draw desk dots=304 do=full,empty,glow,bare,alone,cut samples=128 noise=.025
trip() { NAME=$1; SHAPE=$2; BOX=$3; DOTS=$4; draw moments do="$NAME" shape="$SHAPE" box="$BOX" dots="$DOTS" samples=144 noise=.022; }
trip week wide 4.15,1.85,1.75,1.69 430; trip plan wide 2.2,1.05,.95,.95 790; trip message wide 2.45,1.05,1.0,1.0 740
trip week tall 2.1,1.9,1.9,4.3 310; trip plan tall 1.0,.95,1.15,2.0 640; trip message tall 1.1,1.1,1.1,2.45 564
# The Esc key, up and pressed down.
draw key box=.80,.40,.34,.35 turn=-.5 up=.40 dots=2134 samples=128 noise=.022; draw key shape=tall box=.36,.34,.42,.66 turn=-.5 up=.50 dots=1772 samples=128 noise=.022
# The kitchen counter for the task on the iPhone alone, and the cans as the shop shows them.
draw solo dots=540 samples=72 noise=.045 do=full,empty; draw solo shape=tall dots=520 samples=72 noise=.045 do=full,empty
draw pack do=mango,lime,berry samples=40 noise=.07 size=860; draw pack do=monster samples=48 noise=.05 size=1100
# The long table behind "what the AI gets to see".
draw sees dots=94 samples=80 noise=.05; cwebp -quiet -q 62 -m 6 -sharp_yuv "$OUT/sees.png" -o "$HERE/../../assets/safe/room.webp"
# The end of the page: the glass name with the star at 16 places, and the Mac of "Get Friday", with the room once more in two lights.
draw name dots=300 samples=96 noise=.035 do=all json=1; draw get do=light; draw get do=full dots=380 samples=110 noise=.03
PY=$(ls "$APP"/Resources/*/python/bin/python3* | head -1); "$PY" -I "$HERE/trip.py" "$OUT" "$HERE/../.."; "$PY" -I "$HERE/finish.py" "$OUT" "$HERE/../.."; "$PY" -I "$HERE/away.py" "$OUT" "$HERE/../.."; "$PY" -I "$HERE/counter.py" "$OUT" "$HERE/../.."; "$PY" -I "$HERE/end.py" "$OUT" "$HERE/../.."
