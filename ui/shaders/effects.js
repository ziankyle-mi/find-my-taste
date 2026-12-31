// Each preset supplies a fragment body, an accent, and two effect-specific controls.
const effects = [
  ['Particle Flux','#ffb162','Scatter','Density',`
  vec2 q=p*2.65;
  float r=length(q), a=atan(q.y,q.x);
  float pulse=sin(3.*a+2.*t)+.5*sin(7.*a-t);
  float edge=1.+.038*pulse+.14*k*sin(5.*a+t);
  float count=min(36.+90.*d,res.y/7.5);
  vec2 cell=floor(q*count);
  float seed=hash(cell);
  float burst=k*(.28+.2*sin(t*1.7+a*4.));
  float z=(r-edge)+burst*(seed-.34);
  float ring=exp(-abs(r-.74*edge-.055*sin(4.*a+t))*19.);
  float flare=exp(-abs(r-1.09*edge)*22.)*smoothstep(.65,.92,seed);
  float shell=exp(-abs(z)*11.);
  float wave=.5+.5*sin(30.*r+5.*sin(a*3.-t)+3.*t);
  float light=.08+.23*wave+.78*shell+.31*ring+.55*flare+.12*cos(a*2.+t);
  float mask=smoothstep(seed-.08,seed+.08,.09+shell+flare+(.34+.26*wave)*(1.-smoothstep(-.04,.03,z)));
  vec2 offset=fract(q*count)-.5;
  float size=.23+.17*hash(cell+9.);
  float aa=min(.19,1.45*count/res.y);
  float dotMask=1.-smoothstep(size-aa,size+aa,max(abs(offset.x),abs(offset.y)));
  col=mix(ink,vec3(1.),shell*.9)*dotMask*mask*light*(1.-smoothstep(.0,.14,z));
  `],
  ['Dither','#d7debc','Contrast','Pixel size',`
  vec2 grid=floor(gl_FragCoord.xy/(2.+7.*d));
  vec2 q=(grid*(2.+7.*d)-.5*res)/res.y-(mouse-.5)*.35;
  float v=.73-q.y*.75;
  for(int i=0;i<5;i++){
    float f=float(i), x=q.x*4.+t*.12*(f+1.);
    float y=.17-.12*f+.05*sin(x+f*8.)+.04*sin(x*2.5+f)+.02*sin(5.*x);
    y+=.095*(fieldNoise(vec2(x*2.,f*7.))-.5)+.034*(fieldNoise(vec2(x*6.,f*5.))-.5);
    if(q.y<y)v=.57-.126*f+.05*(y-q.y);
  }
  if(length(q-vec2(.19,.24))<.105 && q.y>.18)v=1.;
  vec2 b=mod(grid,2.), c=mod(floor(grid*.5),2.);
  float threshold=(4.*(2.*abs(b.x-b.y)+b.y)+2.*abs(c.x-c.y)+c.y+.5)/16.;
  col=ink*step(threshold,(v-.5)*(.6+1.4*k)+.5);
  `],
  ['Liquid Glass','#85cbff','Refraction','Ridges',`
  vec2 q=p*2.74;
  float r=length(q), h=sqrt(max(0.,1.-r*r));
  float mask=1.-smoothstep(1.-fwidth(r),1.+fwidth(r),r);
  vec3 n=vec3(q,h);
  float grooves=sin((q.x+.24*q.y)*(12.+36.*d)+t*.38);
  vec2 uv=q*(1.-k*h*1.35)+vec2(.065*grooves,.04)*k*h;
  vec3 samplePos=uv.x+.44*uv.y+.32*sin(uv.y*3.-t*.38)+vec3(-1.,0.,1.)*.055*k*(1.-h)*mask;
  vec3 bars=.5+.5*cos(samplePos*5.4+t*.46);
  vec3 through=mix(.07+.26*bars,.08+.82*bars,mask);
  float rim=pow(1.-h,3.)*mask;
  float softbox=pow(max(0.,dot(n,normalize(vec3(-.55,.68,.52)))),42.)*mask;
  float glint=exp(-abs(r-.986)*145.)*(.52+.48*cos(atan(q.y,q.x)*3.+.5));
  col=ink*through*(.78+.22*h)+vec3(.76,.9,1.)*(rim*.47+glint+.7*softbox);
  `],
  ['ASCII Field','#a9ffca','Warp','Type size',`
  vec2 size=vec2(6.,9.)*(1.+2.*d);
  vec2 q=(floor(gl_FragCoord.xy/size)*size-.5*res)/res.y-(mouse-.5)*.35;
  float v=sin(9.*q.x+t+4.*k*sin(8.*q.y+t))+cos(12.*q.y-t)+sin(length(q)*23.-t);
  vec2 s=floor(fract(gl_FragCoord.xy/size)*vec2(6.,9.));
  float bits=v< -1.5?0.:v<-.8?4.:v<-.3?448.:v<.2?14724.:v<.8?21845.:v<1.5?31727.:32767.;
  float bit=floor(s.x*.6)+3.*floor(s.y*.7);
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
  float w=max(.001,fwidth(v));
  float line=1.-smoothstep(.16,1.15,abs(fract(v)-.5)/w);
  float indexLine=1.-smoothstep(.42,1.48,abs(fract((v+2.)/5.)-.5)*5./w);
  col=ink*max(line*.56*(1.-smoothstep(.24,.65,w)),indexLine)*(.76+.22*cos(h*3.));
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
  vec2 uv=gl_FragCoord.xy/(.8+1.65*d);
  float frame=floor(t*18.);
  float grain=hash(floor(uv)+frame*17.)+hash(floor(uv*.72)-frame*4.)-1.;
  float x=p.x+.26+.065*sin(t*.23)+.14*p.y;
  float light=exp(-abs(x)*4.2)*(.68+.22*sin(p.y*5.+t*.3));
  float leak=.42*exp(-abs(x-.44)*12.)*smoothstep(-.22,.4,p.y);
  float exposure=(.08+light+leak)*exp(-dot(p,p)*1.6);
  col=ink*exposure+vec3(grain*k*.28*sqrt(exposure));
  col+=ink*step(.9996,hash(floor(uv*.5)+frame))*.3;
  `],
  ['Interference','#ff4733','Separation','Frequency',`
  vec2 delta=vec2(cos(t*.65),sin(t*.65))*(.05+.24*k);
  float f=130.+d*290.;
  float a=length(p+delta)*f,b=length(p-delta)*f;
  float w=max(.07,f/res.y*.7);
  float grid=smoothstep(-w,w,sin(a))*smoothstep(-w,w,sin(b));
  col=ink*grid*(.42+.58*exp(-dot(p,p)*3.));
  `],
  ['Halftone','#ffacb7','Ink','Dot size',`
  vec2 uv=mat2(.866,.5,-.5,.866)*p*res.y/(5.+16.*d);
  vec2 center=mat2(.866,-.5,.5,.866)*(floor(uv)+.5)*(5.+16.*d)/res.y;
  float a=atan(center.y,center.x);
  float field=length(center)*13.-t*.72+1.1*sin(3.*a+t*.23);
  float density=.5+.5*cos(field+.8*sin(center.y*8.));
  float r=(.07+.45*density)*(.52+.85*k);
  float dist=length(fract(uv)-.5);
  float aa=.65/(5.+16.*d);
  col=ink*(1.-smoothstep(r-aa,r+aa,dist));
  `],
  ['Magnetic Field','#79d1ff','Orbit','Field lines',`
  vec2 pole=vec2(cos(t*.4),sin(t*.4))*(.1+.3*k);
  vec2 a=p-pole,b=p+pole;
  float f=(atan(a.y,a.x)-atan(b.y,b.x))*floor(12.+45.*d);
  float span=fwidth(f);
  float beam=pow(max(0.,.5+.5*cos(f)),6.);
  col=ink*mix(beam,.19,smoothstep(.6,3.14,span))*(.64+.36*cos(length(a)*22.-t*2.));
  col+=ink*.006/max(.004,min(length(a),length(b)));
  `],
  ['Silk','#b6a3ff','Twist','Folds',`
  vec2 uv=mat2(.91,-.415,.415,.91)*p;
  float x=uv.x,y=uv.y;
  float u=y+.14*sin(3.6*x+t*.34)+k*.19*sin(5.*x+3.*y-t*.26);
  float phase=u*(14.+25.*d)+1.2*sin(4.*y+t*.2)+.65*sin(9.*x+u*5.);
  float slope=sin(phase)+.34*sin(2.*phase+.6);
  float shine=exp(-4.8*slope*slope);
  float silk=.5+.5*cos(phase);
  float pool=.45+.55*smoothstep(-.55,.55,sin(4.2*x-2.*y+t*.29));
  float thread=.97+.03*sin(uv.y*res.y*2.+phase);
  col=(ink*(.035+.58*silk*silk)+mix(ink,vec3(1.),.46)*shine*silk*.64)*pool*thread;
  `],
  ['Ripple Tank','#51dfce','Amplitude','Wavelength',`
  vec2 slope=vec2(0.);
  for(int i=0;i<3;i++){
    float a=float(i)*2.094+t*.12;
    vec2 q=p-.31*vec2(cos(a),sin(a));
    float r=max(length(q),.001);
    slope+=q/r*cos(r*(84.-60.*d)-t*2.7)*exp(-r*2.4);
  }
  vec3 normal=normalize(vec3(slope*(.16+.83*k),1.));
  vec3 view=reflect(vec3(0.,0.,-1.),normal);
  float reflection=.5+.5*tanh(3.*(view.y+.27*view.x-.13));
  float highlight=pow(max(dot(view,normalize(vec3(-.42,.61,.67))),0.),22.);
  col=ink*(.055+.54*reflection+.12*abs(view.x))+mix(ink,vec3(1.),.65)*highlight;
  `],
  ['Mesh Gradient','#ff8e6e','Drift','Softness',`
  vec2 uv=p;
  float phase=t*(.09+k*.3);
  uv+=.18*vec2(sin(uv.y*4.+phase),cos(uv.x*3.-phase));
  float seam=uv.y-.38*uv.x+.16*sin(4.*uv.x+phase);
  float width=.035+.31*d;
  float fold=smoothstep(-width,width,seam);
  float pool=exp(-dot(uv-vec2(.32,.12),uv-vec2(.32,.12))*3.6);
  vec3 shade=mix(ink*.09,ink*.98,pool);
  vec3 dusk=mix(vec3(.055,.049,.13),ink*.51,.5+.5*sin(uv.x*4.-phase));
  col=mix(shade,dusk,fold)+mix(ink,vec3(1.),.32)*.38*exp(-abs(seam)/(width*.7))*(.55+.45*cos(uv.x*4.));
  col+=(hash(gl_FragCoord.xy)-.5)*.022;
  `],
  ['Aurora','#64f5b8','Flow','Bands',`
  vec2 uv=p+vec2(0.,.16);
  col=ink*.025*exp(-abs(uv.y)*4.);
  for(int i=0;i<4;i++){
    float f=float(i), x=uv.x+f*.42+uv.y*.17;
    float w=.11*sin(4.*x+t*.26+f)+.048*sin(8.*x-t*.39+f);
    float y=uv.y-w*(.45+k)-f*.054;
    float fold=.5+.5*sin(x*(18.+27.*d)+4.*sin(x*5.+f+t*.42)+t*.65);
    float veil=smoothstep(-.025,.04,y)*exp(-max(0.,y)*(5.+f));
    float ray=.52+.35*fold+.13*sin(140.*x+f+fold*4.);
    vec3 hue=mix(ink,vec3(.36,.39,.88),smoothstep(.0,.31,y)*.8);
    col+=hue*ray*(veil*.46+.13*exp(-abs(y)*53.))/(1.+f*.26);
  }
  vec2 star=gl_FragCoord.xy/34.;
  float id=hash(floor(star));
  col+=vec3(.58,.71,.83)*step(.76,id)*exp(-length(fract(star)-vec2(id,hash(floor(star)+6.)))*57.)*smoothstep(.08,.5,uv.y);
  `],
  ['Caustics','#7be0ff','Warp','Scale',`
  vec2 uv=p*(3.+5.*d);
  uv+=k*.52*vec2(sin(uv.y*2.+t*.47),cos(uv.x*1.7-t*.38));
  vec2 cell=floor(uv), local=fract(uv);
  float first=9.,second=9.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    vec2 offset=vec2(float(x),float(y));
    float seed=hash(cell+offset)*6.283;
    vec2 pos=offset+.5+.38*sin(vec2(seed,seed*3.)+t*.41);
    float dist=dot(pos-local,pos-local);
    second=min(second,max(first,dist));first=min(first,dist);
  }
  float edge=sqrt(second)-sqrt(first);
  float light=.42+.58*fieldNoise(uv*.56+t*.09);
  col=ink*(.07+.18*light+.42*exp(-edge*10.)*light)+mix(ink,vec3(1.),.6)*exp(-edge*38.)*.7*light;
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
  vec2 uv=gl_FragCoord.xy/(.7+2.*d);
  float pulp=fieldNoise(uv*.14)*.45+fieldNoise(uv*.035)*.55;
  float tooth=hash(floor(uv))-.5;
  float grain=fieldNoise(uv*vec2(.14,1.3))-.5;
  float fiber=smoothstep(.78,.96,fieldNoise(mat2(.94,.34,-.34,.94)*uv*vec2(.05,.88)));
  float a=.055+.052*pulp+k*(.12*tooth+.11*grain+.17*fiber+.065*(pulp-.5));
  col=mix(bg,ink,clamp(a,0.,1.));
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
  vec2 uv=(gl_FragCoord.xy-.5*res)/res.y;
  float angle=uv.x*.78+uv.y*.62+.09*uv.y*uv.y;
  float reach=.5*res.x/res.y+.8;
  float x=angle-reach*sin(t*.43)+(mouse.x-.5)*.38;
  float width=.055+.29*d;
  float broad=exp(-x*x/(width*width));
  float seam=exp(-abs(x-width*.9)*95.);
  float echo=exp(-abs(x+width*1.6)*23.);
  float lum=(.12*broad+.23*seam+.065*echo)*(.18+1.5*k);
  col=mix(bg,ink,lum);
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
float fieldNoise(vec2 p){
  vec2 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
}
void main(){
  vec2 p=(gl_FragCoord.xy-.5*res)/res.y-(mouse-.5)*.35;
  float t=time,k=strength,d=detail;
  vec3 col=vec3(0.);
  ${direct?'':'vec3 pigment=ink;\n  vec3 dye=max(ink.r,max(ink.g,ink.b))<.001?vec3(1.):ink/max(ink.r,max(ink.g,ink.b));'}
  ${direct?body:body.replace(/\bink\b/g,'dye')}
  ${direct?'color=vec4(col,1.);':'float m=clamp(max(col.r,max(col.g,col.b)),0.,1.);\n  vec3 painted=mix(bg,pigment,m);\n  vec3 lit=bg*(1.-m)+max(col,vec3(0.))*max(pigment.r,max(pigment.g,pigment.b));\n  color=vec4(mix(lit,painted,smoothstep(.25,.7,dot(bg,vec3(.2126,.7152,.0722)))),1.);'}
}`
}
