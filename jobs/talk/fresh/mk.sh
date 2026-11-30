#!/bin/bash
set -e
cd /home/claude/uk-reel-studio/jobs/talk/fresh
O=/home/claude/uk-reel-studio/output; U=/mnt/user-data/outputs
HV="-c:v libx265 -pix_fmt yuv420p10le -tag:v hvc1 -color_primaries bt2020 -color_trc arib-std-b67 -colorspace bt2020nc -color_range tv -preset fast -crf 17"
XP='colorprim=bt2020:transfer=arib-std-b67:colormatrix=bt2020nc:range=limited:hdr10=0:log-level=error:pools=2:frame-threads=1'
mk(){ # in out crop_w crop_h x y speed bed eq
 ffmpeg -v error -y -i $U/$1 -i $8 -filter_complex "[0:v]crop=$3:$4:$5:$6,scale=1080:1920:flags=lanczos,setpts=PTS/$7,fps=60,$9,format=yuv420p10le,setsar=1[v];[0:a]atempo=$7[va];[1:a]volume=0.10[m];[va][m]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9[a]" -map "[v]" -map "[a]" $HV -x265-params $XP -r 60 -c:a aac -b:a 256k -ar 48000 -movflags +faststart $O/$2
 cp $O/$2 $U/$2; echo "DONE $2"; }
mk talk-v4.mp4 talk-v4-fresh.mp4 1036 1842 22 30 1.04 bedA.wav "eq=contrast=1.04:saturation=1.10:gamma=0.98"
mk talk-v3.mp4 talk-v3-fresh.mp4 1024 1820 28 36 1.05 bedB.wav "eq=contrast=1.03:saturation=0.94:brightness=0.01"
echo ALLDONE
