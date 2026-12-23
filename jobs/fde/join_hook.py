# join h1.mp4 (first 250 frames, new hook) + fde-v2.mp4 from its keyframe at frame 250, video stream copy, new audio
import av
from fractions import Fraction
O='../../output/fde-v2.mp4'; N='../../output/fde-v3.mp4'
a=av.open('h1.mp4'); b=av.open(O); c=av.open('a3.m4a'); o=av.open(N,'w',options={'movflags':'+faststart'})
v=o.add_stream_from_template(a.streams.video[0]); v.codec_tag='hvc1'; s=o.add_stream_from_template(c.streams.audio[0])
TB=Fraction(1,60); i=0
def put(p):
    global i
    f=round(p.pts*p.time_base/TB); p.time_base=TB; p.pts=f; p.dts=i-2; p.duration=1; i+=1; p.stream=v; o.mux(p)
for p in a.demux(video=0):
    if p.pts is not None: put(p)
print('hook',i)
for p in b.demux(video=0):
    if p.pts is not None and round(p.pts*p.time_base/TB)>=250: put(p)
print('total',i)
for p in c.demux(audio=0):
    if p.pts is not None: p.stream=s; o.mux(p)
o.close()
import hashlib
print('same headers', a.streams.video[0].codec_context.extradata==b.streams.video[0].codec_context.extradata)
