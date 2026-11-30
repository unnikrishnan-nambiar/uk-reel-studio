#!/bin/bash
set -e
cd /home/claude/uk-reel-studio/jobs/talk/fresh
O=/home/claude/uk-reel-studio/output; U=/mnt/user-data/outputs
HV="-c:v libx265 -pix_fmt yuv420p10le -tag:v hvc1 -color_primaries bt2020 -color_trc arib-std-b67 -colorspace bt2020nc -color_range tv -preset fast -crf 17"
XP='colorprim=bt2020:transfer=arib-std-b67:colormatrix=bt2020nc:range=limited:hdr10=0:log-level=error:pools=2:frame-threads=1'
ffmpeg -v error -y -i $U/talk-v5.mp4 -i bedB.wav -filter_complex "[0:v]crop=1000:1778:8:50,scale=1080:1920:flags=lanczos,setpts=PTS/1.06,fps=60,eq=contrast=1.06:saturation=1.14:gamma=0.97,format=yuv420p10le,setsar=1[v];[0:a]atempo=1.06[va];[1:a]volume=0.18,highpass=f=60[m];[va][m]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9[a]" -map "[v]" -map "[a]" $HV -x265-params $XP -r 60 -c:a aac -b:a 256k -ar 48000 -movflags +faststart $O/talk-v5-fresh.mp4
cp $O/talk-v5-fresh.mp4 $U/; echo V5DONE
