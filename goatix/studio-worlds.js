/* GOATIX Collection 3D · original Cycles meshes, animated in the overlay compositor.
   A world owns its stage and light, never the event ledger. Type-specific layout and
   controls run before assembly. The same output is embedded in the offline document. */
const gxWorld=(()=>{
 'use strict'
 const names=['EXO','NOVA','POPPET','CROWN','POCKET']
 const tones=[
  ['#39e9f8','#f2f8fb','#0b1626','Chakra Petch',700],
  ['#ab8cff','#fdfaff','#130d30','Space Grotesk',700],
  ['#f05c55','#4b2244','#ffefd2','Nunito',700],
  ['#ffcb61','#fff9d7','#141735','Outfit',700],
  ['#254f26','#15351f','#c3d67a','Lowbit',700]
 ]
 const accent=['#ff802b','#60e5ff','#00b99f','#6496f6','#799537']
 const base=tones[0],n=v=>Number.isInteger(v)&&v>=0&&v<5?v:0
 function palette(c){
  const x={...c,world:n(c.world)},is=!!c.primary,key=is?'primary':'color',paper=is?'secondary':'panel',t=tones[x.world]
  const auto=i=>!Array.isArray(c.manual)||!c.manual.includes(i)
  if(!c.branded&&!c.manualHighlight&&auto(key)&&c[key]===base[0])x[key]=t[0]
  if(!(is&&c.branded)&&!c.panelOverride&&auto(paper)&&c[paper]===base[2])x[paper]=t[2]
  if(!c.manualInk&&auto('ink')&&c.ink===base[1])x.ink=t[1]
  if(!c.branded&&auto('accent')&&c.accent===accent[0])x.accent=accent[x.world]
  if(!c.keepFont&&auto('font')&&c.font===base[3])x.font=t[3]
  return x
 }
 function options(v,action,label='3D style'){
  return `<label class="petal25">${label}<select aria-label="${label}" onchange="${action}">${names.map((s,i)=>`<option value="${i}" ${n(v)===i?'selected':''}>${s}</option>`).join('')}</select></label>`
 }
 const g=(x,y,html,z=1)=>`<g transform="translate(${x} ${y}) scale(${z})">${html}</g>`
 const wrap=(cls,html)=>`<g class="${cls}">${html}</g>`
 const p=(d,f,s='none',w=1,o=1,ext='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" opacity="${o}" stroke-linejoin="round" ${ext}/>`
 const ray=(d,f,width=2,op=1)=>p(d,'none',f,width,op,'stroke-linecap="round"')
 const circle=(x,y,r,f,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" opacity="${o}"/>`
 const square=(x,y,w,h,f,r=0,o=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" opacity="${o}"/>`
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const art=['exo','nova','poppet','crown','pocket'], trinkets=['jaw','gem','charm','seal','pocket']
 const grad=(name,stops,dir=0)=>`<linearGradient id="${name}" ${dir?'x1="0" x2="0" y2="1"':''}>${stops.map((col,i)=>`<stop offset="${i/(stops.length-1)}" stop-color="${col}"/>`).join('')}</linearGradient>`
 const light=(x,y,r,col='#fff')=>g(x,y,wrap('wcGleam',p('M0 -1Q.06 -.1 1 0Q.06 .1 0 1Q-.06 .1 -1 0Q-.06 -.1 0 -1',col)),r)
 const line=(d,col,size=2)=>wrap('wcPulse',p(d,'none',col,size,.97,'stroke-linecap="round" pathLength="100" stroke-dasharray="8 100"'))
 const img=(key,x,y,size,twist=0)=>`<g transform="rotate(${twist} ${x} ${y})"><image data-piece="${key}" x="${x-size/2}" y="${y-size/2}" width="${size}" height="${size}" preserveAspectRatio="xMidYMid meet" href="${gxHardware[key]}"/></g>`
 // This tiny marker repeats in leaderboard rows. Use no full-size image URLs in it.
 function badge(c,x,y,w){
  const a=c.color||c.primary,b=accent[n(c.world)],f=c.ink,dk=c.panel||c.secondary
  let core
  switch(n(c.world)){
   case 0:core=p('M-28 -12L-15 -24H15L28 -12V12L15 24H-15L-28 12Z',dk,'#b8c3d5',4)+p('M-20 -8L-4 -3V4L-16 0ZM20 -8L4 -3V4L16 0Z',a)+ray('M-6 16H6',b,3);break
   case 1:core=p('M0 -28L22 -1L0 29L-19 -3Z',a)+p('M0 -28L4 1L-19 -3Z',f)+p('M22 -1L4 1L0 29Z',b)+ray('M-20 -10Q-54 3 0 8Q52 12 20 -9',f,2.1);break
   case 2:core=p('M0 -29L9 -14L29 -10L17 5L19 24L0 18L-19 24L-17 5L-29 -10L-9 -14Z','#ffc852',f,3)+circle(-8,-2,3,f)+circle(8,-2,3,f)+ray('M-3 6Q0 10 3 6',f,2);break
   case 3:core=p('M-26 -14L-11 -4L0 -20L11 -4L26 -14L18 12H-18Z',a,'#fff2b0',2)+p('M0 -6L5 0L0 7L-5 0Z',b)+ray('M-16 19H16',a,4);break
   case 4:core=p('M-18 -24H-12V-18H-6V-12H6V-18H12V-24H18V-18H12V-12H18V-6H24V0H30V18H24V6H18V18H12V24H0V18H12V6H-12V18H0V24H-12V18H-18V6H-24V18H-30V0H-24V-6H-18V-12H-12V-18H-18Z M-12 -6V0H-6V-6Z M6 -6V0H12V-6Z',a,'none',0,1,'fill-rule="evenodd"')
  }
  return g(x,y,core,w/64)
 }
 // An individual plate is projected into each existing renderer's allocated drawing area.
 function surface(c,w,h,id,a,b,quiet=false){
  const side=n(c.world),e=edges.clean(c.edge),panel=safeColour(c.panel||c.secondary),ink=safeColour(c.ink),top=Math.min(h*.24,18)
  const radius=[12,Math.min(22,h*.24),Math.min(h*.46,39),11,4][side]
  const cut=edges.path(e.shape==='Theme'?{...e,shape:side===0?'Bevel':'Soft',radius}:e,w-5,h-6,2.5,2)
  const tones=[['#dce9f8','#515d73','#e9fbff','#39455f'],['#9a54e8','#6852b8','#fdcffb','#4996eb'],['#fff8e1','#ffae83','#ffd98b','#eb776d'],['#fff2af','#b56c1f','#ffdb79','#b26e17'],['#85964f','#546c36','#55673b','#556337']][side]
  const tx=gxTexture(c,w,h,id+'fabric',a,b)
  let fill=side===4?square(0,0,w,h,panel,.5,.75):square(0,0,w,h,panel)+p(`M0 0H${w}V${h*.38}Q${w*.49} ${h*.27} 0 ${h*.58}Z`,side===2?'#ffffff':ink,'none',0,side===2?.4:.049)
  let trim=''
  if(side===0){
   trim=p(`M0 0H${w*.39}l-8 7H17L4 22V${h-18}h-8Z`,`url(#${id}rim)`)+p(`M${w} ${h}H${w*.68}l8 -8H${w-22}l14 -14V14h10Z`,a)
   trim+=ray(`M${w*.4} 5H${w*.73}`,a,2)+repeat(4,i=>p(`M${w-71+i*10} 6h6l-5 7h-6Z`,i===3?b:a))
  }else if(side===1){
   trim=p(`M0 0H${w*.37}L28 8L0 ${top+11}Z`,b)+p(`M${w} ${h}H${w*.39}l${w*.53} -10L${w} ${h-top-16}Z`,a)
   trim+=ray(`M25 ${h-8}H${w*.33}`,a,2)+light(w-24,13,9,b)
  }else if(side===2){
   trim=ray(`M17 9Q${w*.39} 3 ${w-19} 9`,'#ffffff',4,.9)+circle(w-17,h/2,5,b)+circle(w-20,h/2-2,1.9,'white')
   trim+=p(`M0 ${h*.58}Q${w*.25} ${h+22} ${w} ${h*.83}V${h}H0Z`,a,'none',0,.19)
  }else if(side===3){
   trim=p(`M0 0H${w}L${w*.73} 8H${w*.27}Z`,`url(#${id}rim)`)+p(`M0 ${h}H${w}L${w*.66} ${h-8}H${w*.34}Z`,a)
   trim+=ray(`M9 14V${h-14}M${w-9} 14V${h-14}`,b,2.5)+light(w-17,11,9)
  }else{
   trim=ray(`M9 7H${w-9}M9 ${h-8}H${w-9}`,ink,1,.31)+repeat(3,i=>square(w-32+i*7,11,4,4,a))
  }
  return `<defs>${grad(id+'rim',tones,1)}<clipPath id="${id}plate"><path d="${cut}"/></clipPath></defs>`+
   p(cut,side===4?panel:'none',`url(#${id}rim)`,3)+
   `<g clip-path="url(#${id}plate)">${fill}${tx}${quiet?'':trim}</g>`+
   p(cut,'none',`url(#${id}rim)`,side===4?1.9:3.6)+edges.rim(e,cut)
 }

 // A projected console with an adjustable LCD. Only the margins stretch. The
 // controls, lamps, screws and corners keep the aspect of the modeled unit.
 function handheld(c,id,h,inner,a){
  const unit=Math.min(1,h/256),side=140*unit,cap=50*unit,w=640+side*2,H=h+cap*2,
        x0=side,y0=cap,piece=`${id}console`,lcd=`${id}lcd`,ink=c.ink
  let body=`<defs>
   <image id="${piece}" width="920" height="356" href="${gxHardware.console}"/>
   <pattern id="${lcd}" width="4" height="4" patternUnits="userSpaceOnUse"><path fill="none" d="M0 0H4V4" stroke="#253b15" stroke-opacity=".14" stroke-width="1.3"/></pattern>
   <clipPath id="${id}aperture"><rect x="${x0-5*unit}" y="${y0-5*unit}" width="${640+10*unit}" height="${h+10*unit}" rx="5"/></clipPath>
  </defs>`
  // Use a clip and transform instead of nested responsive SVG viewports.
  const slice=(i,sx,sy,sw,sh,x,y,W,D)=>{
   const q=id+'q'+i
   if(W<=0||D<=0)return ''
   return `<clipPath id="${q}"><rect x="${x}" y="${y}" width="${W+1.4}" height="${D+1.4}"/></clipPath><g clip-path="url(#${q})"><use href="#${piece}" transform="translate(${x} ${y}) scale(${W/sw} ${D/sh}) translate(${-sx} ${-sy})"/></g>`
  }
  const zones=unit===1?[[0,920,0,920]]:[[0,140,0,side],[140,640,side,640],[780,140,side+640,side]]
  const space=H-356*unit
  for(let i=0;i<zones.length;i++){
   const [sx,sw,x,X]=zones[i]
   // Only one axis stretches at a time. Draw at most five regions per screen.
   if(space<=.001){body+=slice(i,sx,0,sw,356,x,0,X,H);continue}
   let a=0
   for(const [sy,d,y,Y] of [[0,85,0,85*unit],[85,5,85*unit,5*unit+space/2],[90,176,90*unit+space/2,176*unit],[266,5,266*unit+space/2,5*unit+space/2],[271,85,271*unit+space,85*unit]]){
    body+=slice(i+'r'+a++,sx,sy,sw,d,x,y,X,Y)
   }
  }
  const screen=`<g clip-path="url(#${id}aperture)">`+
   square(x0-6*unit,y0-6*unit,640+12*unit,h+12*unit,c.panel,5,.94)+
   g(x0,y0,wrap('wcReadout',inner))+
   square(x0-4*unit,y0-4*unit,640+8*unit,h+8*unit,`url(#${lcd})`,4,.82)+
   wrap('wcRefresh',square(x0-5,y0-6,651,5,'#f8ffb8',0,.25))+
   p(`M${x0-13} ${y0-9}H${x0+270}L${x0+46} ${y0+h}H${x0-13}Z`,'#faffd9','none',0,.044)+
   ray(`M${x0+5} ${y0-3*unit}H${x0+635}`,ink,3,.18)+
   (c.edge.border!=='Off'?edges.rim(c.edge,edges.path(c.edge,637,h-3,x0+1.5,y0+1.5)):'')+
   '</g>'
  let effect=wrap('wcPower',circle(65*unit,68*unit,7*unit,'#bcff35')+circle(65*unit,68*unit,13*unit,'#acff40',.25))
  effect+=g(w-65*unit,H/2-35*unit,wrap('wcClick',circle(15,0,16,'#ff376e',.51)+circle(15,0,8,'#ff8cb4',.8)),unit)
  const pixel=g(65*unit,H/2+76*unit,wrap('wcPixel',badge(c,0,0,40)),unit)
  return {x:x0,y:y0,w,h:H,s:1,body:`<g class="wcConsole" style="--drop100:${h+15}px">${body}${screen}${effect}${pixel}</g>`}
 }
 function openStage(t){return ['wheel','jar','burst','hearts','wall','firework'].includes(t.kind)||['disc','pet','heartGoal','ice','spotShow','snow','giftCinema','cameraSkin'].includes(t.id)}
 // The castings are modeled separately from their indicators, keeping colour,
 // logos, progress values and type on the correct plane when a row is resized.
 function railBed(c,id,w,h,x0,y0){
  const key=['armature','vault','puff','dais'][c.world],slot=id+'wcCarrier',x=x0-47,u=Math.min(1,h/168),cap=22+u*12,y=y0-cap,sz=h+2*cap,W=734
  const layer=(i,sy,sh,top,extent)=>{
   const q=id+'carrier'+i
   return `<clipPath id="${q}"><rect x="${x}" y="${top-.1}" width="${W}" height="${extent+.2}"/></clipPath><g clip-path="url(#${q})"><use href="#${slot}" transform="translate(${x} ${top}) scale(${W/760} ${extent/sh}) translate(0 ${-sy})"/></g>`
  }
  const inner=h>207 ? layer(1,0,101,y,102)+layer(2,101,38,y+102,sz-204)+layer(3,139,101,y+sz-102,102):layer(0,0,240,y,sz)
  const strip=g(x0-4,y0-3,square(0,0,648,h+6,c.panel,Math.min(h*.25,17),c.world===2?.91:.76)+gxTexture(c,644,h,id+'pattern',c.color,accent[c.world]))
  return `<defs><image id="${slot}" width="760" height="240" preserveAspectRatio="none" href="${gxHardware[key]}"/></defs>`+inner+strip
 }
 function wing(c,id,h,inner,a,b,t){
  const k=c.world,free=openStage(t),gap=free?10:49,highcap=free?16:39,wide=h<263&&t.kind!=='jar'&&t.kind!=='wheel'
  const side=wide?Math.min(164,Math.max(105,h*.97)):0
  const isScore=['rank','duel','league','chart','timer'].includes(t.kind)||['league','summit','place','battle','roomScore','topGift','topStreak'].includes(t.id)
  const lane=wide?side*1.14+6:0
  const reserve=wide?0:(isScore?112:88), x0=wide&&k!==1?lane+gap:gap, y0=wide?highcap:reserve+highcap
  const w=640+gap*2+lane,H=h+y0+highcap
  const high=Math.min(35,h*.23),mid=H/2
  const x=wide?(k===1?w-side*.585-7:side*.585+7):w/2
  const y=wide?mid:reserve*.54+3
  const size=wide?Math.min(H*.95,side*1.13):reserve*1.17
  const accentBand=[['#f9ffff','#a2b4ce','#50637c','#f3f8ff','#29415b'],['#9cfbff','#8364ff','#effeff','#f56bea','#ac9fff'],['#fe847b','#fe534e','#fda753','#ffede2','#ffa275'],['#ffc14b','#ffffdb','#b86312','#fff5a5','#feda5d']][k]
  const metal=`url(#${id}polish)`
  let rail=`<defs>${grad(id+'polish',accentBand)}${grad(id+'edge',[a,b,a])}</defs>`, over=''
  const hero=img(art[k],x,y,size);if(!free)rail+=railBed(c,id,w,h,x0,y0)
  if(k===0){
   // Clamp the signal rails to the data window.
   const lineA=`M${x0+6} ${y0+high}l${high} -${high}h${540-high}l12 -9h57l16 15`
   const lineB=`M${x0+627} ${y0+h-high}l-${high} ${high}h-${265-high}l-11 9h-168l-12 -9H${x0+11}`
   rail+=wrap('wcCoverL',ray(lineA,'#0c1322',12)+ray(lineA,metal,6.8)+line(lineA,a,5))
   rail+=wrap('wcCoverR',ray(lineB,'#0b1626',12)+ray(lineB,metal,7.6)+line(lineB,b,4))
   const bracket=(x,y,u)=>g(x,y,`<g transform="scale(${u} 1)">`+wrap('wcLock',img('jaw',0,0,wide?Math.min(h*.79,79):size*.77))+'</g>')
   if(!wide){
    const sh=`M80 ${y0+1}L100 ${y0-29}H221L258 ${y0-66}H400L440 ${y0-29}H560L607 ${y0+1}`
    rail+=g(x-330,0,p(sh+'Z','#0a1927',metal,4)+ray(`M184 ${y0-18}h91l15 -13M528 ${y0-18}H438l-15 -13`,a,4))
    over+=bracket(x-81,y+6,-1)+bracket(x+81,y+6,1)
   }else rail+=g(x-1,y,wrap('wcRotor',circle(0,0,size*.393,'#0b1626')+repeat(12,i=>`<g transform="rotate(${i*30})">${square(-size*.046,-size*.433,size*.092,7,i%3?a:b,2)}</g>`)))
   over+=wrap('wcUnit',hero)
   const slots=repeat(4,j=>p(`M${x0+33+j*13} ${y0-6}h8l6 -6h-8Z`,a,'#0c1626',1.5))
   over+=wrap('wcData',slots)+g(x0+618,y0+h-5,wrap('wcLock',p('M-16 6L8 -18H30L6 6Z',metal,'#162232',2)+ray('M0 0L14 -14',b,4)))
  }
  if(k===1){
   const arc=`M${x0+8} ${y0+6}Q${x0+46} ${y0-19} ${x0+299} ${y0-9}T${x0+635} ${y0-2}`
   const tail=`M${x0+32} ${y0+h-9}Q${x0+194} ${y0+h+20} ${x0+359} ${y0+h}T${x0+633} ${y0+h-7}`
   rail+=ray(arc,a,8,.17)+ray(arc,metal,3.1)+line(arc,'#fff',4)+ray(tail,b,7,.19)+ray(tail,b,2.4)+line(tail,a,4)
   rail+=g(x,y,wrap('wcOrbit',`<ellipse rx="${size*.49}" ry="${size*.31}" fill="none" stroke="${a}" stroke-width="2.5" stroke-dasharray="12 10 46 5"/>`+circle(size*.49,0,4,b)))
   if(!wide)rail+=g(x,y+8,`<ellipse rx="184" ry="24" fill="none" stroke="${metal}" stroke-width="2.4"/>`+light(182,1,11,b)+light(-155,-14,13,a))
   over+=g(x,y,wrap('wcBurst',repeat(7,i=>`<g transform="rotate(${i*360/7})">${ray(`M0 -${size*.38}v-${size*.12}`,i%2?a:b,2.6)}</g>`)))
   over+=wrap('wcGem',hero)+wrap('wcMinor',img('gem',wide?x0+11:x-147,wide?y0+h-12:y+1,wide?43:60,19))
   over+=light(x-size*.29,y-size*.19,11,'#fff')+light(x+size*.32,y+size*.21,8,b)
  }
  if(k===2){
   const ovalBall=()=>'<ellipse cx="-8" cy="-8" rx="6" ry="3.6" fill="white" opacity=".74" transform="rotate(-28 -8 -8)"/>'
   const neck=`M${x0+9} ${y0} Q${x0+105} ${y0-13} ${x0+251} ${y0-8} T${x0+628} ${y0-5}`
   const lace=`M${x0+26} ${y0+h-7} Q${x0+72} ${y0+h+19} ${x0+273} ${y0+h-2} T${x0+614} ${y0+h-4}`
   rail+=free?ray(neck,'#a84451',12)+ray(neck,metal,8)+ray(lace,b,8)+line(lace,'#fff7e3',4):line(neck,'#fffdf3',4)+line(lace,b,5)
   if(!wide){
    rail+=g(x,y+size*.25,repeat(7,j=>g((j-3)*37,j%2?3:10,circle(0,0,21+j%2*4,j%2?a:b)+circle(-3,-3,16+j%2*4,'#ffd5b8',.32)+ovalBall())))
    over+=wrap('wcMinor',img('charm',x-110,y+5,55,-10))+wrap('wcMinor',img('charm',x+95,y-2,43,35))
   }else rail+=circle(x,y,size*.404,b)+circle(x,y,size*.374,'#ffeac3')
   const stitches=`<path d="${lace}" fill="none" stroke="#6f342b" stroke-width="7" opacity=".77"/><path d="${lace}" fill="none" stroke="#fff0d6" stroke-width="3.3" stroke-linecap="round" stroke-dasharray="8 8"/>`
   rail+=stitches
   over+=g(x,y,wrap('wcSoft',img(t?.id==='pet'?'charm':'poppet',0,0,t?.id==='pet'?size*.78:size*1.12)))+wrap('wcCandy',img('charm',x0+620,y0+9,43,18))
   over+=light(x-size*.4,y-size*.22,10,'#fff4c4')+light(x+size*.34,y+size*.28,9)
  }
  if(k===3){
   const bevel=`M${x0} ${y0+high}l${high} -${high}h${640-high*2}l${high} ${high}`
   const base=`M${x0+8} ${y0+h-11}l42 14h166l28 7h143l38 -7h165l26 -14`
   rail+=ray(bevel,'#3b210a',11)+ray(bevel,metal,6)+line(bevel,'#ffffe0',3)+ray(base,'#5c3206',9)+ray(base,metal,5)+line(base,a,5)
   if(!wide){
    rail+=g(x,y+18,[-1,1].map(s=>`<g transform="scale(${s} 1)">`+p('M8 41L47 0L156 18L194 8L175 25L192 42L94 28L64 53Z','#1e3165',metal,3)+ray('M52 10L143 24',a,3)+repeat(7,i=>`<ellipse cx="${59+i*10}" cy="${3-i*4}" rx="4.2" ry="11.2" transform="rotate(29 ${59+i*10} ${3-i*4})" fill="${metal}"/>`)+'</g>').join(''))
   }else rail+=circle(x,y,size*.426,'#121939')+`<circle cx="${x}" cy="${y}" r="${size*.421}" stroke="${metal}" fill="none" stroke-width="3"/>`
   over+=wrap('wcTrophy',hero)+wrap('wcMinor',img('seal',x0+618,y0+7,42,13))
   over+=light(x-size*.25,y-size*.32,11)+light(x+size*.32,y+size*.17,8,a)
  }
  return {w,h:H,x:x0,y:y0,s:1,body:rail+g(x0,y0,inner)+over}
 }

 function assemble(c,d,t,layout,id,mini,a,b){
  const k=n(c.world),profile=mx.props(c),h=layout.h
  const frame=atlas60.frame(t.id)||t.id==='cameraSkin'
  const cx={...c,world:k,color:a,primary:a,panel:safeColour(c.panel),ink:safeColour(c.ink)}
  const still=mini||profile.intensity==='Off'||c.motion==='None'
  const idle=!still&&profile.idle==='On',fire=!still&&!!d.n&&!d.album?.suppress&&(!d.album||!!d.album.unlock)
  const entry=!still&&(t.id==='rule'||!d.n&&!d.album?.verified)
  const state=`data-3d="${names[k]}" data-wc-scene="${frame?'stage':h<263?'line':'board'}" data-wc-idle="${+idle}" data-wc-cue="${+fire}" data-wc-entry="${+entry}" data-wc-mode="${still?'Off':profile.intensity}" style="--speedWC:${profile.pace==='Fast'?.76:profile.pace==='Slow'?1.34:1}"`
  if(frame){
   // Preserve the webcam aperture and full-screen effect at exact original scale.
   const box=t.id==='cameraSkin',size=box?Math.min(82,h*.24):Math.min(119,h*.194), z=size*.55
   const pattern=`M${z*1.9} 10H249L264 19H376L391 10H${640-1.9*z}`
   const bit=img(art[k],z,z,size)
   const edge=img(trinkets[k],640-z*.61,z*.65,size*.62)
   const top=box?ray(pattern,a,5,.76)+line(pattern,b,3):''
   const flag=wrap(['wcUnit','wcGem','wcSoft','wcTrophy','wcConsole'][k],bit)
   return {...layout,content:`<g ${state}>${layout.content}${top}${flag}${wrap('wcMinor',edge)}</g>`}
  }
  const mount=k===4?handheld(cx,id,h,layout.content,a):wing(cx,id,h,layout.content,a,b,t)
  const z=640/mount.w
  const box=layout.box&&[(mount.x+layout.box[0])*z,(mount.y+layout.box[1])*z,layout.box[2]*z]
  return {box,h:mount.h*z,content:`<g ${state} transform="scale(${z})">${mount.body}</g>`}
 }
 function alert(r,e,source,pic,tokens){
  let c=palette(source)
  const id='worldCast'+(++serial),a=c.primary,b=c.accent
  const label=e.event==='Gift'?`${giftBook.byID(e.gift)?.name||e.gift||'Gift'} ×${e.amount||1}`:e.event==='Follow'?'New follower':e.event==='Subscriber'?'New subscriber':e.event
  const cc={...c,ink:c.ink,world:n(c.world),panel:c.secondary,color:c.primary,pack:6,font:c.font}
  const logo=c.logo!=='Off'&&safeLogo(creator.identity?.logo)
  const profile=c.viewerFace==='On'&&e.event!=='Countdown'&&!!e.user
  const family=gxFonts[c.font]||gxFonts.Sans, h1=tokens(c.head,e)||label, msg=tokens(r.message||'',e)
  const icon=!!pic,ls=+c.logoSize,margin=c.edge.shape==='Pill'?70:35
  const gap=ls+18, x=margin+(logo&&c.logo==='Left'?gap:0)+(icon?89:0)+(profile?88:0)
  const w=640-x-margin-(logo&&c.logo==='Right'?gap:0)
  const fit=(s,y,size,tone,bold=700,align='start')=>gxText({...cc,weight:Number(bold)},family,esc,align==='middle'?x+w/2:x,y,s,size,tone,align,w,bold,'')
  const L=rows(msg,gxPictures.wrap(c,w),family,28,4)
  const h=Math.max(136,85+c.size+L.length*34),yc=h/2
  const centered=c.world===3||c.world===2,align=centered?'middle':'start'
  const image=(url,x,w,cls='')=>`<image ${cls} href="${esc(url)}" x="${x}" y="${yc-w/2}" width="${w}" height="${w}" preserveAspectRatio="xMidYMid meet"/>`
  let body=g(4,2,surface(cc,632,h-4,id+'P',a,b))
  if(logo)body+=image(logo,c.logo==='Right'?640-margin-ls:margin,ls)
  if(icon)body+=image(pic,x-88,77)
  if(profile)body+=broadcast71.face(c,0,e.user,x-(icon?89:0)-49,yc,69,a,b)
  const tone=legible(a,c.secondary)?a:c.ink
  const caption=c.world===2?label:String(label||'Event').toUpperCase()
  body+=wrap('castText',fit(caption,37,23,tone,700,align)+fit(h1,44+c.size,c.size,c.ink,c.weight,align)+L.map((s,i)=>fit(s,81+c.size+i*34,28,c.ink,600,align)).join(''))
  return frameAlert(cc,body,h,id,a,b)
 }
 function frameAlert(c,body,h,id,a,b){
  const three=c.pack===6
  const pad=edges.pad(c.edge),mat=three?assemble(c,{n:1},{id:'rule',kind:'alert'},{h,content:body},id,false,a,b):{h,content:body}
  const w=640+pad*2,H=mat.h+2*pad
  return {innerHeight:mat.h,inside:mat.content,h:H*640/w,svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${H}" width="${w}" height="${H}" class="castAlert cast${c.pack-1}" role="img" aria-label="${esc(names[c.world]||'Creator')} alert"><g transform="translate(${pad} ${pad})">${edges.wrap(c.edge,mat.content)}</g></svg>`}
 }
 function rows(str,w,f,z,limit){
  const ctx=gxMeasure;ctx.font='600 '+z+'px '+f
  const out=[]
  for(const word of String(str).trim().split(/\s+/).filter(Boolean)){
   if(!out.length)out.push('')
   let i=out.length-1
   const value=(out[i]+' '+word).trim()
   if(ctx.measureText(value).width>w*.94&&out[i]){
    if(i===limit-1){out[i]+='…';break}
    out.push(word)
   }else out[i]=value
  }
  return out
 }
 function legible(a,b){
  const lum=c=>safeColour(c).substring(1).match(/../g).map(v=>parseInt(v,16)/255).reduce((s,p,i)=>s+[.2126,.7152,.0722][i]*(p<.04?p/12.92:((p+.055)/1.055)**2.4),0)
  const l=lum(a),r=lum(b);return (Math.max(l,r)+.05)/(Math.min(l,r)+.05)>4.1
 }
 let serial=0

const css=`
[data-3d] .wcBurst{opacity:0}
[data-3d] .wcRefresh{opacity:0}
[data-3d] :is(.wcUnit,.wcCoverL,.wcCoverR,.wcRotor,.wcCandy,.wcMinor,.wcTrophy,.wcGem,.wcOrbit,.wcSoft,.wcConsole,.wcGleam,.wcReadout,.wcPixel,.wcLock,.wcData,.wcClick,.wcBurst){transform-box:fill-box;transform-origin:50% 50%}
@media(prefers-reduced-motion:no-preference){
 @keyframes wcLockIn{from{transform:translateX(-18px) scaleX(.36);opacity:.32}72%{transform:translateX(1.3px) scaleX(1.012)}}
 @keyframes wcSlideIn{from{transform:translateX(19px) scaleX(.48);opacity:.4}68%{transform:translateX(-1px) scaleX(1.01)}}
 @keyframes wcExo{0%,22%,100%{transform:none}34%,48%{transform:translate(2%,-3%) rotate(2.4deg)}61%{transform:translateY(-1.7%)}}
 @keyframes wcWave{0%,100%{opacity:1}46%{opacity:.36}}
 @keyframes wcCircuit{0%,63%,100%{opacity:.22}68%,76%{opacity:.98}82%,94%{opacity:.4}}
 @keyframes wcConstellation{0%,100%{opacity:.34;stroke-dashoffset:0}45%{opacity:.88;stroke-dashoffset:7}}
 @keyframes wcStitches{0%,100%{opacity:.36}46%{opacity:.9}}
 @keyframes wcLustre{0%,64%,100%{opacity:.18;stroke-width:1.5}78%{opacity:.9;stroke-width:3.4}}
 @keyframes wcOrbit{to{transform:rotate(360deg)}}
 @keyframes wcCrystalline{0%,100%{transform:translateY(3%) rotate(-4deg)}51%{transform:translateY(-4%) rotate(4deg)}}
 @keyframes wcPop{0%,100%{transform:translateY(0) rotate(0)}28%{transform:translateY(-3%) rotate(-4deg)}55%{transform:translateY(1%) rotate(0)}74%{transform:translateY(-3%) rotate(4deg)}}
 @keyframes wcCharm{0%,100%{transform:rotate(-10deg) translateY(2%)}54%{transform:rotate(10deg) translateY(-6%)}}
 @keyframes wcGlint{0%,100%{transform:rotate(-10deg) scale(.4);opacity:.29}55%{transform:rotate(32deg) scale(1.03);opacity:1}}
 @keyframes wcQueen{0%,36%,100%{transform:none}64%{transform:translateY(-3%) rotate(3deg)}}
 @keyframes wcDisplay{0%{transform:translateY(0);opacity:0}10%{opacity:1}63%,100%{transform:translateY(var(--drop100,155px));opacity:0}}
 @keyframes wcPixel{25%{transform:translateX(10%)}50%{transform:translate(15%,-11%)}76%{transform:translate(0,3%)}}
 @keyframes wcBloom{0%{transform:scale(.35);opacity:.94}53%{opacity:.79}to{transform:scale(1.36);opacity:0}}
 @keyframes wcSqueeze{0%{transform:none}24%{transform:scale(1.08,.87)}62%{transform:scale(.97,1.03) translateY(-4%)}86%{transform:scale(1.03,.98)}}
 @keyframes wcSpark{0%{transform:rotate(-28deg) scale(.73);opacity:.3}57%{transform:rotate(6deg) scale(1.05);opacity:1}}
 @keyframes wcAward{0%{transform:translateY(18%) scale(.78);opacity:.15}65%{transform:translateY(-4%) scale(1.035);opacity:1}}
 @keyframes wcDrive{0%{transform:perspective(1260px) rotateX(-19deg) rotateY(19deg) rotateZ(-7deg) translateY(6%) scale(.79)}67%{transform:perspective(1260px) rotateX(1deg) rotateY(-2deg) rotateZ(.5deg) scale(.981)}100%{transform:perspective(1260px) rotateX(0) rotateY(0) rotateZ(0) scale(1)}}
 @keyframes wcBoot{0%{transform:scaleY(.1);opacity:.12}60%{transform:scaleY(.12);opacity:.47}85%{transform:scaleY(1);opacity:1}}
 @keyframes wcPixelAck{0%,100%{transform:none}32%{transform:translateY(4%) scale(.92)}58%{transform:translateY(-3%) scale(1.03)}}
 [data-wc-scene="stage"][data-wc-cue="1"] .wcConsole image{animation:wcPixelAck calc(.41s * var(--speedWC)) steps(6,end)}
 @keyframes wcDigit{0%,100%{transform:none}50%{transform:translateY(-1.4%);opacity:.82}}
 @keyframes wcTap{0%{opacity:.05}60%{opacity:.92;transform:scale(.84)}100%{opacity:.4}}
 [data-wc-idle="1"] .wcUnit{animation:wcExo calc(5s * var(--speedWC)) ease-in-out infinite}
 [data-3d=EXO][data-wc-idle="1"] .wcPulse path{stroke-dasharray:2 1 2 1 2 16;animation:wcCircuit calc(3.3s * var(--speedWC)) steps(6,end) infinite}
 [data-3d=NOVA][data-wc-idle="1"] .wcPulse path{stroke-dasharray:.5 7;animation:wcConstellation calc(7s * var(--speedWC)) ease-in-out infinite}
 [data-3d=POPPET][data-wc-idle="1"] .wcPulse path{stroke-dasharray:.32 3;animation:wcStitches calc(4.5s * var(--speedWC)) ease-in-out infinite}
 [data-3d=CROWN][data-wc-idle="1"] .wcPulse path{stroke-dasharray:3 7 17 28;animation:wcLustre calc(6s * var(--speedWC)) ease-in-out infinite}
 [data-wc-idle="1"] .wcRotor{animation:wcOrbit calc(16s * var(--speedWC)) linear infinite}
 [data-wc-idle="1"] .wcData,[data-wc-idle="1"] .wcPower{animation:wcWave calc(2.9s * var(--speedWC)) ease-in-out infinite}
 [data-wc-idle="1"] .wcOrbit{animation:wcOrbit calc(14s * var(--speedWC)) linear infinite}
 [data-wc-idle="1"] .wcGem{animation:wcCrystalline calc(4.6s * var(--speedWC)) ease-in-out infinite}
 [data-wc-idle="1"] .wcSoft{animation:wcPop calc(4.5s * var(--speedWC)) ease-in-out infinite}
 [data-wc-idle="1"] .wcCandy,[data-wc-idle="1"] .wcMinor{animation:wcCharm calc(3.4s * var(--speedWC)) ease-in-out infinite}
 [data-wc-idle="1"] .wcTrophy{animation:wcQueen calc(6s * var(--speedWC)) ease-in-out infinite}
 [data-wc-idle="1"] .wcGleam{animation:wcGlint calc(2.7s * var(--speedWC)) ease-in-out infinite}
 [data-wc-idle="1"] .wcRefresh{animation:wcDisplay calc(6s * var(--speedWC)) linear infinite}
 [data-wc-idle="1"] .wcPixel{animation:wcPixel calc(3.1s * var(--speedWC)) steps(3) infinite}
 [data-wc-mode="Expressive"][data-wc-entry="1"] .wcCoverL{animation:wcLockIn calc(.68s * var(--speedWC)) cubic-bezier(.17,.84,.29,1) backwards}
 [data-wc-mode="Expressive"][data-wc-entry="1"] .wcCoverR{animation:wcSlideIn calc(.68s * var(--speedWC)) cubic-bezier(.17,.84,.29,1) backwards}
 [data-wc-mode="Expressive"][data-wc-entry="1"] .wcConsole{animation:wcDrive calc(.62s * var(--speedWC)) cubic-bezier(.18,.7,.27,1) backwards}
 [data-wc-mode="Expressive"][data-wc-entry="1"][data-wc-cue="0"] .wcReadout{animation:wcBoot calc(.52s * var(--speedWC)) ease-out backwards}
 [data-wc-cue="1"] .wcRefresh{animation-duration:calc(2.8s * var(--speedWC))}
 [data-wc-cue="1"] .wcReadout{animation:wcDigit calc(.24s * var(--speedWC)) steps(4)}
 [data-wc-cue="1"] .wcClick{animation:wcTap calc(.32s * var(--speedWC)) steps(4)}
 [data-wc-cue="1"] .wcBurst{animation:wcBloom calc(.62s * var(--speedWC)) cubic-bezier(.2,.7,.2,1) backwards}
 [data-wc-cue="1"] .wcLock,[data-wc-cue="1"] .wcUnit image{animation:wcLockIn calc(.43s * var(--speedWC)) ease backwards}
 [data-3d] image[data-piece]{transform-origin:center;transform-box:fill-box}
 [data-wc-cue="1"] .wcGem image{animation:wcSpark calc(.55s * var(--speedWC)) ease-out backwards}
 [data-wc-cue="1"] .wcSoft image{animation:wcSqueeze calc(.6s * var(--speedWC)) ease backwards}
 [data-wc-cue="1"] .wcTrophy image{animation:wcAward calc(.61s * var(--speedWC)) ease-out backwards}
 :is(.thumb,.skinPicker,.shot71,#rxMini,.adjusting) [data-3d] *{animation:none!important}
}
@media(prefers-reduced-motion:reduce){[data-3d] *{animation:none!important;transition:none!important}}
`
 // Share the immutable baked models between visible tiles. URLs are confined to
 // the browse surface. Placed layers, tests and files keep the baked image.
 const tileURL=new Map()
 let rendered
 function tile(markup){
  if((!markup?.includes('data-3d=')&&!markup?.includes('data-inlay='))||typeof URL.createObjectURL!=='function')return markup
  if(!rendered)rendered=new Set(Object.values(gxHardware))
  return markup.replace(/data:image\/webp;base64,[A-Za-z0-9+/=]+/g,s=>{
   if(!rendered.has(s))return s
   if(tileURL.has(s))return tileURL.get(s)
   try{
    const bytes=Uint8Array.from(atob(s.slice(s.indexOf(',')+1)),x=>x.charCodeAt(0))
    const link=URL.createObjectURL(new Blob([bytes],{type:'image/webp'}))
    tileURL.set(s,link);return link
   }catch{return s}
  })
 }
 addEventListener('pagehide',e=>{if(!e.persisted){for(const link of tileURL.values())URL.revokeObjectURL(link);tileURL.clear()}})
 const sheet=document.createElement('style')
 sheet.textContent=css;document.head.appendChild(sheet)
 return {names,base,accent,palette,options,badge,surface,assemble,alert,frameAlert,css,rows,legible,openStage,tile}
})()
