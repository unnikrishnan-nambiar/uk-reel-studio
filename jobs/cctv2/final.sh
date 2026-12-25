set -e
A='[0:a]highpass=f=70,acompressor=threshold=-24dB:ratio=2.2:attack=8:release=140,loudnorm=I=-14:TP=-1.5:LRA=7,aresample=48000[v0];[1:a]volume=0.32[sx];[v0][sx]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000,afade=t=out:st=88.85:d=0.25[aa]'
V='[0:v]scale=in_color_matrix=bt2020:in_range=tv,format=yuv444p10le[b];[2:v]scale=out_color_matrix=bt2020:out_range=tv,format=yuva444p10le[vg];[1:v]scale=out_color_matrix=bt2020:out_range=tv,format=yuva444p10le[ov];[b][vg]overlay=format=yuv444p10[b1];[b1][ov]overlay=format=yuv444p10:shortest=1,fps=60,format=yuv420p10le,setsar=1[vv]'
ffmpeg -v error -y -i base.mov -framerate 30 -i ovT/%05d.png -i vig.png -filter_complex "$V" -map '[vv]' -an -c:v libx265 -preset fast -crf 18 -pix_fmt yuv420p10le -tag:v hvc1 -color_primaries bt2020 -color_trc arib-std-b67 -colorspace bt2020nc -color_range tv -x265-params colorprim=bt2020:transfer=arib-std-b67:colormatrix=bt2020nc:range=limited:log-level=error -t 89.13 -movflags +faststart video_only.mp4
# sound is mixed on its own and muxed after: one combined pass dropped audio packets (v1 bug)
ffmpeg -v error -y -i body.wav -i sfx.wav -filter_complex "$A" -map '[aa]' -t 89.13 -c:a pcm_s16le mix.wav
ffmpeg -v error -y -i video_only.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -tag:v hvc1 -c:a aac -b:a 256k -ar 48000 -movflags +faststart ../../output/cctv-v4.mp4
echo FINALDONE
