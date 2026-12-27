/* Original artwork for GOATIX local overlays. All dimensions use the same 640-unit artboard as the pack renderer. */
const atlasVisuals=(()=>{
'use strict'
const css=`
@keyframes gxFirePoint60{0%{transform:translate(var(--shotX),var(--shotY)) scale(.12) rotate(-22deg);opacity:0}18%{opacity:1}73%{transform:translateY(-6px) scale(1.04) rotate(4deg)}100%{transform:none}}
@keyframes gxKick60{0%,100%{transform:none}22%{transform:translateY(7px) scale(1.08,.9)}55%{transform:translateY(-3px) scale(.97,1.03)}}
@keyframes gxSkim60{0%{stroke-dashoffset:120}100%{stroke-dashoffset:-40}}
@keyframes gxBlink60{0%,88%,96%,100%{transform:scaleY(1)}92%{transform:scaleY(.16)}}
@keyframes gxTrip60{0%,100%{transform:translate(0,1px)}49%{transform:translate(0,-7px)}}
@keyframes gxEase60{0%,100%{opacity:.55}50%{opacity:1}}
@keyframes gxSweep60{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}
@keyframes gxRoll60{0%{transform:translateY(-18px) rotate(-23deg) scale(.84)}60%{transform:translateY(3px) rotate(6deg)}100%{transform:none}}
@keyframes gxRipple60{0%{transform:scale(.7);opacity:.22}100%{transform:scale(1.12);opacity:0}}
@keyframes gxStep60{0%{transform:translateX(-22px);opacity:.2}72%{transform:translateX(2px);opacity:1}100%{transform:none}}
@keyframes gxDraw60{from{transform:scaleX(.06)}to{transform:scaleX(1)}}
@keyframes gxFlake60{0%{transform:translate(-12px,-80px);opacity:0}18%{opacity:.9}62%{transform:translate(22px,calc(var(--air60)*.6)) rotate(85deg);opacity:.85}100%{transform:translate(-15px,var(--air60)) rotate(170deg);opacity:0}}
@keyframes gxThaw60{0%{opacity:1}100%{opacity:0}}
@keyframes gxChip60{0%{transform:translateY(-154px);opacity:.25}30%{transform:translate(17px,-100px)}48%{transform:translate(-8px,-59px)}75%{transform:translateY(0);opacity:1}86%{transform:translateY(-15px)}100%{transform:none}}
@keyframes gxHit60{0%{transform:scale(.87)}45%{transform:scale(1.035)}100%{transform:none}}
@keyframes gxFire60{0%{transform:scale(.14);opacity:0}35%{opacity:1}100%{transform:scale(1);opacity:.1}}
@keyframes gxShift60{0%{transform:translateY(8px);opacity:0}100%{transform:none;opacity:1}}
.gxAt60 .cell60{transform-box:fill-box;transform-origin:center}
.gxAt60 .off60{opacity:0}
@media(prefers-reduced-motion:no-preference){
.gxAt60.running60 .cell60{animation-duration:calc(var(--sec60,4s) * var(--pace60,1));animation-iteration-count:infinite;animation-delay:var(--lag60,0s);animation-timing-function:ease-in-out}
.gxAt60.running60 .skim60{animation-name:gxSkim60;animation-timing-function:linear}
.gxAt60.running60 .eye60{animation-name:gxBlink60}
.gxAt60.running60 .wave60{animation-name:gxTrip60}
.gxAt60.running60 .dim60{animation-name:gxEase60}
.gxAt60.running60 .sway60{animation-name:gxSweep60}
.gxAt60.running60 .snow60{animation-name:gxFlake60;animation-timing-function:linear}
.gxAt60.running60 .pulse60{animation-name:gxRipple60}
.gxAt60.fired60 .firePoint60{transform-box:fill-box;transform-origin:center;animation:gxFirePoint60 calc(.71s * var(--pace60,1)) cubic-bezier(.21,.6,.25,1) var(--cue) both}
.gxAt60.fired60 .kick60{animation:gxKick60 calc(.44s * var(--pace60,1)) ease-out both}
.gxAt60.fired60 .hit60{animation:gxHit60 calc(.52s * var(--pace60,1)) cubic-bezier(.2,.75,.25,1) both}
.gxAt60.fired60 .step60{animation:gxStep60 calc(.52s * var(--pace60,1)) cubic-bezier(.2,.75,.25,1) both}
.gxAt60.fired60 .roll60{animation:gxRoll60 calc(.57s * var(--pace60,1)) ease-out both}
.gxAt60.fired60 .chip60{animation:gxChip60 calc(.88s * var(--pace60,1)) ease both}
.gxAt60.fired60 .fire60{animation:gxFire60 calc(1.5s * var(--pace60,1)) ease-out}
.gxAt60.fired60 .draw60{transform-origin:left center;animation:gxDraw60 calc(.6s * var(--pace60,1)) ease-out}
.gxAt60.fired60 .in60{animation:gxShift60 calc(.48s * var(--pace60,1)) ease-out}
}
`
function draw(c,d,t,u){
 if(gxGallery.ids.has(t.id))return gxGallery.draw(c,d,t,u)
 const {sid,tightNumber,T,unboxed,group,map,path,circle,oval,panel,line,mirror,shine,a,b,ink,paper,scoreInk,detail,bed,badgeFace,on,paint,gold,foil,cv,mv,gv,ov,C,M,G,N,R,mini,grad,luminance,contrast,emblemAt,hair}=u
 const k=t.kind,id=t.id,f=atlas60.pref(c),p=mx.props(c),run=p.idle==='On'&&p.intensity!=='Off'&&c.motion!=='None'&&!mini
 const fire=p.intensity!=='Off'&&c.motion!=='None'&&!mini&&d.n,pace={Fast:.8,Slow:1.35}[p.pace]||(+p.pace>0&&+p.pace<4?+p.pace:1)
 const pix=cv===3||mv===1||ov===1||R,angle=G||ov===3||ov===4||mv===2||mv===4
 const scale=gv===1?15:gv===2?22:gv===3?11:gv===4?30:ov===1?15:ov===2?7:ov===4?18:cv===3?20:cv===2?10:mv===1?19:0
 const colour=contrast(a,paper)>2?a:scoreInk
 const back=luminance(paper)>.6?'#141524':'#f6f9ff'
 const dark='#090e1c',white='#f9fbff',ringInk=contrast(ink,paper)>=3.5?ink:back
 const num=x=>tightNumber(Math.max(0,Number(x)||0)),head=(c.label||t.name),v=d.value,target=Math.max(1,d.target),r=Math.min(1,v/target),pct=Math.round(100*r),person=d.person||'Nova'
 const P=(key,s,n=4,i=0)=>`<g class="cell60 ${key}60" style="--sec60:${n}s;--lag60:${i}s">${s}</g>`
 const tag=(x,y,s,z=25,w=480,align='start',col=ringInk)=>T(x,y,G||mv===1||ov===4?String(s).toUpperCase():s,z,w,align,col)
 const mid=(x,y,s,z=41,w=540,col=ringInk)=>tag(x,y,s,z,w,'middle',col)
 const clear=(x,y,s,z=41,w=540,align='middle')=>unboxed(x,y,s,z,w,align)
 const stroke=(x,width=3,opacity=1)=>`stroke="${x}" stroke-width="${width}" stroke-opacity="${opacity}" stroke-linejoin="round" stroke-linecap="round"`
 const arc=(x,y,z,ratio,col,width,off=-90,fill='none')=>circle(x,y,z,fill,stroke(col,width)+` transform="rotate(${off} ${x} ${y})" pathLength="100" stroke-dasharray="${Math.max(0,Math.min(1,ratio))*100} 100"`)
 const shinePath=(s,col=white,w=2)=>P('skim',path(s,'none',stroke(col,w,.82)+' pathLength="100" stroke-dasharray="7 153"'),G?3.4:5.2)
 const lens=(x,y,z,ratio,col=a)=>circle(x,y,z,paper,stroke(back,z*.13,.16))+arc(x,y,z,ratio,col,z*.13)+P('sway',arc(x,y,z*.83,.24,detail,2,31),5)
 const tab=(x,y,w,h,col,opacity=1)=>angle?path(`M${x+9} ${y}h${w-9}l-8 ${h}H${x}z`,col,'opacity="'+opacity+'"'):panel(x,y,w,h,col,pix?0:C||ov===2?h/2:Math.min(8,h*.22),opacity)
 const strip=(y,z=90,x=8,w=624)=>bed(x,y,w,z,false)
 const cap=(s=head,x=34,w=554)=>group(x+26,41,.61,badgeFace)+clear(x+69,55,s,46,w-82,'start')
 const capValue=(y,s,w=504,z=50)=>strip(y,82)+mid(320,y+57,s,z,w)
 const pathID=sid+'mode'
 const pip=(x,y,n,q)=>map(n,i=>group(x+i*23,y,1,i===q?tab(-9,-5,18,10,a):circle(0,0,4,ringInk,'opacity=".4"')))
 const rail=(x,y,w,h,rate,steps=scale,col=a)=>{
  const z=steps&&Math.min(steps,Math.round(w/(angle?16:8))),cut=z?map(z,i=>tab(i*w/z,0,w/z-3,h,col)):tab(0,0,w,h,col)
  let ii=sid+'bar'+(++serial)
  return group(x,y,1,panel(0,0,w,h,ringInk,pix?0:h/2,.13)+`<clipPath id="${ii}"><rect width="${w*Math.min(1,Math.max(0,rate))}" height="${h}"/></clipPath><g clip-path="url(#${ii})">${cut+shinePath('M0 1H'+w,white,1.7)}</g>`)
 }
 let serial=0,defs='',html='',h=164
 const dot=(x,y,z=1,color=a)=>group(x,y,z,pix?path('M-3 -10H3V-3H10V3H3V10H-3V3H-10V-3H-3Z',color):angle?path('M0 -14L8 0L0 14L-8 0Z',color):path('M0 -14Q2 0 12 0Q1 1 0 14Q-1 2 -12 0Q-2 -1 0 -14',color))
 const gem=(x,y,z=1)=>group(x,y,z,C?path('M-19 -16Q-6 -28 0 -14Q14 -32 23 -13Q30 -1 0 23Q-33 -2 -19 -16',paint,stroke(ringInk,2,.4))+oval(-10,-11,5,3,white,.7):G?path('M-27 -8L-12 -23H14L27 -8L0 23Z',gold,stroke(dark,2))+path('M-11 -7L0 -22L12 -7L0 18Z',paint)+line('M-23 -7H23',white,2,.7):N?group(0,0,1,dot(0,0,1.7,b)+dot(0,0,.9,a)):circle(0,0,19,paper,stroke(a,3))+group(0,0,.4,badgeFace))
 const stamp=(x,y,sym,z=.9)=>group(x,y,z,tab(-30,-27,60,54,a)+group(0,0,.71,path(sym,'none',stroke(on,5))))
 const symbols={heart:'M0 21C-46 -11 -16 -36 0 -17C16 -36 46 -11 0 21Z',gift:'M-21 0H21V22H-21ZM-26 -15H26V0H-26ZM0 -15V22M0 -15C-36 -17 -8 -45 0 -15C36 -17 8 -45 0 -15',share:'M-25 21Q-24 -12 0 -12V-24L26 -4L0 17V5Q-14 4 -25 21Z',chat:'M-24 -18H24V11H-5L-19 22L-15 11H-24ZM-12 -4H12',star:'M0 -25L8 -8L26 -6L13 7L17 24L0 15L-17 24L-13 7L-26 -6L-8 -8Z',follow:'M-22 18Q-9 -5 5 18M-2 -10A7 7 0 1 1 -16 -10A7 7 0 1 1 -2 -10M7 -3H26M16 -13V7',play:'M-13 -20L21 0L-13 20Z',rise:'M-24 8L-8 -9L0 2L22 -20M4 -20H22V-1M-24 21H24',eye:'M-29 0Q0 -35 29 0Q0 35 -29 0ZM10 0A10 10 0 1 1 -10 0A10 10 0 1 1 10 0'}
 const icon=(event,x,y,z=.92)=>stamp(x,y,symbols[({Subscribe:'star',Viewers:'eye',Follow:'follow',Chat:'chat',Gift:'gift',Like:'heart',Share:'share',Join:'follow'})[event]]||symbols.rise,z)
 const crest=(x,y,z=1)=>group(x,y,z,(C?group(0,0,.87,badgeFace):G?path('M-40 -21L0 -34L40 -21L30 15L0 38L-30 15Z',paper,stroke(a,3)):circle(0,0,35,paper,stroke(a,2)))+gem(0,0,.91))
 const round=(arr,index,body)=>{
  if(!arr.length)return ''
  const at=Number(index)%arr.length;if(!run||f.rotate==='Manual'||arr.length===1)return body(arr[at],at)
  const name=pathID+'swap',len=arr.length,sec=f.period||5,q=100/len,e=Math.min(3,q*.09)
  defs+=`<style>@media(prefers-reduced-motion:no-preference){@keyframes ${name}{0%{opacity:0;transform:translateY(4px)}${e}%{opacity:1;transform:none}${q-e}%{opacity:1;transform:none}${q}%,100%{opacity:0;transform:translateY(-5px)}}.${name}{animation:${name} ${sec*len}s ease infinite;animation-delay:var(--pause60)}} </style>`
  return map(len,i=>`<g class="${name} ${i?'off60':''}" style="--pause60:${-(len-i)*sec-sec*.11}s">${body(arr[(i+at)%len],(i+at)%len)}</g>`)
 }
 const tile=(name,x,y,z,selected=false)=>{
  const f60=selected?activeMedia(c):null
  const rec=atlas60.gifts[name]
  const file=f60&&f60.blob.type.startsWith('image/')?f60:rec&&giftIcons.get(rec[0])
  if(file&&file.blob.type.startsWith('image/')){
   if(file.still)return giftImage(file,x-z/2,y-z/2,z)
   const src=file.data60||file.url
   return `<image width="${z}" height="${z}" x="${x-z/2}" y="${y-z/2}" href="${src}" preserveAspectRatio="xMidYMid meet" data-asset60="${file.publicIcon?'icon':'local'}"/>`
  }
  return group(x,y,z/100,icon(name==='Heart Me'?'Like':'Gift',0,0,1.28),0,'data-asset60="symbol"')
 }
 const write=(height,art)=>{h=height;html=art}
 const indicator=(x,y)=>P('dim',circle(x,y,6,a)+circle(x,y,10,'none',stroke(a,1,.6)),3.14)
 const dial=(x,y,w,n)=>lens(x,y,w,n)+map(24,i=>group(x,y,1,line(`M0 -${w+11}v${i%6===0?-13:-6}`,i<24*n?a:ink,i%6?2:4,i<24*n?.9:.47),15*i))
 const rendered=broadcast71.render(c,d,t,u,{k,id,f,p,run,fire,pace,pix,angle,scale,colour,back,dark,white,ringInk,num,head,v,target,r,pct,person,P,tag,mid,clear,stroke,arc,shinePath,lens,tab,strip,cap,capValue,pip,rail,dot,gem,stamp,symbols,icon,crest,round,tile,write,indicator,dial})
 if(rendered){ /* Composition wrote the art and its own intrinsic height. */ }
 else if((k==='goal'||k==='challenge')&&f.shape&&f.shape!=='Bar'||id==='downGoal'){
  const left=id==='downGoal',count=left?Math.max(0,target-v):v,frac=left?1-r:r,score=num(count)+(left?' left':' / '+num(target)),title=left?f.metric+' · '+head:head
  if(f.shape==='Dial'){
   write(412,group(320,195,1,circle(0,0,174,paper,stroke(a,2,.5))+dial(0,0,156,frac)+P('dim',group(0,-95,.52,badgeFace))+mid(0,16,Math.round(frac*100)+'%',81,216,scoreInk)+mid(0,79,score,34,218))+clear(320,400,title,38,555))
  }else if(f.shape==='Number'){
   write(142,clear(25,42,title,35,477,'start')+group(571,32,.55,badgeFace)+clear(25,115,score,59,574,'start')+hair(27,55,285))
  }else if(f.shape==='Tower'){
   write(554,group(250,245,1,tab(-34,-204,68,408,paper)+map(14,i=>tab(-25,164-27*i,50,21,i<14*frac?a:ink,i<14*frac?1:.18))+shinePath('M-28 192V-193'))+group(353,53,.8,badgeFace)+clear(312,245,num(count),66,202,'start')+clear(312,307,left?'left':'of '+num(target),33,226,'start')+clear(320,515,title,48,530))
  }else write(128,strip(9,109)+tag(54,61,title,37,293)+tag(578,61,score,37,210,'end',scoreInk)+rail(53,78,521,18,frac,f.shape==='Steps'?10:scale))
 }else if(k==='pulse'){
  const heart=pix?'M0 -107L19 -107V-130H108V-107H139V-76H159V14H139V42H114V71H83V100H51V125H24V149H-24V125H-51V100H-83V71H-114V42H-139V14H-159V-76H-139V-107H-108V-130H-19V-107H0Z':'M0 149C-43 113 -163 47 -163 -43C-163 -143 -54 -169 0 -95C54 -169 163 -143 163 -43C163 47 43 113 0 149Z'
  const fill=grad('juice',b+' '+a+' '+a)
  defs+=`<clipPath id="${pathID}"><path d="${heart}"/></clipPath>`
  const water=f.mode==='Segmented'?map(15,i=>panel(-160,131-19*i,320,15,i<15*r?fill:ink,5,i<15*r?1:.07)):panel(-165,150-300*r,330,300*r,fill,0,f.mode==='Glass'?.95:.65)+P('dim',line(`M-160 ${150-300*r}q75 -20 160 0t160 0`,white,6,.9))
  const body=path(heart,paper,stroke(a,9))+`<g clip-path="url(#${pathID})">${water}${f.mode==='Glass'?path('M-180 -150H180L-172 23Z',white,'opacity=".17"'):''}</g>`+path(heart,'none',stroke(ringInk,2,.48))+shinePath(heart,white,3)
  const meter=f.meter==='Remaining'?num(target-v):f.meter==='Percent'?pct+'%':num(v)
  const footer=f.footer==='Last contributor'?(d.n||d.hasGift?'Last · '+person:'Awaiting a gift'):head
  write(f.footer==='Hidden'?318:405,P('wave',group(320,159,1,body+group(0,-75,1,tile('Heart Me',0,0,76))+clear(0,14,meter,70,180)+clear(0,72,f.meter==='Remaining'?'to go':'/ '+num(target),36,139)),3.8)+P('dim',dot(114,128,1.6)+dot(488,236,1,b))+(f.footer==='Hidden'?'':capValue(316,footer,490,43)))
 }else if(k==='sprint'||k==='raid'){
  const raid=k==='raid',filled=raid?1-r:r
  const core=group(106,99,1,lens(0,0,70,filled)+map(6,i=>group(0,0,1,path('M-16 -48L0 -63L16 -48L0 -35Z',i<6*filled?paint:ink,'opacity="'+(i<6*filled?1:.16)+'"'),60*i))+P('wave',raid?gem(0,0,1.13):group(0,0,1,path(symbols.heart,a))))
  write(204,strip(13,172)+core+tag(200,68,raid?head+' · '+d.wave:head,39,354)+tag(201,121,raid?(d.closed?'Shield broken':num(target-v)+' HP'):num(v)+' / '+num(target),51,254,'start',scoreInk)+(raid?'':T(553,117,d.success?'Done':(atlas60.timeLeft(d)||f.seconds)+'s',35,90,'end',ringInk,'data-time60=""'))+rail(204,142,357,15,filled,raid?14:10))
 }else if(k==='boards'){
  const n=f.limit
  write(89+76*n,round(d.boards,d.focus,(rows,i)=>cap(atlas60.boardLabels[i],22,443)+pip(484,43,5,i)+(rows.length?rows.slice(0,n).map(([name,score],j)=>{
   const y=77+j*76
   return strip(y,67)+(broadcast71.face(f,j,name,78,y+31,46,a,b,j+1)||mid(78,y+46,j+1,39,50,scoreInk))+tag(132,y+46,name,j?36:42,255)+tag(563,y+47,num(score),41,146,'end',scoreInk)
  }).join(''):clear(320,150,'No scores yet',35))))
 }else if(k==='place'||k==='league'){
  const league=k==='league',progress=league?r:Math.max(0,1-d.target/Math.max(1,c.target))
  write(189,strip(7,171)+group(115,90,1,lens(0,0,57,progress)+mid(0,17,league?'+'+(d.wave-1):'#'+num(v),47,101))+tag(203,62,head,36,343)+tag(202,117,league?num(target-v)+' to promote':v<=1?'Top spot':num(d.target)+' to climb',48,364,'start',scoreInk)+rail(207,136,347,11,progress)+P('dim',dot(555,49,.8)))
 }else if(k==='badge'){
  if(id==='pointCard'){
   const level=Math.floor(v/f.every)+1,progress=v%f.every/f.every
   const rank=lens(92,87,43,progress,paint)+P('hit',mid(92,100,'L'+num(level),36,75,scoreInk))
   write(174,strip(9,156)+rank+tag(164,62,head,34,374)+P('step',tag(164,115,person,43,202))+tag(578,114,num(v)+' pts',39,180,'end',scoreInk)+rail(164,131,415,9,progress,12))
  }else if(id==='subEntry'||id==='giftEntry'){
   const sub=id==='subEntry',pennant=pix?'M-40 -61H40V25H28V40H13V54H-13V40H-28V25H-40Z':C?'M-43 -60H43V6C43 70 -43 70 -43 6Z':'M-41 -60H41V30L0 56L-41 30Z'
   const flag=group(99,82,1,path(pennant,paint,stroke(ringInk,2,.34))+path(pennant,'none',stroke(white,1,.6))+shinePath(pennant)+group(0,-10,1.03,path(symbols[sub?'star':'gift'],'none',stroke(on,4.4))))
   const wings=map(3,i=>P('dim',tab(474+i*30,48,22,7,i%2?b:a,.8-i*.13),2.4,-i*.42))
   write(168,strip(20,138)+P('roll',flag)+wings+tag(178,67,head,32,271)+P('step',tag(177,125,person,54,377,'start',scoreInk))+P('wave',dot(553,109,.91)))
  }else{
   const level=id==='subRank',badge=level?'Level '+num(v):d.badge
   const limit=level?6:4,aim=level?Math.floor(v%12/2)+1:limit
   const wings=map(limit,i=>P('dim',tab(184+i*29,123,24,8,i<aim?paint:ringInk,i<aim?.94:.18),3.5,-i*.5))
   const medal=group(100,84,1,map(2,i=>path(i?'M-19 -6L3 56L13 45L30 50L12 -16Z':'M19 -6L-3 56L-13 45L-30 50L-12 -16Z',i?b:a))+group(0,-13,1.13,level?circle(0,0,34,paper,stroke(a,5))+path(symbols.star,paint):crest(0,0,1.06)))
   write(173,strip(7,156)+P('hit',medal)+tag(177,63,head,31,364)+tag(177,111,person,42,171)+wings+P('roll',tab(363,76,205,56,a)+mid(465,115,badge,33,164,on)))
  }
 }else if(id==='subAlert'||id==='shareAlert'){
  const sub=id==='subAlert'
  const burst=map(sub?8:3,i=>sub?group(0,0,1,line('M0 -51V-62',i%2?b:a,5,.75),45*i):P('pulse',circle(0,0,41, 'none',stroke(a,2.4,.72)),2.2,-i*.73))
  const badge=group(sub?317:114,sub?69:82,1,burst+P('roll',sub?tab(-39,-36,78,72,paint)+path(symbols.star,'none',stroke(on,5.5)):icon('Share',0,0,1.1)))
  if(sub)write(213,strip(55,146)+badge+mid(320,140,head,31,411)+P('step',mid(320,184,person,42,411,scoreInk))+P('wave',dot(122,114)+dot(513,124,.8,b)))
  else write(166,strip(9,148)+badge+tag(192,68,head,34,297)+P('step',tag(192,126,person,54,367,'start',scoreInk))+P('step',map(3,i=>group(496+i*20,54,1,line('M-6 -9L4 0L-6 9',a,5,1-i*.27)))))
 }else if(id==='lastSub'||id==='lastLike'||id==='lastShare'){
  const emblem=icon(t.event,78,53,1.03)
  write(108,strip(6,96)+P('roll',emblem)+tag(125,66,head,31,202)+P('step',tag(570,70,person,44,212,'end',scoreInk)))
 }else if(k==='arena'||k==='forecast'){
  const arena=k==='arena',opp=arena&&f.teams==='Open field'?d.totals.indexOf(Math.max(...d.totals.slice(1)),1):1
  const sums=atlas60.tally(d,f),a1=sums[0],b1=sums[opp],both=Math.max(1,a1+b1),fraction=a1/both
  const right=d.contestants[opp],z=d.closed?arena?(d.tie?'DRAW':'FINAL')+' · '+d.wins.join(' – '):d.result?'Result • '+(d.result==='a'?f.left:f.right):'Locked':arena?(f.teams==='Open field'?'Leader · '+right:f.teams)+' · '+d.wins.join(' – '):'!vote a / b'
  const header=clear(32,45,head,41,310,'start')+clear(599,44,z,31,240,'end')
  if(arena&&f.teams==='Open field'){
   const high=Math.max(1,...sums),order=[0,1,2,3].sort((a,b)=>sums[b]-sums[a])
   write(358,header+order.map((i,j)=>{
    const y=61+j*72
    return strip(y,65)+mid(79,y+45,j+1,35,46,scoreInk)+tag(120,y+45,d.contestants[i],36,149)+rail(283,y+28,149,11,sums[i]/high,8,i===0?a:b)+tag(564,y+45,num(sums[i]),33,111,'end')
   }).join(''))
  }else if(arena&&f.teams==='2 v 2'){
   const plays=[0,1].map(j=>{
    const x=j?328:13
    return strip(65,196,x,296)+mid(x+149,129,num(sums[j]),64,219,scoreInk)+[j,j+2].map((i,s)=>tag(x+36,178+s*41,d.contestants[i],29,124)+tag(x+251,178+s*41,num(d.totals[i]),29,81,'end')).join('')
   }).join('')
   write(311,header+plays+panel(36,276,565,13,b,5)+panel(36,276,565*fraction,13,a,5)+P('wave',gem(36+565*fraction,282,.6)))
  }else write(226,clear(32,45,arena?head:f.query,41,323,'start')+clear(599,44,z,31,232,'end')+strip(61,151)+tag(55,114,f.left,33,182)+tag(574,114,right,33,178,'end')+mid(319,139,num(a1)+'   :   '+num(b1),55,174,scoreInk)+panel(53,159,522,17,b,6)+panel(53,159,522*fraction,17,a,6)+P('wave',gem(53+522*fraction,166,.72)))
 }else if(k==='summit'){
  write(159,strip(17,131)+P('wave',group(92,79,1.18,path('M-32 17L-39 -24L-13 -10L0 -37L17 -10L40 -24L33 17Z',gold,stroke(paper,2))+line('M-29 25H29',a,5)+gem(0,-1,.46)))+tag(173,62,d.closed?'Time up':head,30,242)+tag(173,122,d.n?person:'!claim',47,247,'start',scoreInk)+T(553,105,d.closed?'Held':(atlas60.timeLeft(d)||f.seconds)+'s',55,118,'end',ringInk,'data-time60=""'))
 }else if(k==='pitch'||k==='queue'||k==='requests'){
  const lines=k==='pitch'?d.ideas.map(([v,s],j)=>[(j+1)+'. '+v,s]):k==='queue'?d.queue.map((v,j)=>[v,'#'+(j+1)]):d.tracks
  const first=k==='queue'?d.current?'Up · '+d.current:head:k==='pitch'&&d.closed?'Voting closed':head
  const mode=k==='pitch'?'!pick 1–4':k==='queue'?lines.length+' / '+Math.min(50,c.target):'Queue'
  const n=k==='pitch'?4:3
  write(91+73*n,cap(first,25,381)+clear(590,51,mode,33,166,'end')+(lines.length?lines.slice(0,n).map(([s,x],j)=>{
   const y=j*73+75
   return strip(y,63)+group(62,y+32,.51,k==='requests'?path(symbols.play,a):dot(0,0,1.5))+tag(101,y+45,s,39,k==='requests'?262:345)+tag(569,y+44,x,37,k==='requests'?176:93,'end',scoreInk)
  }).join(''):capValue(90,k==='queue'?'!join to play':'No titles queued',442,38)))
 }else if(k==='survivor'){
  write(256,cap(head)+strip(84,154)+map(8,i=>group(91+64*i,144,.85,i<d.roster.length?tab(-30,-27,60,54,a)+mid(0,11,d.roster[i].slice(0,2).toUpperCase(),30,44,on):circle(0,0,25,'none',stroke(ink,2,.3))))+mid(320,212,d.roster.length===1?'Last • '+d.roster[0]:d.roster.length+' remain'+(d.departed?'   /   Out · '+d.departed:''),38,491,scoreInk))
 }else if(k==='roll'){
  const dots=[[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]][Math.max(1,Math.min(6,v|0))]
  const die=path('M-104 -74L9 -126L108 -74V65L-3 116L-104 65Z',paint,stroke(ink,4))+path('M-103 -74L0 -25L107 -74L9 -126Z',b)+path('M-104 -73L0 -24V115L-104 65Z',paper,'opacity=".7"')+map(3,i=>oval(26+i*27,2-i*10+i*27,8,11,white))+oval(0,-75,13,7,white)+panel(-80,-49,158,147,paper,24)+dots.map(i=>circle(-47+i%3*45,-19+Math.floor(i/3)*43,13,a,stroke(ringInk,2,.42))).join('')
  write(433,P('roll',group(320,155,1.13,die,-7))+clear(320,341,head,40,520)+clear(320,403,person+' · '+v,61,545))
 }else if(k==='word'||k==='chain'||k==='odd'){
  if(k==='chain'){
   const last=d.chain.at(-1),letter=last.at(-1),hint=d.chain.slice(-4,-1).join('  ·  ')||head
   write(183,strip(14,154)+tag(49,68,hint,31,359)+P('step',tag(49,136,last,60,361,'start',scoreInk))+lens(507,87,50,.82)+mid(507,105,letter,58,61))
  }else if(k==='odd'){
   write(295,cap(d.closed?d.question[2]:head)+map(2,n=>{
    const y=75+n*101
    return strip(y,91)+map(2,j=>{
     const i=n*2+j,x=52+j*259,active=d.chosen===i
     return tab(x,y+22,50,49,active?a:ink,active?1:.14)+mid(x+25,y+58,i+1,32,35,active?on:ink)+tag(x+63,y+59,d.question[0][i],36,177,'start',active?scoreInk:ink)
    })
   }))
  }else if(id==='compass'){
   write(215,strip(13,183)+lens(108,97,58,d.hints/3)+group(108,97,1,path('M0 -47L12 8L0 3L-12 8Z',a)+path('M0 42L-12 10L0 4L12 10Z',b),d.hints*74)+tag(196,68,d.closed?'Solved by '+person:head,35,364)+tag(196,127,d.closed?d.word:d.puzzle[d.hints],47,375,'start',scoreInk)+pip(212,158,3,d.hints-1))
  }else{
   const phrase=d.closed?d.word:id==='scramble'?d.scrambled:id==='missing'?Array.from(d.word).map(x=>d.letters.includes(x)?x:'·').join(''):(d.attempt||'·····')
   const hint=d.success?person+' solved it':d.closed?'Out of guesses':id==='missing'?(d.target-d.value)+' chances':id==='cipher'?d.correct+' in place':'Mix the letters'
   const n=phrase.length,start=320-n*81/2
   write(235,cap(head,25,325)+clear(592,47,hint,32,219,'end')+strip(77,140)+map(n,j=>{
    const x=start+j*81,hot=d.success||id==='missing'&&phrase[j]!=='·'
    return P('in',tab(x+3,107,70,80,hot?a:ringInk,hot?1:.09)+mid(x+38,166,phrase[j],53,50,hot?on:ink))
   }))
  }

 }else if(k==='statsRoll'||k==='eventCycle'||k==='actions'){
  const rows=k==='statsRoll'?atlas60.metrics.map((name,j)=>[name,num(d.numbers[j])]):k==='eventCycle'?d.last:d.prompts.length?d.prompts.map(x=>[head,x]):[[head,'No prompts']]
  write(136,strip(6,124)+round(rows,d.focus,([name,score],i)=>{
   const ev=k==='eventCycle'?atlas60.events[i]:k==='actions'?'Chat':['Viewers','Like','Chat','Share','Follow','Gift'][i]
   return ((k==='eventCycle'?broadcast71.face(f,i,score,93,67,86,a,b):'')||icon(ev,93,67,1.29))+tag(163,56,name,29,248)+tag(164,108,score,49,398,'start',scoreInk)+pip(571-23*(rows.length-1),43,rows.length,i)
  }))
 }else if(k==='eventBar'){
  write(135,strip(6,122)+d.last.map(([key,n],i)=>{
   const x=93+i*111
   return (i?line('M'+(x-55)+' 25v79',ink,1,.35):'')+(broadcast71.face(f,i,n,x,48,53,a,b)||icon(key,x,48,.72))+mid(x,104,n,30,98,scoreInk)
  }).join(''))
 }else if(k==='dock'){
  const y=d.feed.length
  write(110+100*Math.max(y,1),cap(head)+indicator(561,43)+(y?d.feed.slice(0,6).map(([name,msg,ev,time],i)=>{
   const y=79+i*99
   return strip(y,89)+ (broadcast71.face(f,i,name,76,y+44,64,a,b)||icon(ev,76,y+44,.87))+tag(126,y+34,name,29,207,'start',scoreInk)+(f.timestamps==='Show'?tag(436,y+34,time||'—',24,82,'end'):'')+tag(561,y+34,ev||'Chat',24,103,'end')+tag(126,y+72,msg,34,425)
  }).join(''):capValue(80,'No events yet',459,35)))
 }else if(k==='trio'||k==='gallery'){
  if(k==='trio')write(250,cap(head)+strip(82,155)+d.items.map(([name,n],i)=>{
   const x=143+i*175
   return (i?line(`M${x-87} 100v109`,ink,1.6,.2):'')+P('wave',tile(name,x,125,69),4.1,-i*.6)+mid(x,180,name,27,143)+mid(x,214,num(n)+' / '+num(target),30,137,scoreInk)+rail(x-58,220,116,5,Math.min(1,n/target),0)
  }).join(''))
  else write(212,strip(20,169)+round(d.items,d.focus,([name,n],j)=>lens(124,105,62,Math.min(1,n/target))+P('wave',tile(name,124,104,102))+tag(221,72,head,30,280)+tag(220,125,name,50,340,'start',scoreInk)+tag(222,165,num(n)+' / '+num(target),32,306)+pip(508,59,3,j)))
 }else if(k==='firework'){
  const label=c.giftName||'Rose',rays=map(mini?15:36,i=>{
   const z=89+Math.sin(i*16)*26,colour=[a,b,white,detail][i%4]
   return group(0,0,1,line(`M0 -${z}v-${i%2?32:51}`,colour,i%4?4:7,.81)+dot(0,-z-61,.37+i%3*.15,colour),i*(mini?24:10))
  })
  write(576,P('fire',group(320,213,1,rays))+P('dim',group(320,213,.86,rays,16),4.3)+group(320,209,1.7,lens(0,0,67,1))+P('wave',tile(label,320,207,202,true))+clear(320,450,head+' '+person,43,514)+capValue(473,label+' ×'+num(v),486,51))
 }else if(k==='spotShow'||k==='ice'||k==='snow'||k==='trim'){
  h={'9:16':1138,'4:3':480,'1:1':640,'16:9':360}[f.ratio]||640
  const y=h/2,hot=h>=640
  if(k==='snow'){
   const max=mini?13:({Sparse:16,Steady:30,Flurry:51})[f.density]
   const snow=map(max,i=>{
    const s=1.6+6*(.5+.5*Math.sin(i*19.4)),x=25+(i*199)%590,lag=-(i*5.501)%10,tem=8+(i*7)%8
    const color=i%4===1?a:i%4===3?b:white
    const art=i%5?circle(x,run?0:35+(i*109)%(h-60),s,color,'opacity="'+(i%2?.72:.86)+'"'):group(x,run?0:45+(i*103)%(h-70),.78,map(3,j=>group(0,0,s/6,line('M0 -15V15M-5 -10L0 -5L5 -10M-5 10L0 5L5 10',color,2,.85),60*j)))
    return P('snow',art,tem,lag)
   })
   defs+=`<clipPath id="${pathID}">${panel(5,3,630,h-6,white)}</clipPath>`
   html=`<g style="--air60:${h+33}px" clip-path="url(#${pathID})">${snow}${fire?P('fire',map(8,i=>dot(75+i*67,y+(i%2)*32,.82,a))):''}</g>`
  }else if(k==='ice'){
   const mist=grad('frost',a+' '+b+' '+white,'h')
   const spire=(length,width,tone)=>path(`M0 0L-${width*.48} ${-length*.7}L0 -${length}L${width*.48} ${-length*.75}Z`,tone,'opacity=".66"')+
    path(`M0 0L0 -${length}L${width*.48} ${-length*.75}Z`,white,'opacity=".35"')+
    line(`M0 -2L-${width*.48} ${-length*.7}L0 -${length}L${width*.48} ${-length*.75}Z`,white,1.5,.74)
   const frame=map(4,i=>{
    const w=hot?1:.74,flip=i%2
    return group(flip?634:6,i>=2?h-7:6,w,map(9,j=>{
     const angle=-82+j*9
     return group(0,0,1,spire(64+Math.abs(j-4)*28+Math.cos(j*1.3)*36,20+j*2.9,j%2?a:mist),angle)
    })+group(-38,-37,.82,map(6,j=>group(0,0,1,line('M0 -37V0M-7 -24L0 -17L7 -24',white,3),60*j)))+P('dim',dot(-90,-65,1,white))+dot(-126,-33,.74,b),[180,270,90,0][i])
   })
   const rim=`M10 10H630V${h-10}H10Z`
   const rim2=`M22 22H618V${h-22}H22Z`
   html=path(rim,'none',stroke(mist,17,.46))+path(rim2,'none',stroke(mist,6,.22))+shinePath(rim2)+frame+map(21,i=>P('dim',group(30+(i%2)*580,88+i*(h-176)/21,1,dot(0,0,.3+i%3*.16,i%4?white:a)),4,-i*.33))
  }else if(k==='trim'){
   const rad=c.edge.shape==='Square'?0:pix?0:C?29:M?11:0,shape=angle&&c.edge.shape==='Theme'?`M38 14H625V${h-40}L596 ${h-14}H15V40Z`:`M${15+rad} 14H${625-rad}q${rad} 0 ${rad} ${rad}V${h-14-rad}q0 ${rad} -${rad} ${rad}H${15+rad}q-${rad} 0 -${rad} -${rad}V${14+rad}q0 -${rad} ${rad} -${rad}Z`
   const corners=group(49,43,.71,badgeFace)+group(597,h-42,.54,badgeFace)
   const y=f.caption==='Top'?27:h-27
   html=path(shape,'none',stroke(paper,16))+path(shape,'none',stroke(paint,6))+shinePath(shape)+corners+map(3,i=>tab(511+i*24,18,18,8,a))+(f.caption==='None'?'':tab(198,y-21,244,42,paper)+hair(222,y+19,197)+mid(321,y+10,f.captionText,30,170))
  }else{
   const core=map(14,i=>group(0,0,1,line('M0 -121V-159',i%2?a:b,3,.72)+dot(0,-166,i%2?.58:.97,white),i*360/14))
   const offset=hot?140:53
   const event=f.mode==='Gift'?tile('Rose',320,y-offset,hot?147:66):icon(f.mode,320,y-offset,hot?2.05:.82)
   html=group(320,y-offset,hot?1.2:.54,P('fire',core))+P('wave',broadcast71.face(f,0,person,320,y-offset,hot?134:64,a,b)||event)+strip(y+(hot?-27:10),hot?145:122)+mid(320,y+(hot?12:42),head+'  /  '+f.mode,30,479)+P('step',mid(320,y+(hot?97:105),person,hot?65:48,484,scoreInk))+clear(320,y+(hot?184:164),f.line,hot?44:32,510)
  }
 }else if(k==='vip'){
  write(178,cap(head,28,409)+clear(585,50,d.fans.length,39,94,'end')+strip(75,89)+(d.fans.length?d.fans.slice(0,3).map((p,i)=>group(119+177*i,119,1,(broadcast71.face(f,i,p,-52,-1,42,a,b)||gem(-49,-2,.61))+mid(18,11,p,33,95,scoreInk))).join(''):mid(320,130,'No arrivals yet',36,447)))
 }else if(k==='pet'){
  const blue=grad('pod',white+' '+b+' '+a+' '+paper),glass=grad('petglass','#313158 #100f20 #030712','r')
  const helmet=path('M-143 6Q-143 -86 -59 -90L58 -90Q144 -85 143 7Q143 99 43 100H-41Q-143 99 -143 6Z',blue,stroke(dark,8))+path('M-115 4Q-115 -59 -55 -58H55Q116 -58 116 4Q116 65 41 66H-41Q-115 65 -115 4Z',glass,stroke(white,4,.6))+line('M-115 -28Q-102 -73 -34 -72',white,6,.78)
  const ears=mirror(f.finish==='Luna'?path('M63 -65Q139 -231 104 -31Z',blue,stroke(dark,6)):f.finish==='Spark'?path('M31 -52L103 -123L116 -30Z',blue,stroke(dark,6)):group(140,0,1,oval(0,4,40,51,blue)+oval(8,4,23,34,paper)+line('M16 -17V23',a,8)))
  const eyes=P('eye',mirror(d.success?line('M35 6Q53 -23 70 6',a,10):oval(52,-4,15,27,a)+oval(47,-14,5,6,white,.93)),7.8)+line('M-15 24Q0 40 15 24',white,5)
  const antenna=f.finish==='Orbit'?line('M0 -84L21 -120',ink,7)+P('dim',gem(21,-131,.87)):''
  const base=path('M-79 69Q0 34 79 69L62 153Q0 209 -62 153Z',blue,stroke(dark,7))+group(0,131,1,gem(0,0,1.18))
  const art=group(320,197,1.1,base+P('sway',ears+antenna+helmet+eyes,5.8))
  write(531,oval(320,402,149,14,dark,.36)+P('wave',art,4.4)+clear(320,468,head,59,450)+rail(163,490,314,18,r,10))
 }else if(k==='keys'){
  write(165,strip(8,149)+atlas60.padLabels(f).map((v,i)=>{
   const x=68+i*130,y=30,sel=i===d.key
   const legend=f.keys==='Arrows'?group(x+54,y+52,1,line('M-21 -3L0 -23L21 -3M0 -22V25',sel?on:ringInk,7),[0,-90,180,90][i]):mid(x+54,y+71,v,57,75,sel?on:ringInk)
   return P(sel?'hit':'',tab(x,y+8,108,95,sel?ink:a,.46)+tab(x,y,108,95,sel?a:ink,sel?1:.18)+legend)
  }).join(''))
 }else if(k==='profile'||k==='player'){
  const play=k==='player'
  const pad=path('M-37 -29Q-66 -5 -60 35Q-54 50 -39 31L-23 17H24L40 34Q62 56 61 24Q57 -32 32 -30Z',a,stroke(ringInk,3))+line('M-38 -3H-13M-26 -16V9',on,6)+circle(30,-10,6,on)+circle(18,3,6,on)
  write(158,strip(9,140)+(play?group(111,80,.89,P('sway',pad)):group(106,79,1,lens(0,0,43,1)+mid(0,16,(f.handle.replace(/^@/,'')[0]||'G').toUpperCase(),49,48)))+tag(202,71,f.handle,46,354,'start',scoreInk)+tag(203,117,f.line,31,352))
 }else if(id==='train'&&f.shape==='Bar'||id==='milestone'&&f.shape==='Bar'){
  const train=id==='train',step=Math.max(1,c.target)
  const diam=map(3,j=>group(128+192*j,127,1,(j<=0&&r>=1?gem(-60,0,.58):circle(-59,0,9,j?b:a,stroke(ink,1.5,.55)))+mid(8,10,num(target+step*j),30,104)))
  const track=map(12,j=>group(54+j*43,92,1,(pix||!angle?tab(0,0,37,21,(j<12*r?a:ink),j<12*r?1:.14):path('M-3 0H28L40 10L28 21H-3L9 10Z',j<12*r?a:ink,'opacity="'+(j<12*r?1:.17)+'"'))))
  const crestArt=train?path('M6 -34L-18 4H-3L-11 32L21 -9H4Z',a,stroke(ink,1.8,.45)):path('M-23 26V-30Q-14 -35 2 -29T24 -30V1Q11 10 -2 2T-23 1M-31 26H-15','none',stroke(scoreInk,4))
  write(train?144:173,strip(5,train?132:161)+P('dim',group(73,53,.82,crestArt))+tag(118,65,head,39,263)+tag(572,66,num(v)+' / '+num(target),44,176,'end',scoreInk)+(train?track+shinePath('M53 97H564',white,1.5):rail(52,83,521,11,r,0)+diam))
 }else if(id==='timer'&&f.clock!=='Stopwatch'){
  const clock=String(Math.floor(v/60)).padStart(2,'0')+':'+String(v%60).padStart(2,'0')
  const remaining=Math.min(1,v/Math.max(1,c.value+(d.extra||0)))
  const timing=(x,y,z,w)=>T(x,y,clock,z,w,'middle',ringInk,'data-timer="1"')
  const fill=stroke(a,f.clock==='Orbital'?16:13)+' data-ring="1" pathLength="100" stroke-dasharray="'+100*remaining+' 100"'
  if(f.clock==='Orbital'){
   const etch=map(60,i=>group(0,0,1,line('M0 -187v'+(i%5?6:15),i%5?ringInk:a,i%5?2:4,i%5?.43:.96),i*6))
   write(443,group(320,221,1,circle(0,0,213,paper,stroke(a,2,.6))+etch+circle(0,0,157,ringInk,'opacity=".07"')+
     circle(0,0,199,'none',fill+' transform="rotate(-90)"')+P('dim',group(0,-108,.6,badgeFace))+mid(0,-42,head,37,246,scoreInk)+timing(0,49,86,296)+hair(-54,97,108)))
  }else if(f.clock==='Split'){
   write(179,strip(9,153,10,203)+strip(9,153,226,404)+mid(113,77,head,35,132)+P('dim',pip(82,106,4,0))+timing(425,106,96,339)+path('M291 133H559','none',fill))
  }else write(131,strip(7,115)+group(77,55,.75,badgeFace)+tag(122,70,head,37,207)+timing(463,76,66,202)+line('M65 92H559',ringInk,13,.12)+path('M65 92H559','none',fill))
 }else if(id==='playing'){
  const song=d.song,art=group(106,95,1,lens(0,0,57,song?1:.15)+map(5,i=>{
   const z=[26,41,57,19,32][i]
   return P(song?'wave':'dim',panel(-29+13*i,-z*.5,8,z,song?a:ringInk,4,.89),1.8,-i*.27)
  }))
  const title=song?song.title:'Off air',artist=song?song.artist:'Queue a request'
  if(f.layout==='Compact')write(93,strip(4,83)+group(22,3,.46,art)+tag(119,59,title,42,258,'start',scoreInk)+tag(574,58,artist,31,171,'end'))
  else if(f.layout==='Marquee')write(179,clear(33,50,head,48,369,'start')+hair(416,37,181)+strip(65,101)+tag(59,129,title,49,293,'start',scoreInk)+tag(569,128,artist,32,193,'end'))
  else if(f.layout==='Sleeve'){
    const sleeve=tab(35,39,193,178,a)+map(11,i=>group(134,127,1,path('M0 -15Q-41 -49 0 -78Q20 -54 0 -15',i%2?on:b,'opacity=".74"'),360*i/11))+circle(134,127,22,paper)+circle(134,127,9,ringInk)
    write(256,strip(12,223)+sleeve+tag(252,78,head,34,298)+tag(252,139,title,51,314,'start',scoreInk)+tag(252,191,artist,35,302))
  }else write(193,strip(12,166)+art+tag(198,58,head,29,349)+tag(199,114,song?song.title:'Off air',49,366,'start',scoreInk)+tag(199,151,song?song.artist:'Queue a request',32,365))
 }else if(id==='guess'||id==='draw'){
  const guess=id==='guess',s=guess?d.tries:d.names?.size||0,caption=guess?d.hint:d.winner||'!join to enter'
  const value=guess?Math.min(1,d.tries/10):Math.min(1,s/8)
  write(185,strip(13,158)+lens(102,89,52,value)+mid(102,104,s,44,74,scoreInk)+tag(191,63,head,33,382)+tag(192,112,caption,45,378,'start',scoreInk)+(guess?map(10,j=>tab(192+j*35,131,28,10,j<s?a:ringInk,j<s?1:.16)):tag(192,148,s===1?'1 player':s+' players',27,330)))
 }else if(id==='disc'){
  const z=map(4,i=>map(i+1,j=>{
   const x=320+94*(j-i/2),y=142+i*57
   return circle(x,y,10,a,stroke(ink,2,.36))+circle(x-2,y-3,4,white)
  }))
  const pts=[[320,111],...(d.path||[]).map((p,i)=>[320+94*(p-(i+1)/2),170+i*57])]
  const [x,y]=pts.at(-1)
  const chip=`<g transform="translate(${x} ${y})">${d.drops&&!mini&&p.intensity!=='Off'&&!matchMedia('(prefers-reduced-motion:reduce)').matches?'<animateTransform attributeName="transform" type="translate" values="'+pts.map(z=>z.join(' ')).join(';')+'" dur=".92s" fill="freeze"/>':''}${circle(0,0,18,paint,stroke(ink,3))+dot(0,0,.89,white)}</g>`
  write(450,cap(head,20,278)+clear(590,50,d.drops?d.player+' +'+d.score:'!drop',39,234,'end')+strip(82,355)+map(5,j=>{
   const x=320+(j-2)*94,hot=d.drops&&d.land===j
   return tab(x-41,365,82,48,hot?a:ink,hot?1:.14)+mid(x,403,[5,10,15,10,5][j],36,64,hot?on:ink)
  })+z+chip)
 }else if(id==='collection'){
  const rows=d.board.slice(0,f.limit)
  write(90+77*Math.max(rows.length,1),cap(head)+(rows.length?rows.map(([s,v],i)=>{
   const y=76+i*77,credit=d.first?.get(s)
   const line=credit?tag(132,y+32,s,31,254)+tag(133,y+56,'First · '+credit,19,278):tag(132,y+48,s,38,256)
   return strip(y,70)+tile(s,82,y+35,61)+line+tag(569,y+49,'×'+num(v),44,151,'end',scoreInk)
  }).join(''):capValue(80,'Waiting for a gift',487,38)))
 }else if(k==='burst'){
  // The tube and hinged feet are drawn as a single assembly. The star
  // travels from the centre of the mouth through a staggered fan, not a wipe.
  const fan=f.volley!=='Salute',slot=f.volley==='Cascade',frame=f.caption==='Show label'
  const ripple=grad('ripple',b+' '+a+' '+white+' '+a,'h')
  const steel=grad('steel',dark+' #47566e #202b40 #101721','h')
  const housing=pix?'M-64 0H64V24H54V44H42V62H30V77H-30V62H-42V44H-54V24H-64Z':angle?'M-67 0H67L53 47L28 76H-32L-53 44Z':'M-62 2H62Q58 76 0 77Q-58 76 -62 2Z'
  const barrel=path(housing,G?steel:paper,stroke(dark,6))+path(housing,'none',stroke(angle?a:ringInk,2))+
    mirror((angle?path('M62 22L86 5L76 48L38 69Z',paint,stroke(dark,3))+line('M69 40L77 17',white,2):circle(50,52,20,paint,stroke(paper,4))+circle(50,52,8,paper))+
      path('M34 18H53L42 44L22 62Z',a,'opacity=".8"')+line('M37 19L27 40',b,3))+
    panel(-73,-8,146,28,angle?steel:paint,pix?0:10)+
    line('M-61 18H62',dark,4)+line('M-62 15H62',a,3)+
    (pix?panel(-70,-12,140,16,ripple)+panel(-61,-8,122,9,dark):oval(0,-9,74,16,dark)+oval(0,-9,72,14,ripple)+oval(0,-10,62,8,dark)+oval(0,-8,51,4,a,.8))+
    shinePath('M-54 8H54',white,3)+group(0,48,.74,crest(0,0,.83))
  const nozzle=group(320,178,1,P('kick',barrel))
  const slots=slot?[[70,159,.96],[120,71,1.10],[202,111,.89],[255,45,1.08],[320,98,1.3],[385,45,1.08],[438,111,.89],[520,71,1.1],[570,159,.96]]:
   fan?[[60,158,.96],[118,79,1.14],[203,52,1.25],[320,76,1.66],[437,52,1.25],[522,79,1.14],[580,158,.96]]:
    [[121,117,1.46],[320,63,1.98],[519,117,1.46]]
  const rim=luminance(a)<.13?white:a
  const star=path(symbols.star,paint,stroke(dark,4.5))+path(symbols.star,'none',stroke(rim,1.45,.92))+path('M0 -21L6 -7L20 -5L0 3L-11 6L-22 -5L-7 -7Z',white,'opacity=".39"')+path('M0 -18L0 10L-14 19L-12 6Z',white,'opacity=".21"')+dot(-5,-6,.38,white)
  const pieces=slots.map(([x,y,z],i)=>{
   const side=(x-320)/260
   const rear=`M320 173 Q${320+side*72} ${y-30} ${x} ${y}`
   const trace=path(rear,'none',stroke(rim,3,.48)+' stroke-dasharray="3 10"')+shinePath(rear,white,2)
   const drawing=c.giftName?tile(c.giftName,0,0,55,true):star
   const token=group(x,y,z,P('wave',P('sway',drawing,2.5,-.59*i),3.4+i%3*.42,-i*.7),side*19)
   const offset=String(Math.round(Math.abs(side)*120)+i%3*24)
   return trace+`<g class="firePoint60" style="--shotX:${320-x}px;--shotY:${171-y}px;--cue:${offset}ms">${token}</g>`
  }).join('')
  const debris=mirror(dot(87,234,.77,a)+dot(164,149,.56,b)+dot(135,193,.9,white)+dot(116,111,.43,a)+path('M215 107l10 12-4 5-9-13Z',b)+path('M132 235l24-11 3 6-21 10Z',a))
  write(frame?331:266,P('dim',group(320,0,1,debris),2.62)+pieces+nozzle+(frame?clear(320,310,head+' · '+num(v),46,530):''))
 }else if(k==='hearts'||k==='wall'){
  const heart=k==='hearts',action='in'
  const emoticon=(i)=>{
   const mouth=i%3===0?path('M-21 8H21Q18 33 0 30Q-18 33 -21 8',dark)+oval(0,23,10,4,a):line('M-18 10Q0 28 18 10',dark,6)
   return (C?circle(0,0,43,b,stroke(paper,4)):G?path('M0 -46L40 -23V21L0 46L-40 21V-23Z',paint,stroke(dark,3)):tab(-40,-40,80,80,paint))+mirror(i%2?line('M7 -6Q18 -20 27 -6',dark,6):oval(16,-12,5,9,dark))+mouth
  }
  const orig=heart?path(symbols.heart,paint,stroke(paper,2.3))+line('M-16 -7Q-13 -13 -8 -10',white,3):''
  const s=map(mini?7:13,j=>{
   const i=mini?j*2:j,angle=(i-6)/7
   const x=54+44*i,y=42+(i*43+Math.sin(d.n+i)*12+140)%155
   const scale=heart?.73+(i%4)*.23:.54+(i%4)*.11
   return group(x,y,scale,P('wave',P('sway',heart?orig:emoticon(i),3.1,-i*.63),3.7+i%3*.52,-i*.44),angle*12)
  })
  const frame=f.caption!=='No label'
  write(frame?327:265,P(action,s)+P('dim',group(320,205,.67,badgeFace))+(frame?clear(320,303,head+(k==='wall'?'':' · '+num(v)),49,525):''))
 }else if(id==='social'||id==='news'){
  const slides=[c.a,c.b,...atlas60.listOf(f.additional||'',4)].filter(Boolean)
  write(119,strip(7,105)+icon(id==='social'?'Follow':'Chat',83,57,1.04)+round(slides,d.n,(s,i)=>tag(152,47,head,28,262)+pip(584-slides.length*23,41,slides.length,i)+tag(152,92,s,42,400,'start',scoreInk)))
 }else if(id==='giftCount'||id==='likeCount'||id==='shareCount'||id==='commentCount'){
  write(99,strip(6,87)+(id==='giftCount'&&f.selected!=='Any gift'?tile(f.selected,84,48,61):icon(t.event,85,49,.86))+tag(136,62,head,35,234)+P('step',tag(563,67,num(v),53,181,'end',scoreInk)))
 }else return null
 const hidden=d.hidden||id==='spotShow'&&f.display==='Clear after 4s'&&!d.n
 const timer=d.stamp&&['ice','spotShow'].includes(id)?`style="animation:gxThaw60 .17s linear ${Math.max(0,(d.stamp-Date.now())/1000-.17)}s forwards"`:''
 const wrapper=`<g class="gxAt60 ${run?'running60':''} ${fire?'fired60':''}" style="--pace60:${pace}" data-kind="${t.id}" data-art71="${rendered?'custom':'original'}" data-layout71="${f[broadcast71.keyFor(c)]||'Pack original'}" ${hidden?'opacity="0"':''}>${defs?'<defs>'+defs+'</defs>':''}<g ${timer}>${html}</g></g>`
 return {h,html:wrapper}
}
return {draw,css}
})()

document.head.appendChild(document.createElement('style')).textContent=atlasVisuals.css
