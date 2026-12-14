// Independent WebGL renderer and small rigid-body approximation. No source assets.
type Body={p:number[];home:number[];v:number[];r:number;scale:number;rot:number[];kind:number;color:number};
type Mesh={position:WebGLBuffer;normal:WebGLBuffer;indices:WebGLBuffer;count:number};
const palettes=[[[.78,.36,.19],[.79,.8,.67],[.14,.32,.29]],[[.3,.43,.63],[.85,.73,.53],[.19,.24,.34]],[[.57,.34,.43],[.8,.73,.67],[.34,.39,.25]]];
const vertex=`attribute vec3 a_position;attribute vec3 a_normal;uniform mat4 u_model;uniform mat4 u_vp;varying vec3 v_normal;varying vec3 v_position;void main(){vec4 p=u_model*vec4(a_position,1.0);v_position=p.xyz;v_normal=mat3(u_model)*a_normal;gl_Position=u_vp*p;}`;
const fragment=`precision mediump float;uniform vec3 u_color;varying vec3 v_normal;varying vec3 v_position;void main(){vec3 N=normalize(v_normal),V=normalize(vec3(0.,0.,6.7)-v_position),L=normalize(vec3(-3.,6.,7.)),H=normalize(L+V);float diff=max(dot(N,L),0.);float side=max(dot(N,normalize(vec3(4.,1.,1.))),0.);float spec=pow(max(dot(N,H),0.),64.);float rim=pow(1.-max(dot(N,V),0.),3.);vec3 color=u_color*(.19+.74*diff)+u_color*vec3(.23,.3,.28)*side+vec3(1.,.87,.65)*spec*.65+vec3(.42,.55,.51)*rim*.22;float stripe=pow(max(dot(N,normalize(vec3(-1.,3.,5.))),0.),28.);color+=stripe*vec3(.12,.13,.11);color=mix(color,vec3(.09,.13,.13),clamp((-v_position.z-1.)*.06,0.,.25));gl_FragColor=vec4(pow(color,vec3(.83)),1.);}`;
function multiply(a:number[],b:number[]){const o=Array(16).fill(0);for(let c=0;c<4;c++)for(let r=0;r<4;r++)for(let k=0;k<4;k++)o[c*4+r]+=a[k*4+r]*b[c*4+k];return o;}
function model(body:Body){const [x,y,z]=body.rot,cx=Math.cos(x),sx=Math.sin(x),cy=Math.cos(y),sy=Math.sin(y),cz=Math.cos(z),sz=Math.sin(z),s=body.scale;return [(cy*cz)*s,(sx*sy*cz+cx*sz)*s,(-cx*sy*cz+sx*sz)*s,0,-cy*sz*s,(-sx*sy*sz+cx*cz)*s,(cx*sy*sz+sx*cz)*s,0,sy*s,-sx*cy*s,cx*cy*s,0,...body.p,1];}
function geometry(kind:number){
  const positions:number[]=[],normals:number[]=[],indices:number[]=[];
  const quad=(points:number[][],normal:number[])=>{const start=positions.length/3;points.forEach(point=>{positions.push(...point);normals.push(...normal);});indices.push(start,start+1,start+2,start,start+2,start+3);};
  const depth=.19;
  if(kind===5){
    const outline=Array.from({length:10},(_,i)=>{const angle=Math.PI/2+i*Math.PI/5,r=i%2?.43:1;return [Math.cos(angle)*r,Math.sin(angle)*r];});
    for(let i=0;i<10;i++){const a=outline[i],b=outline[(i+1)%10],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);quad([[0,0,depth],[a[0]*.88,a[1]*.88,depth],[b[0]*.88,b[1]*.88,depth],[0,0,depth]],[0,0,1]);quad([[0,0,-depth],[b[0]*.88,b[1]*.88,-depth],[a[0]*.88,a[1]*.88,-depth],[0,0,-depth]],[0,0,-1]);quad([[a[0]*.88,a[1]*.88,depth],[a[0],a[1],0],[b[0],b[1],0],[b[0]*.88,b[1]*.88,depth]],[dy/len,-dx/len,.65]);quad([[a[0],a[1],0],[a[0]*.88,a[1]*.88,-depth],[b[0]*.88,b[1]*.88,-depth],[b[0],b[1],0]],[dy/len,-dx/len,-.65]);}
  }else{
    // One common baseline preserves ascenders, descenders and the detached i dot.
    // Alpha contours are extruded into real front/back and boundary side faces.
    const glyph=['b','r','i','v','y'][kind],surface=document.createElement('canvas');surface.width=160;surface.height=190;const ctx=surface.getContext('2d')!;ctx.font='900 146px Arial';ctx.fillText(glyph,9,140);const pixels=ctx.getImageData(0,0,160,190).data,filled=(x:number,y:number)=>x>=0&&x<160&&y>=0&&y<190&&pixels[(y*160+x)*4+3]>110;
    let min=160,max=0;for(let y=0;y<190;y++)for(let x=0;x<160;x++)if(filled(x,y)){min=Math.min(min,x);max=Math.max(max,x);}const center=(min+max+1)/2,point=(x:number,y:number,z:number)=>[(x-center)/100,(140-y)/100,z];
    for(let y=0;y<190;y++)for(let x=0;x<160;x++)if(filled(x,y)){
      let end=x+1;while(end<160&&filled(end,y))end++;
      quad([point(x,y,depth),point(end,y,depth),point(end,y+1,depth),point(x,y+1,depth)],[0,0,1]);quad([point(end,y,-depth),point(x,y,-depth),point(x,y+1,-depth),point(end,y+1,-depth)],[0,0,-1]);
      for(let k=x;k<end;k++){
        if(!filled(k,y-1))quad([point(k,y,-depth),point(k+1,y,-depth),point(k+1,y,depth),point(k,y,depth)],[0,1,0]);
        if(!filled(k,y+1))quad([point(k,y+1,depth),point(k+1,y+1,depth),point(k+1,y+1,-depth),point(k,y+1,-depth)],[0,-1,0]);
      }
      quad([point(x,y,-depth),point(x,y,depth),point(x,y+1,depth),point(x,y+1,-depth)],[-1,0,0]);quad([point(end,y,depth),point(end,y,-depth),point(end,y+1,-depth),point(end,y+1,depth)],[1,0,0]);x=end-1;
    }
  }
  return {positions,normals,indices};
}
export function createMaterialField(canvas:HTMLCanvasElement,reduced:boolean,onError:()=>void){
  const gl=canvas.getContext('webgl',{alpha:true,antialias:true,powerPreference:'low-power'});if(!gl){onError();return null;}
  const compile=(type:number,source:string)=>{const shader=gl.createShader(type)!;gl.shaderSource(shader,source);gl.compileShader(shader);if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){gl.deleteShader(shader);throw new Error('Shader unavailable');}return shader;};
  let vs:WebGLShader,fs:WebGLShader;try{vs=compile(gl.VERTEX_SHADER,vertex);fs=compile(gl.FRAGMENT_SHADER,fragment);}catch{onError();return null;}
  const program=gl.createProgram()!;gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS)){onError();return null;}gl.useProgram(program);gl.enable(gl.DEPTH_TEST);
  const meshes:Mesh[]=[0,1,2,3,4,5].map(kind=>{const geo=geometry(kind);const buffer=(data:number[],element=false)=>{const b=gl.createBuffer()!;gl.bindBuffer(element?gl.ELEMENT_ARRAY_BUFFER:gl.ARRAY_BUFFER,b);gl.bufferData(element?gl.ELEMENT_ARRAY_BUFFER:gl.ARRAY_BUFFER,element?new Uint16Array(data):new Float32Array(data),gl.STATIC_DRAW);return b;};return {position:buffer(geo.positions),normal:buffer(geo.normals),indices:buffer(geo.indices,true),count:geo.indices.length};});
  const position=gl.getAttribLocation(program,'a_position'),normal=gl.getAttribLocation(program,'a_normal'),uModel=gl.getUniformLocation(program,'u_model'),uVP=gl.getUniformLocation(program,'u_vp'),uColor=gl.getUniformLocation(program,'u_color');gl.enableVertexAttribArray(position);gl.enableVertexAttribArray(normal);
  let bodies:Body[]=[],frame=0,last=0,palette=0,paused=false,disposed=false,energy=0,width=1,height=1,camera=6.7,engaged=false;
  const pointer={x:100,y:100,px:100,py:100,active:false};
  function reset(){
    const xs=[-2.6,-1.53,-.76,.14,1.29,2.46];
    bodies=Array.from({length:14},(_,i)=>{const letter=i<6,theta=(i-6)/8*Math.PI*2;const p=letter?[xs[i],-.42,0]:[Math.cos(theta)*3.7,Math.sin(theta)*1.92+.25,-.35];return {p:[...p],home:[...p],v:[0,0,0],r:letter?(i===2?.3:.54):.34,scale:letter?1:.32+(i%3)*.07,rot:letter?[-.1,.13,0]:[.1+(i%3)*.12,.25,i*.33],kind:letter?[0,1,2,3,4,4][i]:5,color:letter?(i%3===0?0:1):0};});engaged=false;pointer.active=false;energy=0;draw();
  }
  function resize(){const rect=canvas.getBoundingClientRect();width=rect.width;height=rect.height;const dpr=Math.min(devicePixelRatio,1.7);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);gl!.viewport(0,0,canvas.width,canvas.height);const f=1/Math.tan(Math.PI/8),aspect=width/height,near=.1,far=50;camera=Math.max(6.7,8.4/(2*Math.tan(Math.PI/8)*aspect));const projection=[f/aspect,0,0,0,0,f,0,0,0,0,(far+near)/(near-far),-1,0,0,2*far*near/(near-far),0],view=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,-camera,1];gl!.uniformMatrix4fv(uVP,false,new Float32Array(multiply(projection,view)));draw();}
  function draw(){if(disposed)return;gl!.clearColor(0,0,0,0);gl!.clear(gl!.COLOR_BUFFER_BIT|gl!.DEPTH_BUFFER_BIT);for(const body of bodies){const mesh=meshes[body.kind];gl!.bindBuffer(gl!.ARRAY_BUFFER,mesh.position);gl!.vertexAttribPointer(position,3,gl!.FLOAT,false,0,0);gl!.bindBuffer(gl!.ARRAY_BUFFER,mesh.normal);gl!.vertexAttribPointer(normal,3,gl!.FLOAT,false,0,0);gl!.bindBuffer(gl!.ELEMENT_ARRAY_BUFFER,mesh.indices);gl!.uniformMatrix4fv(uModel,false,new Float32Array(model(body)));gl!.uniform3fv(uColor,new Float32Array(palettes[palette][body.color]));gl!.drawElements(gl!.TRIANGLES,mesh.count,gl!.UNSIGNED_SHORT,0);}}
  function update(dt:number){let total=0;for(let i=0;i<bodies.length;i++){const b=bodies[i];for(let k=0;k<3;k++)b.v[k]-=(b.p[k]-b.home[k])*.9*dt;
      if(pointer.active){const dx=b.p[0]-pointer.x,dy=b.p[1]-pointer.y,d=Math.hypot(dx,dy),reach=b.r+.65;if(d<reach){const force=(reach-d)*16*dt;const nx=d>.001?dx/d:1,ny=d>.001?dy/d:0;b.v[0]+=nx*force+(pointer.x-pointer.px)*.8;b.v[1]+=ny*force+(pointer.y-pointer.py)*.8;b.v[2]+=Math.sin(i)*force*.3;}}
      for(let j=i+1;j<bodies.length;j++){const c=bodies[j],d=b.p.map((v,k)=>v-c.p[k]),len=Math.hypot(...d)||.001,target=(b.r+c.r)*.89;if(len<target){const n=d.map(v=>v/len),overlap=(target-len)*.5,relative=b.v.reduce((sum,v,k)=>sum+(v-c.v[k])*n[k],0);for(let k=0;k<3;k++){b.p[k]+=n[k]*overlap;c.p[k]-=n[k]*overlap;if(relative<0){b.v[k]-=n[k]*relative*.85;c.v[k]+=n[k]*relative*.85;}}}}
      for(let k=0;k<3;k++){b.p[k]+=b.v[k]*dt;b.v[k]*=Math.pow(.2,dt);b.rot[k]+=b.v[(k+1)%3]*dt*.35;}const limitX=Math.max(2.1,width/height*3.2),limits=[Math.max(3.6,limitX),2.8,2];for(let k=0;k<3;k++)if(Math.abs(b.p[k])>limits[k]){b.p[k]=Math.sign(b.p[k])*limits[k];b.v[k]*=-.45;}total+=Math.hypot(...b.v);}
    pointer.px=pointer.x;pointer.py=pointer.y;energy=total/bodies.length;
  }
  function tick(time:number){const dt=Math.min((time-last)/1000||.016,.033);last=time;if(!paused&&!reduced&&engaged)update(dt);draw();if(!disposed&&!reduced&&!paused)frame=requestAnimationFrame(tick);}
  function start(){cancelAnimationFrame(frame);last=0;if(!reduced&&!paused)frame=requestAnimationFrame(tick);else draw();}
  reset();const observer=new ResizeObserver(resize);observer.observe(canvas);resize();start();
  return {pointer(x:number,y:number){engaged=true;const h=2*camera*Math.tan(Math.PI/8);pointer.px=pointer.active?pointer.x:(x-.5)*h*width/height;pointer.py=pointer.active?pointer.y:(.5-y)*h;pointer.x=(x-.5)*h*width/height;pointer.y=(.5-y)*h;pointer.active=true;},leave(){pointer.active=false;},impulse(){palette=(palette+1)%palettes.length;if(!reduced){engaged=true;bodies.forEach((b,i)=>{b.v=b.p.map((v,k)=>-v*1.5+Math.sin(i*7+k*3)*5);});paused=false;start();}else draw();},reset(){reset();start();},pause(value:boolean){paused=value;start();},getEnergy(){return energy;},dispose(){disposed=true;cancelAnimationFrame(frame);observer.disconnect();meshes.forEach(mesh=>{gl!.deleteBuffer(mesh.position);gl!.deleteBuffer(mesh.normal);gl!.deleteBuffer(mesh.indices);});gl!.deleteProgram(program);gl!.deleteShader(vs);gl!.deleteShader(fs);}};
}


