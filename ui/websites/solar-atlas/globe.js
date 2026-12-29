// Orthographic ray caster. World coordinates use the equatorial radius as the unit.
// X points right, Y down, Z toward the viewer. The rings share the planet's equator.
const Globe = (() => {
  const pi = Math.PI
  const poses = [
    [0.26, .09, -.14], [.46, .05, .21], [.55, .22, -.37], [.31, .13, -.34],
    [.34, .085, -.14], [.42, .29, -.43], [.52, .16, 1.39], [.6, -.12, -.28]
  ]
  function project(out, surface, ring, id, pose, radius, width, height) {
    const [lon, tilt, roll] = pose
    const c=Math.cos(roll), s=Math.sin(roll), a=Math.cos(tilt), b=Math.sin(tilt)
    const h = (id===5 ? .90 : id===4 ? .935 : 1)
    const d = 1/(h*h)-1, k=1+d*b*b
    // Sun direction in the unrolled frame.
    const sx=-.79*c-.426*s, sy=.79*s-.426*c, sz=.441
    const sunY=sy*a-sz*b
    const north=sy*b+sz*a
    const {pixels, w, rows}=surface
    const wide = id===5
    const gain= [1.29,1.02,1.18,1.12,1.01,1.06,1.06,1.35][id]
    const margin=1/radius
    for(let row=0;row<height;row++){
      const v=(row+.5-height/2)/radius
      for(let col=0,index=row*width*4;col<width;col++,index+=4){
        const u=(col+.5-width/2)/radius
        const x=c*u+s*v, y=-s*u+c*v
        const sq=x*x+y*y
        const delta=k*(1-sq)-d*a*a*y*y
        const z=delta>0 ? (d*a*b*y+Math.sqrt(delta))/k : -5
        let r=0,g=0,bl=0,alpha=0
        if(z>-2){
          const lat=(a*y-b*z)/h, depth=b*y+a*z
          const tx=(lon+Math.atan2(x,depth)/(2*pi)+2)*w
          const ty=Math.min(rows-1.01,(.5+Math.asin(Math.min(1,Math.max(-1,lat)))/pi)*rows)
          const fx=tx-Math.floor(tx), fy=ty-(ty|0)
          const i0=((ty|0)*w+((tx|0)&(w-1)))*4
          const i1=((tx|0)&(w-1))===w-1?i0-(w-1)*4:i0+4
          const stride=w*4
          const diffuse=(x*sx+y*sy+z*sz+d*lat*h*sunY)/Math.sqrt(1+d*lat*lat)
          const edge=Math.max(0,1-Math.sqrt(delta/k))**3
          let light=.052+1.00*Math.sqrt(Math.max(0,diffuse+.008))
          if(wide && lat*sunY<0){
            const t=-lat*h/sunY
            const distance=Math.hypot(x+sx*t,depth+north*t)
            if(distance>1.11 && distance<2.27){
              const p=4*Math.floor((distance-1.11)/1.16*ring.length/4)
              light*=1-.87*ring[p+3]/255
            }
          }
          light*=gain
          const rim=edge*(.025+.58*Math.max(0,diffuse))
          for(let ch=0;ch<3;ch++){
            const l=i0+ch, n=i1+ch
            const color=(pixels[l]*(1-fx)+pixels[n]*fx)*(1-fy)+(pixels[l+stride]*(1-fx)+pixels[n+stride]*fx)*fy
            let value=color*light+rim*(id===2||id>5?[52,139,248][ch]:[86,76,65][ch])
            if(ch===0) r=value
            else if(ch===1) g=value
            else bl=value
          }
          alpha=Math.min(1,delta/(2*margin))
        }
        // Intersect the ring plane. Discard the portion hidden behind the globe.
        if(wide && Math.abs(y)<2.27*Math.abs(b) && y*a/b>z){
          const rz=y/b, distance=Math.sqrt(x*x+rz*rz)
          if(distance>1.11 && distance<2.27){
            const p=4*Math.floor((distance-1.11)/1.16*ring.length/4)
            const dot=x*sx+rz*north, shadow=dot<0 && distance*distance-dot*dot<.96
            const sun=shadow?.10:(sunY*b<0?1.43:.61)
            const opacity=Math.min(1,ring[p+3]/230)
            const opacityOut=alpha*(1-opacity)+opacity
            if(opacityOut>0){
              const ratio=opacity/opacityOut
              r=r*(1-ratio)+sun*ratio*ring[p]*1.13
              g=g*(1-ratio)+sun*ratio*ring[p+1]*1.1
              bl=bl*(1-ratio)+sun*ratio*ring[p+2]*1.01
              alpha=opacityOut
            }
          }
        }
        out[index]=r;out[index+1]=g;out[index+2]=bl;out[index+3]=255*alpha
      }
    }
  }
  return {poses, project}
})()
if(typeof module!=='undefined')module.exports=Globe
