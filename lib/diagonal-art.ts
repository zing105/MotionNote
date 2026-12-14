type V=[number,number,number];
type Face={points:V[];color:number[]};
const backgrounds=['#102d32','#35251f','#162c3a'];
const rotate=(p:V,yaw:number,pitch:number):V=>{const x=p[0]*Math.cos(yaw)+p[2]*Math.sin(yaw),z=-p[0]*Math.sin(yaw)+p[2]*Math.cos(yaw);return [x,p[1]*Math.cos(pitch)-z*Math.sin(pitch),p[1]*Math.sin(pitch)+z*Math.cos(pitch)];};
function sculpture():Face[]{const faces:Face[]=[],rows=34,cols=56;const point=(i:number,j:number):V=>{const a=i/rows*Math.PI,b=j/cols*Math.PI*2,r=Math.sin(a)*(.9+.055*Math.cos(b*14));return [r*Math.cos(b),Math.cos(a)*1.9,r*Math.sin(b)];};for(let i=0;i<rows;i++)for(let j=0;j<cols;j++)faces.push({points:[point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1)],color:[132,180,170]});return faces;}
function crystals():Face[]{const faces:Face[]=[];for(let i=0;i<11;i++){const theta=i*2.4,r=Math.sqrt(i/11)*1.9,x=Math.cos(theta)*r,z=Math.sin(theta)*r,height=.8+(i*17%9)/7;const base:V[]=Array.from({length:6},(_,j)=>[x+Math.cos(j/6*Math.PI*2)*.34,-1.4,z+Math.sin(j/6*Math.PI*2)*.34]);for(let j=0;j<6;j++)faces.push({points:[base[j],base[(j+1)%6],[x,height-1,z]],color:[117+(i%3)*15,164+(i%2)*20,196]});}return faces;}
const sculptures=[sculpture(),[],crystals()];
export function drawDiagonalArt(canvas:HTMLCanvasElement,scene:number,time:number,phase:number,px:number,py:number){
  const ctx=canvas.getContext('2d');if(!ctx)return;const rect=canvas.getBoundingClientRect(),w=rect.width,h=rect.height,dpr=Math.min(devicePixelRatio,1.5);if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle=backgrounds[scene];ctx.fillRect(0,0,w,h);
  const cx=w*(w<600?.58:.68),cy=h*(w<600?.36:.51),scale=Math.min(h*(w<600?.19:.23),w*.30),yaw=.34+phase*.4+px*.09+time*.025,pitch=-.1+py*.06;
  const project=(p:V)=>{const f=7/(7-p[2]);return [cx+p[0]*scale*f,cy-p[1]*scale*f,p[2]];};
  const glow=ctx.createRadialGradient(cx,cy,0,cx,cy,h*.8);glow.addColorStop(0,scene===1?'#b07a303b':'#9bb9a82c');glow.addColorStop(1,'#00000000');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
  for(let i=0;i<100;i++){const x=((i*137.13+time*(i%3+1)*1.5)%w+w)%w,y=(i*83.37)%h;ctx.fillStyle=`rgba(186,214,192,${.08+(i%5)*.018})`;ctx.fillRect(x,y,i%7===0?2:1,i%7===0?2:1);}
  if(scene===1){
    const strands=12;for(let strand=0;strand<strands;strand++){ctx.beginPath();for(let i=0;i<=140;i++){const t=i/140,angle=t*Math.PI*3.3+strand/strands*Math.PI*2+time*.06+phase*.6,p=rotate([Math.cos(angle)*.72,(t-.5)*4.4,Math.sin(angle)*.72],px*.08,py*.04),v=project(p);if(i===0)ctx.moveTo(v[0],v[1]);else ctx.lineTo(v[0],v[1]);}ctx.strokeStyle=`rgba(244,${156+strand*5},86,${.26+strand/strands*.5})`;ctx.lineWidth=strand%4===0?1.6:.7;ctx.shadowColor='#f0a557';ctx.shadowBlur=strand%4===0?8:0;ctx.stroke();}ctx.shadowBlur=0;
    for(let i=0;i<27;i++){const t=i/26,a=t*Math.PI*3.3+time*.06+phase*.6;const p0=project([Math.cos(a)*.72,(t-.5)*4.4,Math.sin(a)*.72]),p1=project([Math.cos(a+Math.PI)*.72,(t-.5)*4.4,Math.sin(a+Math.PI)*.72]);ctx.beginPath();ctx.moveTo(p0[0],p0[1]);ctx.lineTo(p1[0],p1[1]);ctx.strokeStyle='#e6b87f66';ctx.lineWidth=.7;ctx.stroke();for(const p of [p0,p1]){ctx.beginPath();ctx.arc(p[0],p[1],2,0,Math.PI*2);ctx.fillStyle='#f2c183';ctx.fill();}}
  }else{
    const faces=sculptures[scene].map(face=>({...face,points:face.points.map(p=>rotate(p,yaw,pitch))})).sort((a,b)=>a.points.reduce((sum,p)=>sum+p[2],0)/a.points.length-b.points.reduce((sum,p)=>sum+p[2],0)/b.points.length);
    for(const face of faces){const [a,b,c]=face.points,u=b.map((v,i)=>v-a[i]),v=c.map((n,i)=>n-a[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],len=Math.hypot(...n)||1;let diffuse=Math.abs((n[0]*-.35+n[1]*.55+n[2]*.76)/len);diffuse=.24+diffuse*.76;const spec=Math.pow(Math.max(0,(n[0]*-.2+n[1]*.45+n[2]*.87)/len),24)*80;
      ctx.beginPath();face.points.forEach((p,i)=>{const q=project(p);if(i===0)ctx.moveTo(q[0],q[1]);else ctx.lineTo(q[0],q[1]);});ctx.closePath();ctx.fillStyle=`rgb(${face.color.map(color=>Math.min(255,Math.round(color*diffuse+spec))).join(',')})`;ctx.fill();ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=.35;ctx.stroke();}
  }
  // Thin orbit traces anchor the sculpture in its own perspective space.
  ctx.strokeStyle='#d0dfc72b';ctx.lineWidth=.7;ctx.beginPath();ctx.ellipse(cx,cy+h*.32,scale*1.8,scale*.23,-.08,0,Math.PI*2);ctx.stroke();
}
