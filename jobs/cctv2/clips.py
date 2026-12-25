# other creators' clips -> 1080x900 panels, laid on the top half of the graded base. No faces except the lip-reading clip.
import subprocess
from segs import *
U='/mnt/user-data/uploads/'; A=U+'358bfaf0358d4c39b6b97d97284b7536.mp4';B=U+'52d6e7776fd44c40a84174ec81b29989.mp4';C=U+'7de5594c-b35bc7b066e04b07a77d86d566402ed1.mp4';L=U+'98f99ad0b1284ce6b499a704636f0a33.mp4'
F=[(14.92,19.0,A,6.0,1,'[0]crop=720:600:0:680,scale=1080:900:flags=lanczos'),
 (19.0,23.53,B,2.0,.285,'[0]crop=720:850:0:130,split[a][b];[a]scale=1080:900,boxblur=30,eq=brightness=-.25[c];[b]scale=762:900:flags=lanczos[d];[c][d]overlay=159:0'),
 (23.81,27.72,B,3.5,.13,'[0]crop=720:850:0:130,split[a][b];[a]scale=1080:900,boxblur=30,eq=brightness=-.25[c];[b]scale=762:900:flags=lanczos[d];[c][d]overlay=159:0'),
 (28.09,32.95,C,2.4,.6,'[0]split[a][b];[a]crop=540:450:0:170,scale=1080:900:flags=lanczos[c];[b]crop=453:120:132:735,scale=680:180:flags=lanczos,pad=692:192:6:6:white[d];[c][d]overlay=54:44'),
 (32.95,35.31,C,13.1,1,'[0]crop=700:214:60:335,scale=1080:330:flags=lanczos,pad=1080:900:0:462:black'),
 (35.68,37.8,B,15.6,1,'[0]crop=720:600:0:330,scale=1080:900:flags=lanczos'),
 (52.7,61.19,L,1.2,1,'[0]crop=720:368:0:510,scale=1000:512:flags=lanczos,pad=1080:900:40:286:0x060b10')]
def e(s):
    b=0
    for a,z in ALL:
        if a<=s<z: return b+s-a
        b+=z-a
inp=[];fc='';last='0:v'
for i,(a,z,f,t,sp,v) in enumerate(F):
    n=round(e(a)*30); m=round((e(a)+z-a)*30)-n
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(t),'-i',f,'-filter_complex',v.replace('[0]',f'[0:v]setpts=(PTS-STARTPTS)/{sp},fps=30,setsar=1,')+f',tpad=stop_mode=clone:stop=300,format=yuv444p','-frames:v',str(m),'-an','-c:v','libx264','-crf','8','-preset','veryfast',f'c{i}.mp4'],check=True)
    inp+=['-itsoffset',f'{n/30:.5f}','-i',f'c{i}.mp4']
    fc+=f"[{i+1}:v]scale=in_color_matrix=bt601:in_range=tv,format=gbrp,lutrgb=r=val*.9:g=val*.9:b=val*.9,scale=out_color_matrix=bt2020:out_range=tv,format=yuv420p10le[k{i}];[{last}][k{i}]overlay=0:0:eof_action=pass:format=yuv420p10:enable='between(t,{(n-.3)/30:.4f},{(n+m-.7)/30:.4f})'[o{i}];"; last=f'o{i}'
subprocess.run(['ffmpeg','-v','error','-y','-i','graded.mov',*inp,'-filter_complex',fc.rstrip(';'),'-map',f'[{last}]','-an','-c:v','libx264','-preset','veryfast','-crf','10','-pix_fmt','yuv420p10le','-colorspace','bt2020nc','-color_primaries','bt2020','-color_trc','arib-std-b67','-color_range','tv','base.mov'],check=True)
print('clips ok')
