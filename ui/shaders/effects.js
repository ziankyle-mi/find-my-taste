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
  `],
  ['Mesh Gradient','#ff8e6e','Drift','Softness',`
  float sp=.4+1.1*k, s=.32+.42*d;
  vec2 c0=vec2(.44*sin(t*.31*sp),.26*cos(t*.27*sp));
  vec2 c1=vec2(-.42*cos(t*.23*sp),.29*sin(t*.37*sp));
  vec2 c2=vec2(.38*sin(t*.19*sp+2.1),-.28*cos(t*.29*sp+1.2));
  vec2 c3=(mouse-.5)*.9;
  float w0=exp(-dot(p-c0,p-c0)/(s*s));
  float w1=exp(-dot(p-c1,p-c1)/(s*s*1.25));
  float w2=exp(-dot(p-c2,p-c2)/(s*s*1.1));
  float w3=exp(-dot(p-c3,p-c3)/(s*s*.85));
  float total=.42+w0+w1+w2+w3;
  vec3 tint2=vec3(ink.b,ink.r,ink.g)*.8+vec3(.04,.08,.18);
  vec3 tint3=vec3(ink.g,ink.b,ink.r)*.6+vec3(.08,.04,.16);
  vec3 base=vec3(.03,.035,.06);
  col=(base*.42+ink*w0+tint2*w1+tint3*w2+mix(ink,vec3(1.),.28)*w3)/total;
  col*=1.-smoothstep(.45,1.45,length(p*vec2(.65,1.)));
  col+=(hash(gl_FragCoord.xy+fract(t)*100.)-.5)*.018;
  `],
  ['Aurora','#64f5b8','Flow','Bands',`
  float bands=2.+4.*d;
  vec2 q=p*vec2(1.25,1.0);
  float wave=sin(q.x*2.6+t*.42+k*1.6*sin(q.y*1.6-t*.22));
  float curtain=sin(q.y*bands*1.45+wave*(1.1+k*1.5)-t*.18);
  float glow=pow(max(0.,curtain*.5+.5),2.4)*exp(-abs(q.y)*1.25);
  float ray=.65+.35*sin(q.x*18.+sin(t*.3+q.y*3.)*2.5);
  vec3 far=vec3(ink.g*.45,ink.b,ink.r*.75+.22);
  col=mix(far,ink,smoothstep(-.45,.55,q.x))*glow*ray*.95;
  col+=ink*exp(-abs(q.y-.14-wave*.1)*9.)*.28;
  `],
  ['Caustics','#7be0ff','Warp','Scale',`
  vec2 q=p*(3.+6.*d);
  float c=0.;
  for(int i=0;i<3;i++){
    float fi=float(i);
    vec2 g=q*(1.+fi*.35)+vec2(t*.18*(fi+1.),-t*.13*(fi+1.));
    vec2 v=sin(g+k*1.8*cos(g.yx*1.3+t*.45+fi));
    c+=1./max(.18,abs(v.x+v.y)*1.3+.2);
  }
  float l=pow(clamp(c*.14,0.,1.),3.2);
  col=mix(ink*.18,mix(ink,vec3(1.),.55),l)*l*1.45;
  `],
  ['Dot Grid','#f2efe6','Pull','Spacing',`
  float stepPx=12.+26.*d;
  vec2 wp=gl_FragCoord.xy;
  vec2 rel=(wp-.5*res)/res.y-(mouse-.5)*.35;
  float dist=length(rel);
  wp-=rel*res.y*k*.18*exp(-dist*dist*6.);
  vec2 cell=(floor(wp/stepPx)+.5)*stepPx;
  vec2 local=(wp-cell)/stepPx;
  float cd=length((cell-.5*res)/res.y-(mouse-.5)*.35);
  float r=.13+.22*exp(-cd*cd*5.5)+.05*sin(cd*16.-t*2.4);
  float dotMask=1.-smoothstep(r-.045,r+.045,length(local));
  col=ink*dotMask*(.28+.72*exp(-cd*cd*1.9));
  `],
  ['Paper Grain','#c9c3b4','Grain','Scale',`
  vec2 uv=floor(gl_FragCoord.xy/(1.+2.*d));
  float fine=hash(uv+floor(t*12.)*13.7)-.5;
  float fiber=hash(vec2(uv.x*.18,uv.y*1.4))-0.5;
  float warm=sin(p.x*1.6+t*.08)*.015;
  float amt=(.03+.13*k);
  col=clamp(bg+(fine*.8+fiber*.28)*amt+warm*k,0.,1.);
  `,1],
  ['Blueprint Grid','#c8d0d8','Glow','Grid size',`
  float cell=24.+56.*d;
  vec2 g=abs(fract(gl_FragCoord.xy/cell-.5)-.5)*cell;
  float minor=1.-smoothstep(.45,1.25,min(g.x,g.y));
  vec2 mg=abs(fract(gl_FragCoord.xy/(cell*4.)-.5)-.5)*(cell*4.);
  float major=1.-smoothstep(.55,1.4,min(mg.x,mg.y));
  vec2 mrel=(gl_FragCoord.xy-.5*res)/res.y-(mouse-.5)*vec2(res.x/res.y,1.);
  float spot=exp(-dot(mrel,mrel)*(3.5-2.*k));
  float pulse=.85+.15*sin(length(mrel)*8.-t*1.2);
  float alpha=clamp((minor*.1+major*.22)+spot*(minor*.32+major*.4)*pulse*k,0.,1.);
  col=mix(bg,ink,alpha);
  `,1],
  ['Soft Glow','#7aa2ff','Spread','Drift',`
  float rad=.45+.65*k;
  vec2 c0=vec2(.22*sin(t*(.12+.35*d)),.16*cos(t*(.1+.3*d)));
  vec2 m=(mouse-.5)*vec2(res.x/res.y,1.)*.55;
  float g1=exp(-dot(p-c0,p-c0)/(rad*rad));
  float g2=exp(-dot(p-m,p-m)/(rad*rad*.85));
  float grain=(hash(gl_FragCoord.xy+fract(t)*50.)-.5)*.018;
  float a=clamp((g1*.42+g2*.32)*(.45+.7*k),0.,1.);
  col=clamp(mix(bg,ink,a)+grain,0.,1.);
  `,1],
  ['Glass Sheen','#d8e2ec','Intensity','Width',`
  float ang=p.x*.78+p.y*.62;
  float sweep=fract(t*.12)-.5;
  float band=exp(-pow((ang-sweep*2.4)/(.14+.38*d),2.));
  float band2=exp(-pow((ang-sweep*2.4-.28)/(.04+.08*d),2.))*.45;
  float edge=smoothstep(.0,.35,1.-abs(p.y*1.2));
  float a=clamp((band*.32+band2*.22)*(.3+1.1*k)*edge,0.,1.);
  col=mix(bg,ink,a);
  `,1],
  ['Topo Lines','#b9b2a2','Relief','Density',`
  vec2 q=p*(2.1+2.6*d);
  float h=sin(q.x+sin(q.y*1.2+t*.14)*(.6+k))+cos(q.y*1.1+sin(q.x*.9-t*.11)*(.6+k));
  h+=.45*sin(q.x*2.2-q.y*1.7+t*.09);
  float v=h*(3.2+5.5*d);
  float w=max(fwidth(v),.02);
  float line=1.-smoothstep(.01,.045+w*.8,abs(fract(v)-.5));
  float major=1.-smoothstep(.01,.05+w*.8,abs(fract(v*.25)-.5));
  float a=clamp(line*.24+major*.42,0.,1.)*(.45+.55*k);
  col=mix(bg,ink,a);
  `,1]
]

function hexToRgb(hex){
  return hex.replace('#','').match(/../g).map(x=>(parseInt(x,16)/255).toFixed(5))
}

function fragment([name,,,,body,direct]){
  return `#version 300 es
// ${name} · Aftertaste. res in pixels, time in seconds, mouse and controls in [0,1].
precision highp float;
uniform vec2 res, mouse;
uniform float time, strength, detail;
uniform vec3 ink, bg;
out vec4 color;
float hash(vec2 q){
  vec3 a=fract(q.xyx*.1031);
  a+=dot(a,a.yzx+33.33);
  return fract((a.x+a.y)*a.z);
}
void main(){
  vec2 p=(gl_FragCoord.xy-.5*res)/res.y-(mouse-.5)*.35;
  float t=time,k=strength,d=detail;
  vec3 col=vec3(0.);
  ${body}
  ${direct?'color=vec4(col,1.);':'float m=clamp(max(abs(col.r),max(abs(col.g),abs(col.b))),0.,1.);\n  color=vec4(bg*(1.-m)+col,1.);'}
}`
}
