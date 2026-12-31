// Each preset supplies a fragment body, an accent, and two effect-specific controls.
const effects = [
  ['Particle Flux','#ffb162','Scatter','Density',`
  vec2 q=p*2.65;
  float r=length(q), a=atan(q.y,q.x);
  float pulse=sin(3.*a+2.*t)+.5*sin(7.*a-t);
  float edge=1.+.038*pulse+.14*k*sin(5.*a+t);
  float count=48.+110.*d;
  vec2 cell=floor(q*count);
  float seed=hash(cell);
  float burst=k*(.28+.2*sin(t*1.7+a*4.));
  float z=(r-edge)+burst*(seed-.34);
  float shell=exp(-abs(z)*11.);
  float wave=.5+.5*sin(30.*r+5.*sin(a*3.-t)+3.*t);
  float light=.15+.34*wave+.65*shell+.16*cos(a*2.+t);
  float mask=step(seed,.15+shell+(.42+.28*wave)*step(z,0.));
  vec2 offset=fract(q*count)-.5;
  float size=.23+.17*hash(cell+9.);
  float dotMask=1.-smoothstep(size,size+.07,max(abs(offset.x),abs(offset.y)));
  col=mix(ink,vec3(1.),shell*.9)*dotMask*mask*light*(1.-smoothstep(.0,.14,z));
  `],
  ['Dither','#d7debc','Contrast','Pixel size',`
  vec2 grid=floor(gl_FragCoord.xy/(2.+7.*d));
  vec2 q=(grid*(2.+7.*d)-.5*res)/res.y-(mouse-.5)*.35;
  float v=.77-q.y*.6;
  for(int i=0;i<5;i++){
    float f=float(i), x=q.x*4.+t*.12*(f+1.);
    float y=.17-.12*f+.05*sin(x+f*8.)+.04*sin(x*2.5+f)+.02*sin(5.*x);
    if(q.y<y)v=.58-.125*f;
  }
  if(length(q-vec2(.19,.24))<.11)v=1.;
  vec2 b=mod(grid,2.), c=mod(floor(grid*.5),2.);
  float threshold=(4.*(2.*abs(b.x-b.y)+b.y)+2.*abs(c.x-c.y)+c.y+.5)/16.;
  col=ink*step(threshold,(v-.5)*(.6+1.4*k)+.5);
  `],
  ['Liquid Glass','#85cbff','Refraction','Ridges',`
  vec2 q=p*2.7;
  float r=length(q), h=sqrt(max(0.,1.-r*r));
  float ripple=.045*sin(q.y*(10.+36.*d)+t*2.+sin(5.*q.x));
  vec2 uv=q*(1.-h*k)+h*ripple*3.;
  float stripe=sin(uv.x*8.+uv.y*3.+t+sin(uv.y*4.+t));
  col=mix(vec3(.026,.055,.085),ink,smoothstep(-.3,.6,stripe)*.75);
  col+=pow(1.-h,4.)*step(r,1.)*.8+pow(max(0.,dot(vec3(q,h),normalize(vec3(-.6,.7,.4)))),30.)*step(r,1.);
  `],
  ['ASCII Field','#a9ffca','Warp','Type size',`
  vec2 size=vec2(6.,9.)*(1.+2.*d);
  vec2 q=(floor(gl_FragCoord.xy/size)*size-.5*res)/res.y-(mouse-.5)*.35;
  float v=sin(9.*q.x+t+4.*k*sin(8.*q.y+t))+cos(12.*q.y-t)+sin(length(q)*23.-t);
  vec2 s=floor(fract(gl_FragCoord.xy/size)*vec2(6.,9.));
  float bits=v< -1.5?0.:v<-.8?4.:v<-.3?448.:v<.2?14724.:v<.8?21845.:v<1.5?31727.:32767.;
  float bit=floor(s.x*.66)+3.*floor(s.y*.66);
  col=ink*mod(floor(bits/exp2(bit)),2.)*step(s.x,4.)*step(s.y,6.)*(.65+.12*v);
  `],
  ['Contour','#f4f0dd','Relief','Lines',`
  vec2 q=p*4.;
  float h=0.;
  for(int i=0;i<4;i++){
    q=mat2(1.21,.95,-.95,1.21)*q+sin(q.yx+t*.4)*k;
    h+=sin(q.x+t*.3)*cos(q.y-t*.2)/(1.+float(i)*2.);
  }
  float v=h*(4.+12.*d);
  col=ink*(1.-smoothstep(.015,.03+fwidth(v),abs(fract(v)-.5)))*(.7+.25*cos(h*3.));
  `],
  ['Phosphor','#7cff9d','Curvature','Scanlines',`
  vec2 q=p*2.; q*=1.+k*.35*dot(q,q);
  float beam=abs(q.y-.29*sin(q.x*7.+t*3.)*cos(q.x*2.-t)-.06*sin(q.x*33.+t*4.));
  float grid=step(.972,max(fract(q.x*6.),fract(q.y*6.)));
  col=ink*(.07+.2*grid+exp(-beam*17.)+.8*exp(-beam*130.)+.08*hash(floor(q*300.)+floor(t*18.)));
  col*=.66+.34*cos(q.y*(210.+270.*d));
  col*=1.-smoothstep(.75,1.6,length(q*vec2(.55,1.)));
  `],
  ['Film Grain','#ffc797','Grain','Stock size',`
  vec2 q=p+vec2(.32,.12);
  float exposure=exp(-2.5*length(q))+.28*exp(-12.*abs(p.x-.43+.07*sin(t)));
  float dust=hash(floor(gl_FragCoord.xy/(1.+3.*d))+floor(t*24.));
  col=ink*exposure+vec3((dust-.45)*k*.47)+ink*.25*step(.998,dust);
  `],
  ['Interference','#ff4733','Separation','Frequency',`
  vec2 delta=vec2(cos(t*.65),sin(t*.65))*(.05+.24*k);
  float f=130.+d*290.;
  col=ink*smoothstep(-.15,.15,sin(length(p+delta)*f))*smoothstep(-.15,.15,sin(length(p-delta)*f));
  `],
  ['Halftone','#ffacb7','Ink','Dot size',`
  vec2 uv=mat2(.8,.6,-.6,.8)*p*res.y/(5.+17.*d);
  float v=.5+.24*sin(p.x*9.+t+sin(p.y*12.))+.24*cos(p.y*9.-t);
  col=ink*(1.-smoothstep(.0,.045,length(fract(uv)-.5)-v*(.28+.64*k)));
  `],
  ['Magnetic Field','#79d1ff','Orbit','Field lines',`
  vec2 pole=vec2(cos(t*.4),sin(t*.4))*(.1+.3*k);
  vec2 a=p-pole,b=p+pole;
  float f=(atan(a.y,a.x)-atan(b.y,b.x))*floor(12.+45.*d);
  col=ink*pow(.5+.5*cos(f),8.)*(.55+.45*cos(length(a)*28.-t*4.));
  col+=ink*.006/max(.004,min(length(a),length(b)));
  `],
  ['Silk','#b6a3ff','Twist','Folds',`
  vec2 q=p*3.;
  for(int i=1;i<=5;i++){
    float f=float(i);
    q+=k*.85*sin(q.yx*f+t*.45+f)/f;
  }
  float v=q.y*(6.+16.*d)+t;
  col=ink*(.06+.7*pow(.5+.5*cos(v),3.))+.32*pow(.5+.5*cos(v+.45),16.);
  `],
  ['Ripple Tank','#51dfce','Amplitude','Wavelength',`
  float h=0.;
  for(int i=0;i<3;i++){
    float f=float(i)*2.094+t*.17;
    float r=length(p-.28*vec2(cos(f),sin(f)));
    h+=sin(r*(90.-72.*d)-t*3.)/(1.+4.*r);
  }
  col=ink*(.07+pow(.5+.5*sin(h*(.5+2.*k)),5.))+.18*h;
  `]
]

function fragment([name,hex,,,body]){
  const rgb=hex.slice(1).match(/../g).map(x=>(parseInt(x,16)/255).toFixed(5))
  return `#version 300 es
// ${name} · Aftertaste. res in pixels, time in seconds, mouse and controls in [0,1].
precision highp float;
uniform vec2 res, mouse;
uniform float time, strength, detail;
out vec4 color;
float hash(vec2 q){
  vec3 a=fract(q.xyx*.1031);
  a+=dot(a,a.yzx+33.33);
  return fract((a.x+a.y)*a.z);
}
void main(){
  vec2 p=(gl_FragCoord.xy-.5*res)/res.y-(mouse-.5)*.35;
  float t=time,k=strength,d=detail;
  vec3 ink=vec3(${rgb}),col=vec3(0.);
  ${body}
  color=vec4(col,1.);
}`
}
