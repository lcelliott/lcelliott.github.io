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
   wrap('wcRefresh',Array.from({length:3},(_,i)=>square(x0+612+i*8,y0-2.8,5,2.4,'#ecff88',.3,.85)).join(''))+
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
  const pad=edges.pad(c.edge),mat=three?assemble(c,{n:1},{id:'rule',kind:'alert'},{h,content:body},id,false,a,b):c.pack===7?gxArena.assemble(c,{n:1},{id:'rule',kind:'alert'},{h,content:body},id,false,a,b):{h,content:body}
  const w=640+pad*2,H=mat.h+2*pad
  return {innerHeight:mat.h,inside:mat.content,h:H*640/w,svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${H}" width="${w}" height="${H}" class="castAlert cast${c.pack-1}" role="img" aria-label="${esc(c.pack===7?gxArena.names[c.arena]:names[c.world]||'Creator')} alert"><g transform="translate(${pad} ${pad})">${edges.wrap(c.edge,mat.content)}</g></svg>`}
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
 @keyframes wcConstellation{0%,100%{opacity:.42}45%{opacity:.84}}
 @keyframes wcStitches{0%,100%{opacity:.36}46%{opacity:.9}}
 @keyframes wcLustre{0%,64%,100%{opacity:.18;stroke-width:1.5}78%{opacity:.9;stroke-width:3.4}}
 @keyframes wcOrbit{to{transform:rotate(360deg)}}
 @keyframes wcCrystalline{0%,100%{transform:translateY(3%) rotate(-4deg)}51%{transform:translateY(-4%) rotate(4deg)}}
 @keyframes wcPop{0%,100%{transform:translateY(0) rotate(0)}28%{transform:translateY(-3%) rotate(-4deg)}55%{transform:translateY(1%) rotate(0)}74%{transform:translateY(-3%) rotate(4deg)}}
 @keyframes wcCharm{0%,100%{transform:rotate(-10deg) translateY(2%)}54%{transform:rotate(10deg) translateY(-6%)}}
 @keyframes wcGlint{0%,100%{transform:rotate(-10deg) scale(.4);opacity:.29}55%{transform:rotate(32deg) scale(1.03);opacity:1}}
 @keyframes wcQueen{0%,36%,100%{transform:none}64%{transform:translateY(-3%) rotate(3deg)}}
 @keyframes wcDisplay{0%,56%,100%{opacity:.28}65%,78%{opacity:1}}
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
/* Original games collection. World and archive indices stay in their original order.
   A rank here is an optional community label. No game service, rating or prize. */
const gxArena=(()=>{
 'use strict'
 const names=['Field Kit','Prism Duel','Match Day','Pop Rush','High Orbit','Pit Lane']
 const colors=[
  ['#e4f272','#f8f7e6','#242826','Chakra Petch',700],
  ['#3af2d3','#f8fafc','#111832','Space Grotesk',700],
  ['#b85712','#16201e','#ece4d1','Barlow Condensed',700],
  ['#ff61b4','#fff7d4','#311961','Nunito',900],
  ['#c1a0ff','#f1f5ff','#121331','Outfit',700],
  ['#ff6b39','#f9fdff','#0c1e2d','Barlow Condensed',700]
 ]
 const accent=['#fb9953','#ff8d9c','#257063','#f9ef55','#64e8fc','#43d9fc']
 const base=colors[0],id=x=>Number.isInteger(x)&&x>=0&&x<names.length?x:0
 function palette(c){
  const i=id(c.arena),skin=colors[i],out={...c,arena:i}
  const manual=k=>Array.isArray(c.manual)&&c.manual.includes(k)
  const k=c.primary?'primary':'color',paper=c.primary?'secondary':'panel'
  if(!c.branded&&!c.manualHighlight&&!manual(k)&&(c[k]===base[0]||!c[k]))out[k]=skin[0]
  if(!(c.branded&&c.primary)&&!c.panelOverride&&!manual(paper)&&(c[paper]===base[2]||!c[paper]))out[paper]=skin[2]
  if(!c.manualInk&&!manual('ink')&&(c.ink===base[1]||!c.ink))out.ink=skin[1]
  if(!c.keepFont&&!manual('font')&&c.font===base[3])out.font=skin[3]
  if(!c.branded&&!manual('accent')&&(!c.accent||c.accent===accent[0]))out.accent=accent[i]
  return out
 }
 const options=(v,action,label='Game style')=>`<label class="petal25">${label}<select aria-label="${label}" onchange="${action}">${names.map((name,j)=>`<option value="${j}" ${id(v)===j?'selected':''}>${name}</option>`).join('')}</select></label>`
 const g=(x,y,body,z=1)=>`<g transform="translate(${x} ${y}) scale(${z})">${body}</g>`
 const cl=(name,body)=>`<g class="${name}">${body}</g>`
 const rep=(n,fn)=>Array.from({length:n},(_,k)=>fn(k)).join('')
 const poly=(d,f,opacity=1,pen='none',w=0)=>`<path d="${d}" fill="${f}" stroke="${pen}" stroke-width="${w}" stroke-linejoin="round" opacity="${opacity}"/>`
 const line=(d,c,k=2,t=1)=>poly(d,'none',t,c,k)
 const dot=(x,y,r,f,t=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" opacity="${t}"/>`
 const box=(x,y,w,h,f,r=0,t=1)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" rx="${r}" fill="${f}" opacity="${t}"/>`
 const grad=(key,col,x=0)=>`<linearGradient id="${key}" x2="${x}" y2="1">${col.map((s,i)=>`<stop offset="${i/(col.length-1)}" stop-color="${s}"/>`).join('')}</linearGradient>`
 const star='M0-22Q3-4 19 0Q3 4 0 22Q-3 4-19 0Q-3-4 0-22Z'
 function rune(i,a,b,ink,base){
  switch(i){
  case 0:return poly('M-23-26H15L24-17V18L15 26H-23Z',base,1,ink,2)+
    poly('M-16-13H-9V13H-16ZM-4-13H3V13H-4ZM8-13H16V3H8Z',a)+cl('kitLed148',box(8,7,8,6,b))
  case 1:return poly('M-28 17L-14-19L23-26L7-9L-4-6Z',a)+cl('prismWing148',poly('M-18 25L16-9L28-11L12 18Z',b))+poly('M-23 1L-14-19L23-26L-9-14Z',ink,.63)
  case 2:return poly('M-25-22Q0-31 25-22V5Q20 18 0 28Q-20 18-25 5Z',ink)+
    poly('M-19-18V4Q-12 16 0 21V-20Z',base)+poly('M3-20V19Q18 9 19 3V-18Z',b)+cl('matchPin148',g(2,-1,poly(star,a,1,base,1.6),.73))
  case 3:return poly('M-28-5L-11-12L-8-26L6-16L23-22L20-7L30 5L12 11L7 26L-10 15L-24 20L-21 6Z',b,1,ink,3)+
    cl('popFlip148',poly('M-2-17L11-17L3-5H14L-7 18L-3 4H-14Z',base))
  case 4:return dot(0,0,18,a)+poly('M-17-4Q5-2 10-15A18 18 0 0 1-17-4Z',b)+
    cl('orbitPin148',line('M-12-12C-36-9-32 2-6 7S32 12 28 5Q27 2 19 1',ink,3)+dot(23,-18,4,b))
  case 5:return poly('M-28 19L-8-19H4L-17 19ZM0 19L20-19H30L10 19Z',a)+
    cl('pitFlag148',poly('M-14 19L6-19H17L-3 19Z',b))+line('M-26 25H15',ink,3,.8)
  }
 }
 function badge(c,x,y,size){
  return g(x,y,rune(id(c.arena),c.color||c.primary,c.accent||accent[id(c.arena)],c.ink,c.panel||c.secondary),size/68)
 }
 function outline(i,w,h,e){
  if(e.shape!=='Theme')return edges.path(e,w-5,h-5,2.5,2.5)
  let x=w-3,y=h-3,r=Math.min(h*.23,w*.065,22),d=Math.min(h*.21,w*.04,19)
  switch(i){
  case 0:return `M3 ${r}L${r} 3H${w*.49}l5 4h${w*.21}l5-4H${x-5}l5 5V${y-r}L${x-r} ${y}H8l-5-5Z`
  case 1:return `M3 ${r*1.45}L${r*2.1} 3H${x-r*1.1}L${x} ${r}V${y*.77}L${x-1.8*r} ${y}H${r+.4}L3 ${y-r}Z`
  case 2:return `M3 8Q3 3 8 3H${x-5}Q${x} 3 ${x} 8V${h/2-6}q-10 6 0 12V${y-5}Q${x} ${y} ${x-5} ${y}H8Q3 ${y} 3 ${y-5}V${h/2+6}q10-6 0-12Z`
  case 3:return `M3 ${r*1.3}Q3 5 ${1.5*r} 5L${x-1.8*r} 3Q${x} 3 ${x} ${1.25*r}L${x-2} ${y-1.25*r}Q${x-2} ${y-5} ${x-1.5*r} ${y-4}L${1.2*r} ${y}Q4 ${y} 4 ${y-r}Z`
  case 4:return edges.path({...e,shape:'Soft',radius:Math.min(56,w*.12,h*.49)},w-6,h-6,3,3)
  default:return `M3 ${y-3}L${d+3} 7Q${d+4} 3 ${d+10} 3H${x-3}L${x} 7L${x-d} ${y-5}L${x-d-4} ${y}H7Z`
  }
 }

 // Keep each treatment inside its own punched, folded, ticket or shell silhouette.
 function surface(c,w,h,uid,a,b,quiet=false){
  if(!(w>11&&h>11))return ''
  const i=id(c.arena),edge=edges.clean(c.edge),paper=safeColour(c.panel||c.secondary),ink=safeColour(c.ink)
  const mix=finish140.notice.mix,clear=outline(i,w,h,edge),mask=uid+'clipGame',key=uid+'film'
  const gradient=(colors,angle)=>grad(key,colors,angle)
  const woven=gxTexture(c,w,h,uid+'thread',a,b)
  const fade=quiet||w<190||h<46
  const u=Math.min(1,w/300,h/78), X=w-3,Y=h-3
  const plate=poly(clear,paper)
  let material='',texture='',fit=''
  const mesh=(motif,n=13)=>`<defs><pattern id="${uid}stitch" width="${n}" height="${n}" patternUnits="userSpaceOnUse">${motif}</pattern></defs>`
  const pin=(x,y,z=1)=>g(x,y,dot(0,0,4,'#100f12',.84)+line('M-2 1L2-1',ink,1,.5),z)
  if(!i){
   // Die-cut fabric tag. Offset stitches, rivet slots, a two-colour tally patch.
   material=gradient([mix(paper,ink,.074),paper,mix(paper,'#060b05',.23)],.12)
   texture=mesh(line('M-1 2L2-1M0 7L7 0M5 9L9 5',ink,.8,.05),7)+box(0,0,w,h,'url(#'+uid+'stitch)')
   fit=box(0,0,11*u,h,a)+box(w-9*u,0,10*u,h,ink,0,.17)+poly(`M0 ${h*.8}H${w*.27}L${w*.29} ${h}H0Z`,ink,.022)
   if(!fade){
    fit+=`<path d="M22 9H${X-26}M14 ${Y-6}H${X-58}" stroke="${ink}" stroke-opacity=".4" stroke-width="1.5" stroke-dasharray="6 5"/>`+pin(20,18,u)+pin(w-18,15,u)
    fit+=g(w-76,Y-8,box(0,-2,43,11,paper)+rep(4,k=>g(10*k,0,cl('kitLed148 k'+k,box(0,0,7,6,k<3?a:b,1)))),u)
   }
  }else if(i===1){
   // Asymmetric split fins. Light lives inside the folded underside only.
   material=gradient([mix(paper,a,.11),paper,mix(paper,b,.088)],1)
   texture=poly(`M${w*.62} 0H${w}V${h*.8}L${w*.36} ${h}L${w*.6} ${h*.34}Z`,ink,.029)+poly(`M0 ${h*.46}L${w*.36} 0H0Z`,a,.052)
   fit=poly(`M0 0H${w*.25}L${w*.21} 9H39L8 36L3 ${h*.6}Z`,a)+poly(`M${w} ${h}H${w*.51}L${w*.54} ${h-10}H${w-52}L${w} ${h*.58}Z`,b)
   if(!fade)fit+=cl('prismWing148',poly(`M${w} 0h-89l13 9h38l38 35Z`,ink,.79))+line(`M16 ${Y-24}l21 15h${w*.18}`,b,2.5,.66)
  }else if(i===2){
   // Printed match ticket with a stub and register marks.
   material=gradient([mix(paper,'#ffffff',.14),paper,mix(paper,b,.055)],.55)
   texture=mesh(dot(2,2,1,ink,.064),11)+box(0,0,w,h,'url(#'+uid+'stitch)')
   fit=box(4,0,(fade?5:10)*u,h,a)+box(X-7*u,0,8*u,h,b)
   if(!fade)fit+=line(`M21 10H${w-32}M21 ${h-10}H${w-32}`,ink,1.6,.48)+g(w-25,h-10,rep(9,k=>box(-k*4,0,k%3?1:2.8,6,ink)),u)+cl('matchPin148',box(w*.53,5,w*.09,6,b))
  }else if(i===3){
   // Two offset die cuts and a screen-printed halftone, no gameplay imagery.
   material=gradient([mix(paper,a,.15),paper,mix(paper,'#050223',.16)],.48)
   texture=mesh(dot(2,2,1.6,ink,.052)+dot(7,7,1.6,ink,.052),10)+poly(`M0 0H${w*.42}L${w*.19} ${h}H0ZM${w*.82} 0H${w}V${h}H${w*.63}Z`,'url(#'+uid+'stitch)')
   fit=poly(`M-5 41L36 -8L${w*.44} -8L${w*.35} 9L24 12L6 ${h*.98}H-9Z`,a)+poly(`M${w+3} ${h-47}L${w-34} ${h-11}L${w*.37} ${h-6}L${w*.3} ${h+3}H${w+3}Z`,b)
   if(!fade)fit+=g(w-22,16,cl('popFlip148',poly(star,b)+g(-37,-5,poly(star,ink),.48)),u*.44)+line(`M20 ${Y-11}l8 6L${w*.21} ${Y-9}`,ink,2.4,.68)
  }else if(i===4){
   // Atmospheric limb and a small moon pinned to the edge of the sphere.
   material=gradient([mix(paper,b,.14),paper,paper,mix(paper,a,.17)],.19)
   texture=`<ellipse cx="${w*.76}" cy="${h*2}" rx="${w*.68}" ry="${h*1.65}" fill="${a}" fill-opacity=".065" stroke="${ink}" stroke-opacity=".12" stroke-width="1.7"/>`
   fit=line(`M-5 ${h*.6}Q6 -7 ${w*.48} 7M${w*.4} ${Y}Q${w} ${Y} ${w+7} ${h*.6}`,b,2.6,.75)+line(`M0 ${h*.73}Q7 0 ${w*.33} 4`,ink,1.7,.7)
   if(!fade)fit+=g(w*.73,10,cl('moonPin148',dot(0,0,4,a)+dot(14,0,2,b)+dot(25,0,1.5,b)),u)
  }else{
   // Motorsport nose with a dipped cockpit, rubber trim and a timing bank.
   material=gradient([mix(paper,ink,.11),paper,paper,mix(paper,b,.09)],.1)
   texture=mesh(line('M1 2H6M6 7H11',ink,2,.04),11)+box(0,0,w,h,'url(#'+uid+'stitch)')+poly(`M0 0L${w} ${h*.62}V0Z`,ink,.035)
   fit=poly(`M0 0H${w*.48}l-12 11H31L12 ${h}H0Z`,a)+poly(`M${w} ${h}H${w-125}l12-10h79L${w-14} 0H${w}Z`,b)
   if(!fade)fit+=g(w-118,7,rep(6,k=>g(k*11,0,cl('pitFlag148 k'+k,poly('M-2 7L2 0H10L6 7Z',k<2?ink:k<4?b:a)))),u)
  }
  const stroke=edges.rim(edge,clear)||line(clear,[ink,a,ink,ink,a,b][i],i===3?4:i===2?2:1.7,i===3?.89:i===2?.81:.74)
  return `<defs>${material}<clipPath id="${mask}">${poly(clear,'black')}</clipPath></defs>${plate}<g clip-path="url(#${mask})">${box(0,0,w,h,'url(#'+key+')')}${fade?'':texture}${woven}${fit}</g>${stroke}`
 }

 function inset(i,x,y,width,height,key,letter,a,b,base,ink){
  const sx=width/76, sy=height/76
  const tag=cl('crest148',rune(i,a,b,ink,base))
  if(i===0){
   const h=Math.max(34,height),k=width*.67
   let field=poly(`M7 2H${width-4}V${h-11}l-9 8H10L2 ${h-11}V12Z`,base,1,ink,1.3)
   field+=rep(3,j=>cl('kitLed148 k'+j,box(12+11*j,h-13,8,5,j===2?b:a,1)))
   field+=line(`M12 10H${k}M12 14H${k}`,ink,1.25,.48)
   return g(x,y,cl('kitBoot148',field+g(width/2,h/2,tag,Math.min(.68,sy*.72))))
  }
  if(i===1){
   const path=`M-25-33H7L29-20L20 20L-22 32L-29 17Z`
   return g(x+width/2,y+height/2,cl('prismBoot148',poly('M-14 35L27 23L32-8L37 23Z',b)+poly(path,base,1,a,2)+g(1,0,tag,.76)),sx)
  }
  if(i===2){
   const strip=poly('M-27-33H27V32L0 22L-27 32Z',ink,1,base,2)+poly('M-22-26H22V25L0 17L-22 25Z',base)+box(-25,-33,50,6,b)
   return g(x+width/2,y+height/2,cl('matchBoot148',strip+g(0,-2,tag,.68)),sx)
  }
  if(i===3){
   const shape='M-33-15L-23-34L7-29L24-34L32-12L26-6L35 6L19 25L2 33L-25 29L-32 8L-28 4Z'
   return g(x+width/2,y+height/2,cl('popBoot148',poly(shape,a,1,ink,4)+g(0,-1,tag,.94)),sx*.89)
  }
  if(i===4){
   const el=`<ellipse rx="35" ry="14" fill="none" stroke="${a}" stroke-width="2.3" transform="rotate(-39)"/>`
   return g(x+width/2,y+height/2,cl('orbitBoot148',dot(0,0,29,base)+el+
    `<circle cx="0" cy="0" r="29" stroke="${b}" stroke-width="1.3" fill="none"/>`+
    g(0,0,tag,.72)+cl('orbitRun148',dot(26,-17,3.6,ink))),sx)
  }
  return g(x+width/2,y+height/2,cl('pitBoot148',poly('M-30 26L-12-25H34L18 26Z',base,1,b,2)+
   poly('M-37 26L-21-25H-14L-30 26Z',a)+g(2,0,tag,.74)),sx)
 }
 function score(i,w,h,a,b,paper){
  const u=Math.min(1,h/54),U=w-2
  switch(i){
  case 0:return poly(`M2 0H${U-8}l8 8V${h}H10l-8-9Z`,a)
   +rep(3,j=>box(6,h*.22+j*h*.19,7*u,h*.13,paper,1,.82))
   +line(`M${U-9} 10v${h-19}`,paper,1.6,.4)
  case 1:return poly(`M0 ${h}L13 0H${U}L${U-13} ${h}Z`,a)
   +poly(`M${w-15} ${h}L${w} ${h-27}V${h-16}Z`,b)
  case 2:return box(1,1,w-2,h-2,a,3)+line(`M7 ${h-6}H${U-5}M7 6H${U-5}`,paper,1.6,.63)
    +dot(4,h/2,5,paper)+dot(w-5,h/2,5,paper)
  case 3:return poly(`M0 8L${w*.18} 2H${U-23}L${U} 6V${h-6}L${U-18} ${h}H21L3 ${h-3}Z`,a)
   +g(8,12,cl('popFlip148',poly(star,b)),.41)
  case 4:return box(1,1,w-2,h-2,a,h/2)+dot(w-14,h/2,6,paper)+dot(w-16,h/2-1,3,b)
  default:return poly(`M1 ${h}L13 0H${U-4}L${U-15} ${h}Z`,a)
   +poly(`M${w-11} ${h}L${w} 2V20L${w-7} ${h}Z`,b)
  }
 }

 const escutcheons=[
  'M-45-51H35L55-33V36L43 52H-33L-55 37V-35Z',
  'M0-63L60-22L49 32L7 61L-59 26L-50-29Z',
  'M-53-49Q-46-56 0-56Q46-56 53-49V4Q53 39 0 62Q-53 39-53 4Z',
  'M-58 19L-49-2L-57-32L-27-38L-12-59L14-50L47-53L52-24L61-2L54 19L51 46L23 47L3 61L-21 51L-50 45Z',
  'M59 0A59 59 0 1 1-59 0A59 59 0 1 1 59 0Z',
  'M-40-51H57L52-28L58-20L44 29L32 38L26 54H-48L-54 41L-43 2L-56-4Z']
 // Each surround is built from the same material as its corresponding surface.
 // Put it behind the gem or gift, never over the media or number.
 function herald(i,wide,a,b,shell,fg){
  const metal=finish140.notice.mix(shell,fg,.35)
  const twin=h=>h+'<g transform="scale(-1 1)">'+h+'</g>'
  const tube=(d,f)=>poly(d,f,1,shell,2.3)
  if(wide){
   return twin([
    tube('M31-22H91V6H76V21H59L52 27H35Z',a)+line('M53-13H84M55-6H84M56 1H74',shell,3),
    tube('M33-15L94-36L79 4L60 8L45 24Z',a)+tube('M42 16L77 8L49 31Z',b)+poly('M61-11L91-31L78-3Z',fg,.64),
    tube('M30-19Q51-13 88-25L80-3L94 14L53 24L26 18Z',b)+poly('M37-3L85-16L80-3L86 5L59 14Z',shell)+line('M48 16L83 10',a,3),
    tube('M23-21L59-18L87-28L76-1L94-5L79 13L59 15L65 33L42 20Z',b)+poly('M46-14L76-21L64-6L77-5L57 7L43 1Z',a),
    line('M33-10Q114-53 91-10Q76 15 31 26',b,5)+line('M46 29Q80 19 91 6',fg,1.8)+dot(81,1,6,a),
    tube('M24-12H41L51-25H98L87-10H56L50-4H90L79 10H53L44 23H23Z',a)+poly('M65-21H92L86-14H60ZM65 0H82L77 6H59Z',fg),
   ][i])
  }
  // Outer diameter < 136 so the title and gift name retain their own rows.
  const plates=[
   line('M38 44L60 23V-27L47-40H33',shell,13)+line('M38 44L60 23V-27L47-40H33',a,4)+rep(3,j=>box(55,8-j*13,10,7,j===2?b:metal,1)),
   tube('M12 51L58-14L68-25L59 16Z',a)+tube('M32 42L53 22L62 24Z',b)+poly('M60-12L67-21L58 14Z',fg),
   line('M0 51Q64 45 55-33',b,3)+rep(5,j=>g(0,-3,poly('M43 25Q58 20 57 6Q49 9 43 25Z',j%2?a:b)+poly('M46 25L63 13Q66 22 46 25Z',b),1,j*19-50)),
   tube('M27-30L56-41L52-18L66-11L46 19L44 5L28 18L39-9Z',b)+poly('M39-21L54-35L47-13L61-9L48-4L40 8L42-14Z',a)+g(56,26,poly(star,fg),.42),
   line('M8 44Q69 37 61-11Q60-33 40-44',a,2.4)+dot(61,4,4.4,b)+line('M59-27Q53-49 6-54',fg,1.3),
   rep(3,j=>g(55-j*5,j*19-22,poly('M-9 15L-4 1L14-10L10 3Z',j?j===2?fg:b:a)))
  ]
  return twin(plates[i])
 }

 function compose(c,d,t,layout,key,mini,a,b){
  const i=id(c.arena),profile=mx.props(c),h=layout.h,raw=layout.content
  const still=mini||profile.intensity==='Off'||c.motion==='None'
  const summon=!still&&(!d.n&&!d.album?.verified||t.id==='rule')
  const event=!still&&(!!d.n||t.id==='rule')&&!d.album?.suppress&&(!d.album||!!d.album.unlock)
  const rest=!still&&profile.idle==='On',v=profile.intensity==='Subtle'?.5:1
  const frame=atlas60.frame(t.id)||t.id==='cameraSkin'
  const mode=t.id==='rule'?'rule':frame?'scene':t.kind==='goal'||t.kind==='timer'?'meter':h>300?'board':'strip'
  const state=`data-arena="${i}" data-game-layout="${mode}" data-game-idle="${+rest}" data-game-cue="${+event}" data-game-on="${+summon}" style="--force148:${v}"`
  let ink=c.ink,base=c.panel||c.secondary
  const composed=()=>({...layout,content:`<g ${state}><g class="payload148">${raw}</g></g>`})
  // Large lists and medals carry their own shaped supports. Don't shrink the
  // entire graphic to add a second crest off to one side. The original jar
  // already has an inset emblem on the mouth.
  if(t.kind==='prize'||t.kind==='jar'||t.id==='randomRank'||t.id==='giftAlert'||
      t.id==='league'||t.id==='place'||(!frame&&h>=296&&raw.includes('clipGame')))return composed()
  if(frame){
   const w=Math.min(72,h*.18),y=t.id==='cameraSkin'?3:9
   const crest=t.id==='giftCinema'||t.id==='spotShow'?'':inset(i,i===1||i===3?632-w:8,y,w,w,key,t.kind,a,b,base,ink)
   return {...layout,content:`<g ${state}>${raw}${crest}</g>`}
  }
  const startLeft=i===0||i===4||i===5
  const big=mode==='board'||mode==='scene',foot=mode==='meter'
  const w=Math.min([58,68,60,74,66,74][i],Math.max(27,h*.83))
  const lift=foot&&i===2?9:i===1?8:0
  const sw=w+[6,6,2,0,4,1][i],W=640+sw
  const x=startLeft?sw:0, y=lift
  const markX=startLeft?1:W-w-1
  const markY=Math.max(1,Math.min(h-w-1, big?10:lift+(h-w)/2))
  let mount=inset(i,markX,markY,w,i===0?Math.max(35,Math.min(106,h-3)):w,key,t.kind,a,b,base,ink)
  if(i===0&&!big)mount=inset(0,1,Math.max(1,(h-Math.min(108,h))/2),w,Math.max(35,Math.min(106,h-3)),key,t.kind,a,b,base,ink)
  // Lock the short mark to the surface with a small underlay, behind
  // the content and clipped visually by the plate itself.
  const cy=Math.round(h/2+lift),flat=mode==='meter'||mode==='strip'
  let join=''
  if(flat&&raw.includes('clipGame')){
   const tip=Math.min(17,h*.16),span=Math.round(w*.52)
   const inset=i===4?48:34
   join=g(startLeft?sw:640,cy,`<g transform="scale(${startLeft?1:-1} 1)">${
     poly(`M-${span} -${tip} H${inset} L${inset} ${tip} H-${span}Z`,base,1,i===2?ink:b,1.45)+
     (i===4?dot(-3,0,3.5,b):i===0?line('M-6 -5H10M-6 5H10',a,2):i===5?line('M-3 8L3-8M5 8L11-8',a,3):line('M-6 0H2',i===1?a:b,4))
    }</g>`)
  }
  const active=`<g class="payload148">${raw}</g>`
  const z=640/W,box=layout.box&&[(x+layout.box[0])*z,(y+layout.box[1])*z,layout.box[2]*z]
  return {box,h:Math.max(h+2*lift,39)*z,content:`<g ${state} transform="scale(${z})">${join}${g(x,y,active)}${mount}</g>`}
 }
 let serial=0
 function alert(r,e,source,pic,tokens){
  const c=palette(source),i=id(c.arena),a=c.primary,b=c.accent,key='gameCard'+(++serial)
  const cfg={...c,pack:7,color:a,panel:c.secondary},face=c.viewerFace==='On'&&e.event!=='Countdown'&&!!e.user
  const mark=c.logo!=='Off'&&safeLogo(creator.identity?.logo)
  const token=e.event==='Follow'?'New follower':e.event==='Gift'?(giftBook.byID(e.gift)?.name||e.gift||'Gift')+' ×'+(e.amount||1):e.event==='Subscribe'?'New subscriber':e.event==='Like'?'Likes':e.event==='Share'?'New share':e.event==='Countdown'||r.acts?.includes(4)?'Countdown':e.event==='Join'?'Joined':'Chat'
  const edge=c.edge.shape==='Pill'?72:i===4?48:36,lw=mark?+c.logoSize+15:0,il=pic?84:0
  const aw=face?(c.faceSize==='Compact'?61:c.faceSize==='Large'?87:73):0
  const x=edge+(mark&&c.logo==='Left'?lw:0)+il+(face?aw+15:0)
  const space=640-x-edge-(mark&&c.logo==='Right'?lw:0)
  const font=gxFonts[c.font]||gxFonts.Sans,user=tokens(c.head,e,r)||token
  const body=gxWorld.rows(tokens(r.message||'',e,r),gxPictures.wrap(c,space),font,28,4)
  const h=Math.max(146,84+c.size+34*body.length),center=h/2
  const align=(i===3||i===4)?'middle':'start',left=align==='middle'?x+space/2:x
  const text=(s,y,z,color,weight=700,extra='')=>gxText({...cfg,weight},font,esc,left,y,s,z,color,align,space,weight,extra)
  const image=(url,left,w)=>`<image href="${esc(url)}" x="${left}" y="${center-w/2}" width="${w}" height="${w}" preserveAspectRatio="xMidYMid meet"/>`
  let panel=g(5,3,surface(cfg,630,h-6,key,a,b))
  if(mark)panel+=image(mark,c.logo==='Left'?edge:640-edge-c.logoSize,c.logoSize)
  if(face)panel+=broadcast71.face(c,0,e.user,x-il-15-aw/2,center,aw,a,b)
  if(pic)panel+=image(pic,x-il,il-9)
  const highlight=finish140.notice.readable(a,c.secondary)
  const top=i===3?token:token.toUpperCase()
  panel+=cl('castText',text(top,40,23,highlight)+text(user,47+c.size,c.size,c.ink,c.weight,i===5?'font-style="italic"':'')+body.map((s,j)=>text(s,83+c.size+j*34,28,c.ink,600)).join(''))
  return gxWorld.frameAlert(cfg,panel,h,key,a,b)
 }

 const css=`
[data-landing148] .badgeFace148{transform-origin:50% 50%;transform-box:fill-box}
@media(prefers-reduced-motion:no-preference){
 @keyframes orient148{
  0%{opacity:0;transform:rotate(-18deg) scale(.26,.78)}
  36%{opacity:1;transform:rotate(3deg) scale(1.08,1.04)}
  67%{transform:rotate(-1.2deg) scale(.97)}
  100%{transform:scale(1)}
 }
 @keyframes elevate148{0%{opacity:0;transform:translateY(8px) scale(.6)}64%{opacity:1;transform:translateY(-1px) scale(1.12)}}
 @keyframes wing148{0%{opacity:.1;transform:scale(.26,.88)}70%{transform:scale(1.054,1.01)}}
 @keyframes pin148{0%{opacity:0;transform:scale(.08)}66%{transform:scale(1.16)}}
 [data-landing148=land] :is(.stars148,.folds148,.pins148){transform-origin:center;transform-box:fill-box}
 [data-landing148=land] .folds148{animation:wing148 calc(.46s * var(--pace60,1)) cubic-bezier(.19,.75,.2,1) calc(.12s * var(--pace60,1)) both}
 [data-landing148=land] .stars148{animation:elevate148 calc(.38s * var(--pace60,1)) ease-out calc(.31s * var(--pace60,1)) both}
 [data-landing148=land] .pins148{animation:pin148 calc(.19s * var(--pace60,1)) ease-out calc(var(--mark148,.3s) * var(--pace60,1)) both}
 @keyframes settle148{0%{opacity:.33;transform:scale(.92)}}
 @keyframes tip148{0%,32%,100%{transform:rotate(0deg)}48%{transform:rotate(1.8deg)}68%{transform:rotate(-1deg)}}
 [data-landing148=land] .badgeFace148{animation:orient148 calc(.67s * var(--pace60,1)) cubic-bezier(.23,.7,.26,1) both}
 [data-landing148=soft] .badgeFace148{animation:settle148 .28s ease-out}
 [data-landing148=rest] .badgeFace148{animation:tip148 5s ease-in-out infinite}
}
[data-arena] :is(.kitLed148,.prismWing148,.matchPin148,.popFlip148,.orbitPin148,.moonPin148,.pitFlag148,.crest148,.kitBoot148,.prismBoot148,.matchBoot148,.popBoot148,.orbitBoot148,.pitBoot148){transform-origin:50% 50%;transform-box:fill-box}
@media(prefers-reduced-motion:no-preference){
 @keyframes latch148{from{opacity:.1;transform:translateY(-8px) scaleY(.75)}65%{transform:translateY(1px)}}
 @keyframes prism148{from{transform:translate(-7px,5px) scale(.72);opacity:0}80%{transform:translate(.6px,-.7px)}}
 @keyframes match148{from{opacity:.48;transform:scaleY(.74) rotate(3deg)}65%{transform:scaleY(1.028)}}
 @keyframes pick148{from{opacity:.42;transform:scale(.54) rotate(-11deg)}56%{transform:scale(1.045) rotate(2.8deg)}82%{transform:rotate(-1deg)}}
 @keyframes lift148{from{opacity:0;transform:translateY(9px) rotate(-26deg)}70%{transform:translateY(-1px) rotate(2deg)}}
 @keyframes drive148{from{opacity:.19;transform:translateX(-8px) skewX(-14deg)}76%{transform:translateX(.8px) skewX(1deg)}}
 @keyframes confirm148{0%,100%{opacity:.82}9%,21%{opacity:1}63%,88%{opacity:.3}}
 @keyframes refold148{0%,100%{transform:translate(0,0)}50%{transform:translate(1.5px,-1.6px)}}
 @keyframes cheers148{0%,35%,100%{transform:rotate(0)}49%{transform:rotate(-4deg)}74%{transform:rotate(3deg)}}
 @keyframes offbeat148{0%,100%{transform:scale(1) rotate(0)}41%{transform:scale(.93) rotate(-5deg)}59%{transform:scale(1.055) rotate(3deg)}}
 @keyframes suns148{0%,100%{transform:rotate(0)}48%{transform:rotate(-11deg)}}
 @keyframes planet148{to{transform:rotate(360deg)}}
 @keyframes warm148{0%,100%{opacity:.59}42%{opacity:1}}
 @keyframes rev148{0%,100%{opacity:.93}25%,48%{opacity:.47}}
 @keyframes cheer148{0%{transform:scale(.87)}53%{transform:scale(1.046)}}
 :is([data-game-on="1"],[data-game-cue="1"]) .kitBoot148{animation:latch148 .36s cubic-bezier(.19,1,.26,1) both}
 :is([data-game-on="1"],[data-game-cue="1"]) .prismBoot148{animation:prism148 .41s ease-out both}
 :is([data-game-on="1"],[data-game-cue="1"]) .matchBoot148{animation:match148 .37s ease-out both}
 :is([data-game-on="1"],[data-game-cue="1"]) .popBoot148{animation:pick148 .48s ease-out both}
 :is([data-game-on="1"],[data-game-cue="1"]) .orbitBoot148{animation:lift148 .56s ease-out both}
 :is([data-game-on="1"],[data-game-cue="1"]) .pitBoot148{animation:drive148 .31s ease-out both}
 [data-game-cue="1"] .crest148{animation:cheer148 .44s .06s ease-out both}
 [data-game-idle="1"] .kitLed148{animation:confirm148 4s ease-in-out infinite}
 [data-game-idle="1"] .prismWing148{animation:refold148 4.6s ease-in-out infinite}
 [data-game-idle="1"] .matchPin148{animation:cheers148 5.7s ease-in-out infinite}
 [data-game-idle="1"] .popFlip148{animation:offbeat148 3.6s ease-in-out infinite}
 [data-game-idle="1"] .orbitPin148{animation:suns148 5.2s ease-in-out infinite}
 [data-game-idle="1"] .orbitRun148{animation:planet148 14s linear infinite;transform-origin:0 0;transform-box:view-box}
 [data-game-idle="1"] .moonPin148{animation:warm148 4.8s ease-in-out infinite}
 [data-game-idle="1"] .pitFlag148{animation:rev148 2.8s ease-in-out infinite}
 [data-game-idle="1"] .k1{animation-delay:-.18s}
 [data-game-idle="1"] .k2{animation-delay:-.36s}
 [data-game-idle="1"] .k3{animation-delay:-.54s}
 [data-game-idle="1"] .k4{animation-delay:-.72s}
 [data-game-idle="1"] .k5{animation-delay:-.9s}
 [data-mx=Subtle] [data-arena] .crest148{animation-name:warm148;animation-duration:.42s}
 [data-mx=Subtle] [data-arena] .orbitRun148{animation-duration:24s}
}
`
 return {escutcheons,herald,names,id,base,accent,palette,options,score,surface,badge,assemble:compose,alert,css}
})()

// Rank Reveal. The existing randomRank preset stores titles and relative odds.
// Event IDs are opaque and never printed. Only a rehearsal can call this adapter.
const gxLadder=(()=>{
 'use strict'
 const names=['Custom titles',...gxArena.names]
 const ladders=[
  ['Sparrow','Comet','Pulsar','Quasar','Supernova'],
  ['Scout','Ranger','Signal Chief','Night Watch','Pathfinder','Ghost Unit'],
  ['Slate','Prism','Vector','Chroma','Refraction','Zenith'],
  ['Bronze','Silver','Gold','Platinum','First Team','Hall of Fame'],
  ['Spark','Jumper','Booster','Blaster','Stardust','Sky Legend'],
  ['Cadet','Pilot','Commander','Sky Captain','Solar Ace','Nova Prime'],
  ['Rookie','Driver','Contender','Pacesetter','Pole Star','Circuit Legend']
 ]
 const odds=['50, 24, 16, 8, 2','40, 27, 17, 10, 5, 1','36, 29, 19, 9, 5, 2','41, 29, 17, 8, 4, 1','35, 27, 20, 10, 5, 3','44, 24, 16, 9, 5, 2','39, 26, 19, 10, 5, 1']
 function fields(sel,num,str){
  sel('ladder148','Community ladder',names)
  sel('join148','Trigger',['Test only','On follow'])
  num('hold148','Show for · seconds',5,2,12)
  str('list','Custom titles · comma-separated',ladders[0].join(', '),100)
  odds.forEach((total,i)=>str(i?'weights148_'+i:'odds','Weights · one per title',total,48))
 }
 const index=f=>Math.max(0,names.indexOf(f.ladder148))
 const oddsKey=f=>index(f)?'weights148_'+index(f):'odds'
 function titles(f){
  const l=index(f)
  if(l)return ladders[l]
  const list=atlas60.listOf(f.list)
  return list.length>=2?list:ladders[0]
 }
 function parsed(s,n){
  const count=String(s||'').split(',').map(x=>x.trim())
  return count.length===n&&count.every(x=>/^\d{1,5}$/.test(x))&&count.some(x=>+x>0)?count.map(Number):null
 }
 function chances(f){
  const n=titles(f).length
  return parsed(f[oddsKey(f)],n)||parsed(odds[index(f)],n)||Array(n).fill(1)
 }
 function view(f,x){
  return x.key==='list'?!index(f):x.key==='odds'||x.key.startsWith('weights148_')?x.key===oddsKey(f):true
 }
 // Stable cosmetic draw from the ID allocated once at event intake. No prize or account rating.
 function choose(f,key){
  let mix=2166136261
  for(let ch of key)mix=Math.imul(mix^ch.charCodeAt(0),16777619)
  mix=Math.imul(mix^(mix>>>16),0x45d9f3b);mix=Math.imul(mix^(mix>>>16),0x45d9f3b)
  const w=chances(f),total=w.reduce((s,n)=>s+n,0)
  let cursor=(((mix^(mix>>>16))>>>0)/4294967296)*total
  for(let i=0;i<w.length;i++)if((cursor-=w[i])<0)return i
  for(let i=w.length-1;i>=0;i--)if(w[i]>0)return i
  return 0
 }
 function init(f,d){
  d.titles=titles(f);d.rank148=Math.max(0,chances(f).findIndex(x=>x>0));d.badge=d.titles[d.rank148];d.processed148=[]
 }
 function take(c,d,e,exact=-1){
  const f=atlas60.pref(c)
  const reject=note=>{d.note=note;return false}
  if(c.privateCheck93||e?.origin!=='local preview')return reject('This preview accepts local samples only.')
  if(e.event!=='Follow')return reject('Rank Reveal only responds to follows.')
  if(e.fromBench&&f.join148!=='On follow')return reject('Test only. Choose On follow to try a follow from the simulator.')
  const id=e.id
  if(typeof id!=='string'||!id||id.length>160)return reject('A unique test event is required.')
  if(!Array.isArray(d.processed148))d.processed148=[]
  if(d.processed148.includes(id))return reject('That follow has already received a rank.')
  const i=exact===-1?choose(f,id):exact,items=titles(f)
  if(!Number.isInteger(i)||i<0||i>=items.length)return reject('Select an available rank.')
  d.processed148.push(id)
  if(d.processed148.length>512)d.processed148.shift()
  d.n++;d.titles=items;d.rank148=i;d.badge=items[i]
  d.person=Array.from(String(e.user||f.alias||'Nova').trim()).slice(0,24).join('')||'Nova'
  d.previous=d.value;d.success=false
  d.note='Rehearsal · '+(exact===-1?'Random draw':'Tier preview')+' · '+d.person+' / '+d.badge
  return true
 }
 function trial(c,d,exact=-1,key=crypto.randomUUID()){
  return take(c,d,{origin:'local preview',event:'Follow',id:key},exact)
 }
 function play(c,d,e){
  if(e)take(c,d,{...e,origin:e===lastSynthetic?'local preview':'unverified',fromBench:true})
  else trial(c,d)
  return true
 }
 function preview(n){
  if(widgetConfig?.type!=='randomRank'||!widgetData)return
  if(trial(widgetConfig,widgetData,n))paintWidget()
  if($('widgetNotice'))$('widgetNotice').textContent=widgetData.note
 }
 function reset(){
  if(widgetConfig?.type!=='randomRank')return
  const key=oddsKey(atlas60.pref(widgetConfig))
  const el=document.querySelector('[data-setting="'+key+'"]')
  if(!el)return
  const f=atlas60.pref(widgetConfig),n=titles(f).length
  el.value=parsed(odds[index(f)],n)?odds[index(f)]:Array(n).fill(1).join(', ')
  atlas60.edit(el)
 }
 function controls(f){
  const w=chances(f),sum=w.reduce((n,x)=>n+x,0)
  const pct=k=>!k?'Off':k/sum<.0005?'<0.1%':(Math.round(1000*k/sum)/10)+'%'
  return `<div class="atlasTry rankTry148"><div><b>Test a community rank</b><small>Tap a badge to preview it. Weights control the random draw only. Cosmetic titles, with no game rating or prize.</small></div>
   <div class="rankShelf148">${titles(f).map((s,i)=>`<button type="button" data-pick148="${i}" onclick="gxLadder.preview(${i})" aria-label="Preview ${esc(s)} · ${esc(pct(w[i]))}"><svg viewBox="-93 -93 186 186" aria-hidden="true">${insignia(index(f),i,'view148_'+i)}</svg><strong>${esc(s)}</strong><small>${esc(pct(w[i]))}</small></button>`).join('')}</div>
   <div class="row"><button type="button" onclick="gxLadder.preview(-1)">Test random</button><button type="button" onclick="gxLadder.reset()">Reset weights</button></div>
   <small>${f.join148==='On follow'?'Follow trigger saved with this overlay. The verified feed is unavailable.':'Opt in under Trigger to respond to a new follow.'} Live links stay empty during tests.</small></div>`
 }
 // Normalised origin centred badge, maximum extent 88 on either axis.
 function insignia(family,tier,sid){
  const p=family||5,r=strong=>['#bc805b','#c8d6e2','#ffcb51','#87edf3','#c197ff','#ff8375'][strong]
  const tone=r(tier),accent=['','#dffe87','#00e9ce','#ff9752','#ffee66','#7fc3ff','#a6fff0'][p]
  const bg=['','#212e30','#28294b','#28332d','#3c1759','#18193e','#152033'][p],dark='#080f1a',white='#fffdf2'
  const key='rk148'+sid,g=(x,y,u,z=1,a=0)=>`<g transform="translate(${x} ${y}) scale(${z}) rotate(${a})">${u}</g>`
  const path=(d,v,stroke='none',w=0)=>`<path d="${d}" fill="${v}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`
  const mirror=u=>u+'<g transform="scale(-1 1)">'+u+'</g>'
  const round=(x,y,n,z)=>`<circle cx="${x}" cy="${y}" r="${n}" fill="${z}"/>`
  const rep=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('')
  const strip=(id,s,x)=>`<linearGradient id="${key+id}" x2="${x}" y2="1">${s.map((color,j)=>`<stop offset="${j/(s.length-1)}" stop-color="${color}"/>`).join('')}</linearGradient>`
  const border='url(#'+key+'foil)',core='url(#'+key+'tint)'
  const defs='<defs>'+strip('foil',[white,tone,white,tone,tone],.44)+strip('tint',[tone,white,tone,accent],1)+'</defs>'
  const paths=[
   '',
   'M-49-28L-20-47H20L49-28V13L34 37L0 53L-34 37L-49 13Z',
   'M-13-51L49-32L42 8L7 51L-51 14L-41-20Z',
   'M-49-41Q0-54 49-41V3Q46 31 0 52Q-46 31-49 3Z',
   'M-45 0Q-59-35-26-34Q-5-62 17-40Q51-53 46-10Q61 19 34 26Q20 60-3 45Q-39 55-38 25Q-61 21-45 0Z',
   'M0-49A49 49 0 1 1 0 49A49 49 0 1 1 0-49Z',
   'M-35-41H54L45-17L53-11L28 31L-4 47L-53 23L-43 0L-51-6Z'
  ]
  const trim=tier>=2?mirror(path(['',
   'M47-25H69L63 11L45 24Z','M45-16L74-35L66 8L40 25Z',
   'M42-5Q64-17 65-38Q80-2 44 18Z','M43 6L55-32L70-14L60 1L76 8L51 28Z',
   'M42-26A60 60 0 0 1 51 36L45 16Z','M45-33H75L66-19H45ZM45-14H64L56-1H42Z'][p],border,dark,4)):''
  const wings=tier>=3?mirror(path(['','M48 7L75-3L61 30L27 43Z','M44 20L79-3L50 38L26 34Z','M39 16Q71 21 77-2Q68 34 26 37Z',
   'M42 27L78 15L65 40L28 34Z','M45 16L78-10L55 39L28 41Z','M40 6H72L55 28L20 34Z'][p],core,dark,4)):''
  const rim=tier>=4?mirror(path('M-20-38L25-70L27-53L49-66L40-25Z',border,dark,3)):''
  const flare=path('M0-15Q2-2 12 0Q2 3 0 15Q-2 2-12 0Q-2-2 0-15Z',white,dark,1)
  const halo=tier===5?g(0,-61,path('M0-20L15-3L0 16L-15-3Z',core,dark,3)+g(0,-3,flare,.8))+mirror(g(66,-42,flare,.78)):''
  const tile=path(paths[p],bg,dark,13)+path(paths[p],bg,border,6)+(tier===0?'':g(0,0,path(paths[p],'none',tone,2),.87))
  const icon=[
   '',
   path('M-25-12H-14V13H-25ZM-6-25H6V13H-6ZM14-10H25V13H14Z',core)+path('M-24 18H24V24H-24Z',accent),
   path('M-29 9L-16-17L22-28L-2-10L-12 8Z',core)+path('M-14 23L11-6L27-10L12 15Z',tone)+path('M-20 15H-11L-17 22Z',accent),
   path('M-30-22H30L25-8Q23 11 6 12V20H16V25H-16V20H-6V12Q-23 11-25-8Z',border)+path('M-13-6L-4-8L0-18L5-8L14-6L6 0L9 8L0 4L-9 8L-6 0Z',bg),
   path('M-26-11L-13-6L-6-25L6-14L18-23L15-5L29 1L15 11L12 26L-4 15L-20 21L-14 6Z',core)+path('M-10-5L5-12L0-2L12-4L-6 12L-3 2Z',bg),
   round(0,0,20,core)+path('M-17-10Q-11-14-10-18Q-21-11-15 2Q-11 12 5 9L-4-2Z',tone)+path('M-22-4C-72 40 60 2 28-10L25-11','none',accent,4)+round(23,-24,5,white),
   path('M-31 17L-8-19H4L-15 17ZM-9 17L12-19H22L7 4H20L9 17Z',core)+path('M-22-18H-14L-21-7H-30Z',accent)
  ][p]
  const bars=rep(tier+1,j=>g((j-tier/2)*10.6,48-(p===5?0:4),`<g class="pins148" style="--mark148:${.24+.045*j}s">${path('M-4 0L0-7L4 0L0 7Z',white,dark,1.8)}</g>`))
  const clasp=(x,y)=>'<g class="'+x+'">'+y+'</g>'
  const badge=defs+(halo||rim?clasp('stars148',halo+rim):'')+(trim||wings?clasp('folds148',trim+wings):'')+tile+g(0,-3,icon,.98)+bars
  return `<g class="badgeFace148" data-insignia="${p}" data-prestige="${tier+1}">${badge}</g>`
 }
 function draw(c,d,t,u,h){
  const {sid,bed,group,a,b,ink,paper,line,contrast}=u
  const {f,person,write,tag,mid,ringInk,fire,run}=h
  const i=index(f),names=titles(f),s=c.pack===7?gxArena.id(c.arena):0
  const tier=Math.max(0,Math.min(names.length-1,Number.isInteger(d.rank148)?d.rank148:names.indexOf(d.badge)))
  const uName=names[tier],title=c.label&&c.label!=='Welcome rank'&&c.label!=='Community rank'?c.label:''
  const label=title?'Community rank · '+title:'Community rank'
  const mode=broadcast71.chosen(c)
  const hue=contrast(a,paper)>3.65?a:ringInk
  const player=f.viewerFace==='On'
  const portrait=(x,y,z)=>broadcast71.face(f,0,person,x,y,z,a,b)
  const crest=(x,y,z)=>group(x,y,z,insignia(i,tier,sid+'settled'))
  // Keep every built-in rank intact in all four layouts. The short viewer label
  // can still ellipsize with the same accessible full-name fallback as rankings.
  function insigniaText(x,y,text,z,w,align='start',col=ringInk){
   let label=tag(x,y,text,z,w,align,col)
   if(!label.includes('aria-label='))return label
   const width=gxMeasure.measureText(String(text).toUpperCase()).width
   return tag(x,y,text,Math.min(z,Math.max(19,w*119/Math.max(1,width))),w,align,col)
  }
  const rank=(x,y,z,w,align)=>insigniaText(x,y,uName,z,w,align,hue)
  const outro=(x,y,w)=>title?mid(x,y,label,29,w,ringInk):insigniaText(x,y,label,29,w,'middle')
  let html,height
  if(mode==='Ribbon medal'){
   height=315
   html=bed(30,121,580,184)+crest(320,99,1.04)
   html+=player?portrait(119,207,82)+mid(373,205,person,44,377)+rank(373,251,45,367,'middle'):mid(320,208,person,44,460)+rank(320,252,45,455,'middle')
   html+=outro(320,285,410)
  }else if(mode==='Broadcast pin'){
   height=129
   html=bed(7,6,626,117)+portrait(72,64,63)+crest(312,66,.68)
   const rect=player?[113,142]:[46,198]
   html+=tag(rect[0],50,title||'New follow',23,rect[1])+tag(rect[0],90,person,34,rect[1])
   html+=insigniaText(377,50,'Community rank',25,216)+rank(377,92,41,216)
  }else if(mode==='Honours'){
   height=208
   html=bed(48,25,580,158)+crest(119,106,1.16)+portrait(555,104,72)
   const w=player?260:346
   html+=insigniaText(235,66,label,29,w)+tag(235,113,person,47,w)+rank(235,158,44,w)
  }else{
   height=177
   html=bed(9,10,622,157)+portrait(86,87,84)+crest(536,88,.95)
   const x=player?154:68,w=player?278:364
   html+=tag(x,52,person,36,w)+rank(x,108,57,w)+insigniaText(x,144,label,28,w)
  }
  const attr=fire&&h.p.intensity!=='Subtle'?'land':fire?'soft':run?'rest':'still'
  write(height,`<g data-landing148="${attr}" data-ladder="${i}" data-rank148="${tier}">${html}</g>`)
  return true
 }
 return {fields,names,oddsKey,titles,parsed,chances,view,choose,init,trial,take,play,preview,reset,controls,draw}
})()
