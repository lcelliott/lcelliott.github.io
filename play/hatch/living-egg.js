/* HATCH living egg — genuine indexed 3D shell, lit materials, progressive molten fissures. */
(()=>{'use strict';
const old=window.HatchScenes; if(!old)return;
const canvas=document.createElement('canvas');canvas.className='living-egg';canvas.setAttribute('aria-hidden','true');
let gl,p,buf,ind,nidx,loc,host=null,heat=0,variant=0,raf=0,angle=.35,target=.35,drag=null,blockUntil=0,last=0,failed=false,ready=false,enabled=true,root=null;try{enabled=localStorage.getItem('hatch-living-egg')!=='off'}catch{}
const vert=`attribute vec3 position;attribute vec3 normal;attribute vec2 uv;uniform mat4 mvp;uniform float yaw;varying vec3 wp,wn,local;varying vec2 st;
void main(){float c=cos(yaw),s=sin(yaw);mat3 r=mat3(c,0.,-s,0.,1.,0.,s,0.,c);vec3 x=r*position;wp=x;wn=r*normal;local=position;st=uv;gl_Position=mvp*vec4(x,1.);}`;
const frag=`#extension GL_OES_standard_derivatives : enable
precision highp float;varying vec3 wp,wn,local;varying vec2 st;uniform float heat,time,variant,yaw;uniform vec3 eye;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
vec2 h2(vec2 p){return vec2(h(p),h(p+73.31));}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return .54*noise(p)+.28*noise(p*2.03)+.12*noise(p*4.11)+.06*noise(p*8.13);}
vec3 cells(vec2 p){vec2 b=floor(p),f=fract(p);float d1=10.,d2=10.,id=0.;for(int j=-1;j<=1;j++){for(int i=-1;i<=1;i++){vec2 g=vec2(float(i),float(j)),q=g+.16+.68*h2(b+g)-f;float d=dot(q,q);if(d<d1){d2=d1;d1=d;id=h(b+g+37.);}else if(d<d2)d2=d;}}return vec3(sqrt(d1),sqrt(d2)-sqrt(d1),id);}
vec3 palette(float v){if(v<.5)return vec3(.020,.017,.024);if(v<1.5)return vec3(.025,.105,.045);if(v<2.5)return vec3(.025,.065,.15);if(v<3.5)return vec3(.17,.058,.018);return vec3(.09,.026,.15);}
vec3 ember(float v){if(v<.5)return vec3(1.,.245,.016);if(v<1.5)return vec3(.20,1.,.12);if(v<2.5)return vec3(.12,.55,1.);if(v<3.5)return vec3(1.,.55,.095);return vec3(.69,.18,1.);}
vec3 fresnel(float c,vec3 f){return f+(1.-f)*pow(1.-c,5.);}
vec3 direct(vec3 N,vec3 V,vec3 L,vec3 radiance,vec3 albedo,float rough,vec3 F0){vec3 H=normalize(V+L);float nl=max(dot(N,L),0.),nv=max(dot(N,V),.001),nh=max(dot(N,H),0.),vh=max(dot(V,H),0.);float a=rough*rough,a2=a*a;float de=nh*nh*(a2-1.)+1.;float D=a2/(3.14159*de*de+.00001);float k=(rough+1.)*(rough+1.)/8.;float G=nv/(nv*(1.-k)+k)*nl/(nl*(1.-k)+k);vec3 F=fresnel(vh,F0);return (albedo*(1.-F)*.72/3.14159+D*G*F/max(.004,4.*nv*nl))*radiance*nl;}
void main(){
vec3 N=normalize(wn),V=normalize(eye-wp);vec2 uv=st;
float distort=fb(uv*vec2(15.,10.));vec2 co=uv*vec2(20.,12.);co.x+=.5*floor(co.y);co+=vec2(noise(uv*33.+1.),noise(uv*31.+5.))*.19;
vec3 cell=cells(co);float boundary=cell.y;float plate=smoothstep(.018,.18,boundary);
float fine=fb(uv*vec2(245.,180.));float ridges=abs(sin((uv.x*141.+uv.y*73.+fb(uv*59.)*2.)*6.2831));
float scratches=noise(uv*vec2(380.,115.));
float relief=.028*plate+.010*(1.-clamp(cell.x,0.,1.))+.0016*fine+.0008*ridges;
vec3 px=dFdx(wp),py=dFdy(wp);vec3 r1=cross(py,N),r2=cross(N,px);float det=dot(px,r1);
N=normalize(abs(det)*N-sign(det)*(dFdx(relief)*r1+dFdy(relief)*r2));
vec3 base=palette(variant);float shade=(.46+.88*cell.z)*(.53+.74*fine)*(.55+.60*plate);
base*=shade;base+=vec3(.012,.015,.022)*(.35+.65*fine)*plate; base+=vec3(.045,.014,.003)*pow(cell.z,3.)*plate;
base=mix(base,base*1.7,pow(scratches,9.));float rough=clamp(.34+.13*fine-.11*plate,.22,.56);
vec3 F0=mix(vec3(.052,.048,.045),base,.35);
vec3 col=base*(.18+.15*max(N.y,0.));
col+=direct(N,V,normalize(vec3(2.2,2.6,2.7)),vec3(6.5,3.8,1.7),base,rough,F0);
col+=direct(N,V,normalize(vec3(-2.5,1.1,1.5)),vec3(.65,1.4,3.7),base,rough,F0);
col+=direct(N,V,normalize(vec3(-.8,2.5,-2.8)),vec3(5.,2.4,.45),base,rough,F0);
col+=direct(N,V,normalize(vec3(.3,-2.,2.)),ember(variant)*(.6+heat*1.3),base,rough,F0);
vec3 refl=reflect(-V,N);float strip=exp(-pow((refl.x-.42)*7.,2.))*smoothstep(-.4,.1,refl.y);float rim=pow(1.-max(dot(N,V),0.),3.5);
col+=vec3(1.,.67,.33)*strip*(.025+.11*plate)+vec3(.12,.055,.018)*rim;
float molten=1.-smoothstep(.006,.035,boundary);float vein=1.-smoothstep(.018,.085,boundary);
float gate=smoothstep(.44,.84,noise(co*.31+vec2(variant*3.,1.))+.27*heat+.09*distort);
float pulse=.93+.07*sin(time*3.1+cell.z*4.);
col+=ember(variant)*(molten*(.16+heat*2.5)*gate+vein*.07*gate)*pulse;
col+=vec3(1.,.48,.10)*pow(molten,5.)*gate*heat*.40;
col=col/(col+vec3(1.));col=pow(max(col,vec3(0.)),vec3(1./2.2));gl_FragColor=vec4(col,1.);
}`;
const norm=a=>{let l=Math.hypot(...a)||1;return a.map(x=>x/l)},sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function mul(a,b){let o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)for(let k=0;k<4;k++)o[c*4+r]+=a[k*4+r]*b[c*4+k];return o}
function camera(aspect){let eye=[0,.13,4.9],z=norm(sub(eye,[0,0,0])),x=norm(cross([0,1,0],z)),y=cross(z,x),v=[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1],q=1/Math.tan(.56/2),n=.1,f=30;return {eye,m:mul([q/aspect,0,0,0,0,q,0,0,0,0,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0],v)}}
function shader(type,s){let sh=gl.createShader(type);gl.shaderSource(sh,s);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh}
function shape(a,b){let y=Math.cos(a),rad=Math.sin(a)*(.98-.21*y);const r=rad*(1+.005*Math.sin(b*13+a*9)*Math.sin(a));return [r*Math.cos(b)*.83,y*1.20,r*Math.sin(b)*.83]}
function init(){gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});if(!gl||!gl.getExtension('OES_standard_derivatives'))throw Error('WebGL derivatives unavailable');
p=gl.createProgram();gl.attachShader(p,shader(gl.VERTEX_SHADER,vert));gl.attachShader(p,shader(gl.FRAGMENT_SHADER,frag));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));gl.useProgram(p);
loc={};for(let n of ['position','normal','uv'])loc[n]=gl.getAttribLocation(p,n);for(let n of ['mvp','yaw','heat','time','variant','eye'])loc[n]=gl.getUniformLocation(p,n);
let vs=[],is=[],rows=100,cols=144;for(let i=0;i<=rows;i++){let a=Math.PI*i/rows;for(let j=0;j<=cols;j++){let b=2*Math.PI*j/cols,x=shape(a,b),da=sub(shape(a+.001,b),shape(a-.001,b)),db=sub(shape(a,b+.001),shape(a,b-.001)),nn=norm(cross(db,da));if(dot(nn,x)<0)nn=nn.map(n=>-n);if(i===0||i===rows)nn=[0,i===0?1:-1,0];vs.push(...x,...nn,j/cols,i/rows);if(i<rows&&j<cols){let k=i*(cols+1)+j;is.push(k,k+1,k+cols+1,k+1,k+cols+2,k+cols+1)}}}
buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vs),gl.STATIC_DRAW);ind=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ind);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(is),gl.STATIC_DRAW);nidx=is.length;for(let [n,size,offset] of [['position',3,0],['normal',3,12],['uv',2,24]]){gl.enableVertexAttribArray(loc[n]);gl.vertexAttribPointer(loc[n],size,gl.FLOAT,false,32,offset)}
gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);ready=true;}
function frame(t){raf=0;if(!host?.isConnected||document.hidden||failed)return;if(t-last<33){raf=requestAnimationFrame(frame);return}last=t;let w=host.clientWidth,h=host.clientHeight;if(!w||!h){raf=requestAnimationFrame(frame);return}let d=Math.min(devicePixelRatio||1,1.7,600/Math.max(w,h));w=Math.round(w*d);h=Math.round(h*d);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}let reduce=document.body.classList.contains('reduce')||matchMedia('(prefers-reduced-motion: reduce)').matches;angle+=(target-angle)*.14;let {m,eye}=camera(w/h);gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(loc.mvp,false,m);gl.uniform3fv(loc.eye,eye);gl.uniform1f(loc.yaw,angle+(reduce?0:.075*Math.sin(t*.0005)));gl.uniform1f(loc.heat,heat);gl.uniform1f(loc.variant,variant);gl.uniform1f(loc.time,reduce?0:t/1000);gl.drawElements(gl.TRIANGLES,nidx,gl.UNSIGNED_SHORT,0);raf=requestAnimationFrame(frame)}
function stop(){if(raf)cancelAnimationFrame(raf);raf=0;host?.classList.remove('egg-3d');canvas.remove();host=null;drag=null}
function attach(n){stop();if(failed||!enabled)return;try{if(!ready)init();host=n;variant=Number(n.dataset.variant)||0;heat=0;angle=target=.35;n.append(canvas);n.classList.add('egg-3d');raf=requestAnimationFrame(frame)}catch(e){failed=true;stop();console.warn('Living egg artwork fallback',e.message)}}
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();failed=true;stop()});
canvas.addEventListener('pointerdown',e=>{drag={x:e.clientX,start:e.clientX,y:e.clientY,moved:false};try{canvas.setPointerCapture(e.pointerId)}catch{}});
canvas.addEventListener('pointermove',e=>{if(!drag)return;let dx=e.clientX-drag.x;if(Math.abs(e.clientX-drag.start)>9||Math.abs(e.clientY-drag.y)>12)drag.moved=true;if(drag.moved){target+=dx*.016;drag.x=e.clientX}});
function end(){if(drag?.moved)blockUntil=performance.now()+350;drag=null}
canvas.addEventListener('pointerup',end);canvas.addEventListener('pointercancel',end);
document.addEventListener('click',e=>{if(performance.now()<blockUntil&&e.target===canvas){e.stopImmediatePropagation();e.preventDefault();blockUntil=0}},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&raf){cancelAnimationFrame(raf);raf=0}else if(host&&!raf&&!failed)raf=requestAnimationFrame(frame)});
window.HatchScenes={mount(r){root=r;stop();old.mount(r);let n=r.querySelector('.scene[data-scene="egg"]');if(n){attach(n);if(n.classList.contains('egg-scene')){const bar=r.querySelector('.egg-view-toggle');if(bar){bar.textContent=enabled&&!failed?'3D view':'Art view';bar.setAttribute('aria-pressed',String(enabled&&!failed));bar.disabled=failed;bar.onclick=()=>{enabled=!enabled;try{localStorage.setItem('hatch-living-egg',enabled?'on':'off')}catch{};window.HatchScenes.mount(root)}}}}},heat(v){heat=Math.max(0,Math.min(1,Number(v)||0));old.heat(v)},get ready(){return old.ready},get egg3D(){return ready&&!failed&&!!host}};
})();
