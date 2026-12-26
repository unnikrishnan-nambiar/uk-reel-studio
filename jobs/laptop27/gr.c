#include <stdint.h>
static inline float c1(float x){return x<0?0:x>1?1:x;}
static inline float cu(float x,float k){return x+(x*x*(3-2*x)-x)*k;}
void grade(const uint16_t*restrict f,const float*restrict P,const float*restrict S,const float*restrict V,uint16_t*restrict o,int n){
 for(int i=0;i<n;i++){float r=f[3*i]/65535.f,g=f[3*i+1]/65535.f,b=f[3*i+2]/65535.f,p=P[i],s=S[i];
  float l=.2126f*r+.7152f*g+.0722f*b;
  float e=c1((l-.30f)/.22f)*c1((.995f-p)/.12f)*(1-c1(s*1.5f));p*=1-e;
  float d=c1((.42f-l)/.2f)*(1-c1(s*1.6f))*p;
  r=r*(1-d)+(l+(r-l)*.62f)*.97f*d;g=g*(1-d)+(l+(g-l)*.62f)*d;b=b*(1-d)+(l+(b-l)*.62f)*1.04f*d;
  float m=.2126f*r+.7152f*g+.0722f*b;
  float R=cu(c1((m+(r-m)*.92f)*1.13f),.4f),G=cu(c1((m+(g-m)*.92f)*1.13f),.4f),B=cu(c1((m+(b-m)*.92f)*1.05f*1.13f),.4f);
  float v=V[i];
  o[3*i]=c1((cu(r*.97f,.12f)*(1-p)+R*p)*v)*65535.f+.5f;o[3*i+1]=c1((cu(g*.97f,.12f)*(1-p)+G*p)*v)*65535.f+.5f;o[3*i+2]=c1((cu(b*.97f,.12f)*(1-p)+B*p)*v)*65535.f+.5f;}
}
