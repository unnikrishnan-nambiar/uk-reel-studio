import numpy as np, cv2, os
_V={}
def vignette(h,w,fx=0.54,fy=0.42,strength=0.30):
    k=(h,w,fx,fy,strength)
    if k not in _V:
        y,x=np.mgrid[0:h,0:w].astype(np.float32); dx=(x/w-fx)/0.75; dy=(y/h-fy)/0.95
        r=np.sqrt(dx*dx+dy*dy); v=1-strength*np.clip((r-0.35)/0.75,0,1)**1.6
        _V[k]=v[:,:,None].astype(np.float32)
    return _V[k]
def grade(img, amt=1.0, vig=True, warm=None):
    warm=float(os.environ.get('REEL_WARM','0')) if warm is None else warm
    x=img.astype(np.float32)/255.0  # BGR
    b,g,r=x[:,:,0],x[:,:,1],x[:,:,2]
    lum=0.114*b+0.587*g+0.299*r
    # contrast S-curve blended
    s=lambda v: v*v*(3-2*v)
    x=x+(s(np.clip(x,0,1))-x)*0.38*amt
    x=(x-0.025*amt)/(1-0.025*amt)
    lum=(0.114*x[:,:,0]+0.587*x[:,:,1]+0.299*x[:,:,2])[:,:,None]
    sh=np.clip(1-lum*1.6,0,1)**2; hi=np.clip((lum-0.45)/0.55,0,1)**1.5
    tone=np.concatenate([0.045*sh-0.035*hi, 0.012*sh+0.006*hi, -0.025*sh+0.045*hi],axis=2)*amt  # B,G,R
    x=x+tone
    if warm:  # gentle warm shift: more red/yellow, less blue (B,G,R)
        x=x+np.array([-0.035,0.006,0.03],np.float32)*warm
    # saturation / vibrance
    l2=(0.114*x[:,:,0]+0.587*x[:,:,1]+0.299*x[:,:,2])[:,:,None]
    sat=np.abs(x-l2).max(axis=2,keepdims=True)
    x=l2+(x-l2)*(1+0.18*amt*(1-np.clip(sat*2.5,0,1)))
    cool=float(os.environ.get('REEL_COOL','0'))
    if cool:  # cool cinematic: teal shadows/mids, keep skin warm, slight desat, deeper blacks
        l3=(0.114*x[:,:,0]+0.587*x[:,:,1]+0.299*x[:,:,2])[:,:,None]
        skin=np.clip((x[:,:,2:3]-x[:,:,0:1])*4-0.2,0,1)  # red>blue areas = skin
        sh=np.clip(1-l3*1.4,0,1)
        teal=np.concatenate([0.08*sh+0.05, 0.035*sh+0.015, -0.05*sh-0.045],axis=2)*cool*(1-0.85*skin)
        x=x+teal
        x=l3+(x-l3)*(1-0.14*cool)
        x=np.clip((x-0.03*cool)/(1-0.03*cool),0,1)**(1+0.08*cool)
    look=os.environ.get('REEL_LOOK','')
    if look:
        l4=(0.114*x[:,:,0]+0.587*x[:,:,1]+0.299*x[:,:,2])[:,:,None]
        skin=np.clip((x[:,:,2:3]-x[:,:,0:1])*4-0.2,0,1)
        if look=='moody':   # darker, neutral, desaturated, deep blacks
            x=l4+(x-l4)*0.68; x=np.clip((x-0.07)/0.93,0,1)**1.3; x=x+np.array([0.008,0.0,-0.004],np.float32)
        elif look=='film':  # teal-orange film: teal shadows, warm skin, rolled highlights
            sh=np.clip(1-l4*1.6,0,1); x=x+np.concatenate([0.05*sh,0.02*sh,-0.03*sh],axis=2)*(1-skin)+np.array([-0.015,0.004,0.02],np.float32)*skin
            x=np.clip((x-0.035)/0.965,0,1); x=x-0.08*np.clip(x-0.75,0,1)
        elif look=='softcool': # gentle cool, airy
            x=x+np.array([0.025,0.01,-0.015],np.float32)*(1-0.7*skin); x=l4+(x-l4)*0.9
        elif look=='lift':  # brighten an underexposed face: lift shadows/mids, keep highlights
            l5=np.clip(l4,1e-4,1); g=np.clip(l5,0,1)**0.72; x=np.clip(x*(g/l5),0,1); x=x-0.06*np.clip(x-0.85,0,1)
        elif look=='cool':  # cool clean: blue-teal tint, skin protected, a little more contrast
            x=x+np.array([0.035,0.012,-0.022],np.float32)*(1-0.55*skin); x=l4+(x-l4)*0.95; x=np.clip((x-0.025)/0.975,0,1)**1.05
        elif look=='warm':  # warm golden-hour, rich
            x=x+np.array([-0.035,0.008,0.035],np.float32); x=l4+(x-l4)*1.08; x=np.clip((x-0.02)/0.98,0,1)
    if vig and look!='lift': x=x*vignette(*img.shape[:2],strength=0.30+0.15*float(os.environ.get('REEL_COOL','0'))+(0.12 if look in ('moody','film') else 0))
    return np.clip(x*255+0.5,0,255).astype(np.uint8)
