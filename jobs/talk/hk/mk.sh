#!/bin/bash
set -e
cd /home/claude/uk-reel-studio/jobs/talk/hk
O=/home/claude/uk-reel-studio/output; U=/mnt/user-data/outputs
T=/mnt/user-data/outputs/talk-v2.mp4
CV='scale=in_color_matrix=bt601:in_range=tv,format=gbrp16le,scale=out_color_matrix=bt2020:out_range=tv,format=yuv420p10le'
HV="-c:v libx265 -pix_fmt yuv420p10le -tag:v hvc1 -color_primaries bt2020 -color_trc arib-std-b67 -colorspace bt2020nc -color_range tv -preset fast -crf 17"
XP='colorprim=bt2020:transfer=arib-std-b67:colormatrix=bt2020nc:range=limited:hdr10=0:log-level=error:pools=2:frame-threads=1'
S2=$(python3 -c "print(272/60)")
# A: old hook with its overlay + sound
ffmpeg -v error -y -t 4.42 -i /mnt/user-data/outputs/speak-hook3.mp4 -ss $S2 -i $T -filter_complex "[0:v]fps=60,format=yuv420p10le,setsar=1[v0];[0:a]aresample=48000,afade=t=out:st=4.39:d=0.03[a0];[1:v]fps=60,format=yuv420p10le,setsar=1[v1];[1:a]aresample=48000,afade=t=in:d=0.02[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]" -map "[v]" -map "[a]" $HV -x265-params $XP -r 60 -c:a aac -b:a 256k -ar 48000 -movflags +faststart $O/talk-v3.mp4
cp $O/talk-v3.mp4 $U/talk-v3.mp4; echo ADONE
# B: old hook raw, no overlay
ffmpeg -v error -y -ss 15.27 -t 4.42 -i ../../english/src60.mp4 -i grad.png -ss $S2 -i $T -filter_complex "[0:v]fps=60,setsar=1[r];[r][1:v]overlay=0:0,$CV[v0];[0:a]aresample=48000,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000,afade=t=out:st=4.39:d=0.03[a0];[2:v]fps=60,format=yuv420p10le,setsar=1[v1];[2:a]aresample=48000,afade=t=in:d=0.02[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]" -map "[v]" -map "[a]" $HV -x265-params $XP -r 60 -c:a aac -b:a 256k -ar 48000 -movflags +faststart $O/talk-v3-clean.mp4
cp $O/talk-v3-clean.mp4 $U/talk-v3-clean.mp4; echo BDONE
