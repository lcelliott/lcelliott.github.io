/* Studio inlays – compact vector finishes and alpha Cycles badges.
   Coordinates are the compositor's 640-unit design space. Exported SVG is self-contained. */
'use strict'
const finish140=(()=>{
 const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const path=(d,c,o=1)=>`<path d="${d}" fill="${c}" opacity="${o}"/>`
 const line=(d,c,w=1.5,o=1,more='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}" ${more}/>`
 const dot=(x,y,r,c,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`
 const ring=(x,y,r,c,w=2,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${o}"/>`
 const at=(x,y,art,s=1,t=0)=>`<g transform="translate(${x} ${y}) rotate(${t}) scale(${s})">${art}</g>`
 const dance=(key,art,offset=0)=>`<g class="f140 ${key}140" style="--lag140:${offset}s">${art}</g>`
 const gem=(name,size)=>`<image data-inlay="${name}" x="${-size/2}" y="${-size/2}" width="${size}" height="${size}" preserveAspectRatio="xMidYMid meet" href="${gxHardware[name]}"/>`
 const star=(x,y,r,c,i=0)=>at(x,y,dance('nova',path('M0 -22C2 -4 4 -2 17 0C4 2 2 4 0 22C-2 4 -4 2 -17 0C-4 -2 -2 -4 0 -22Z',c),i),r/22)
 const blossom=(p,dark=false)=>{
   const cut='M0 2C-24 -7 -20 -40 -6 -39C-2 -39 -1 -34 0 -32C3 -41 15 -42 16 -28Q20 -7 0 2Z'
   return dance('bloom',seq(5,i=>at(0,0,path(cut,dark?'#ab62aa':'#fff8fe')+at(0,-1,path(cut,p,.83)+line('M0 -3Q-6 -16 -2 -24',dark?'#ffc4ed':'#fff',2,.76),.83)+path('M0 -6Q10 -15 11 -25C13 -21 14 -13 0 -6',dark?'#fff6db':'#8f2e86',.4),1,i*72+11))+
    dot(0,0,12,'#fff5e3')+dot(0,0,8,'#ed9783')+seq(5,i=>at(0,0,dot(0,-5,2,'#ffe57d'),1,72*i))+dot(-1,0,3,'#fff9b3'))
 }
 function spray(p,q){
   const twig=line('M-29 55Q-8 -3 61 -20','#5d9071',3)+path('M-16 26Q-44 -3 -26 -32Q3 -5 -16 26M18 -1Q24 -32 54 -35Q50 -8 18 -1','#70ae85')+line('M-22 -17L-16 23M25 -8L47 -30','#d8f6c9',2)
   return twig+at(23,7,blossom(q),.52,-12)+at(-8,-6,blossom(p),.75,4)+dot(36,-19,4,'#ffdc81')
 }
 const ornaments=(v)=>v===2?dance('cloud',gem('cloud',106)):dance('jewel',gem('glaze',92))
 function arcShape(w,h,rad){
  const r=Math.min(rad,h*.49,w*.485)
  return `M${r} 0H${w-r}Q${w} 0 ${w} ${r}V${h-r}Q${w} ${h} ${w-r} ${h}H${r}Q0 ${h} 0 ${h-r}V${r}Q0 0 ${r} 0Z`
 }
 // Scallop sizes vary on both axes so a thin ranking row and a tall alert use the same puff rhythm.
 function pillow(w,h){
  const k=Math.min(31,h*.43),n=Math.max(1,Math.round((w-2*k)/78)),d=(w-2*k)/n
  return `M${k} 7`+seq(n,i=>`q${d/2} ${-10-3*(i%2)} ${d} 0`)+`Q${w} 1 ${w-4} ${k}Q${w+3} ${h/2} ${w-4} ${h-k}Q${w} ${h-1} ${w-k} ${h-7}`+seq(n,i=>`q${-d/2} ${11+2*(i%2)} ${-d} 0`)+`Q0 ${h-1} 4 ${h-k}Q-3 ${h/2} 4 ${k}Q0 1 ${k} 7Z`
 }
 const blend=(id,colors,dir='v')=>`<linearGradient id="${id}" x2="${dir==='v'?0:1}" y2="${dir==='h'?0:1}">${colors.map(([c,o=1],i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}" stop-opacity="${o}"/>`).join('')}</linearGradient>`

 // Glass: a shared notification primitive for the editor, browser sources and offline SVG.
 // No sampling of the scene behind the browser source. The two veil layers and rim
 // are composited in the SVG so the material also reads over bright game footage.
 const notice=(()=>{
  const active=c=>c.pack===2&&c.minimal===5
  const paper='#f1f3f7',text='#14161d',blue='#1674ee'
  const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('')
  const light=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(c=>c<=.04?c/12.92:((c+.055)/1.055)**2.4).reduce((s,c,i)=>s+c*[.2126,.7152,.0722][i],0)
  const contrast=(a,b)=>(Math.max(light(a),light(b))+.05)/(Math.min(light(a),light(b))+.05)
  const readable=(ink,bg)=>contrast(ink,bg)>4?ink:light(bg)>.2?text:'#ffffff'
  const specific=c=>c.branded||c.manualHighlight||c.manual?.includes(c.primary?'primary':'color')||(c.primary||c.color)!==blue
  const family=(c,other)=>c.font==='Outfit'&&!c.keepFont&&!c.manual?.includes('font')&&!c.branded?'-apple-system, BlinkMacSystemFont, system-ui, Segoe UI, sans-serif':other
  function rounded(w,h,r){
   const k=.75*r
   return `M${r} 0H${w-r}C${w-r+k} 0 ${w} ${r-k} ${w} ${r}V${h-r}C${w} ${h-r+k} ${w-r+k} ${h} ${w-r} ${h}H${r}C${r-k} ${h} 0 ${h-r+k} 0 ${h-r}V${r}C0 ${r-k} ${r-k} 0 ${r} 0Z`
  }
  function surface(w,h,id,edge,texture,p,s){
   const r=Math.min(h*.49,w*.49,Math.max(24,Math.min(73,h*.34)))
   const shape=edge.shape==='Theme'?rounded(w,h,r):edges.path(edge,w,h)
   const dark=light(s)<.28,veil=dark?'#080a10':'#ffffff',rim=id+'Ivory',tint=id+'Ice',coat=id+'Veil'
   return '<defs><clipPath id="'+id+'Lens"><path d="'+shape+'"/></clipPath>'+
    blend(coat,[[veil,.31],[veil,.08],[s,.12],[dark?'#000000':'#b2b7c5',.12]])+
    blend(tint,[[p,.061],[s,.034],[s,0],['#ffffff',.10]],'d')+
    blend(rim,[['#ffffff',dark?.31:.9],['#ffffff',.31],['#ffffff',.52],[dark?'#828690':'#9ea5b0',.33]])+'</defs>'+
    at(0,2,line(shape,'#0e1727',3.4,.12))+at(0,1,line(shape,'#0e1727',1,.12))+
    '<g data-material="frost" clip-path="url(#'+id+'Lens)">'+path(shape,s,dark?.92:.902)+path(shape,'url(#'+coat+')')+path(shape,'url(#'+tint+')')+
    texture+line(shape,'url(#'+rim+')',3.5)+'</g>'+(edge.border!=='Off'?edges.rim(edge,shape):'')
  }
  const kindFor=s=>{
   s=String(s).toLowerCase()
   if(/streak|boost|train/.test(s))return 'flame'
   if(/leader|board|rank|command|level/.test(s))return 'ranks'
   if(/timer|clock/.test(s))return 'time'
   if(/like|heart/.test(s))return 'heart'
   if(/gift|rose|coin|challenge/.test(s))return 'gift'
   if(/chat|comment|message|feed/.test(s))return 'chat'
   if(/sub|milestone|points|star|custom/.test(s))return 'star'
   if(/share/.test(s))return 'share'
   if(/view|watch/.test(s))return 'eye'
   if(/song|music|play/.test(s))return 'music'
   if(/vote|poll|battle/.test(s))return 'poll'
   return 'follow'
  }
  const colors={follow:blue,heart:'#ed2761',flame:'#f76420',gift:'#dd3176',ranks:'#6351d6',chat:'#16ad67',share:'#098bce',star:'#9950de',time:'#ee780b',eye:'#087ea5',music:'#f53664',poll:'#5960e1'}
  function mark(kind,col){
   switch(kind){
    case 'heart':return path('M0 27C-6 20 -31 6 -31 -10C-31 -28 -12 -33 0 -19C12 -33 31 -28 31 -10C31 6 6 20 0 27Z',col)
    case 'flame':return path('M-2 -34C-3 -21 16 -17 11 -3Q21 -9 20 -17C40 13 17 31 0 31C-26 31 -33 5 -21 -11Q-23 0 -13 1Q-17 -22 -2 -34ZM1 3Q-16 17 0 26Q16 21 1 3',col)
    case 'gift':return line('M-1 -11C-9 -35 -30 -29 -21 -16Q-19 -11 -1 -11C8 -35 30 -29 21 -16Q19 -11 1 -11',col,5)+path('M-28 -9H-3V1H-30V-7Q-30 -9 -28 -9M3 -9H28Q30 -9 30 -7V1H3ZM-26 6H-3V27H-21Q-26 27 -26 22M3 6H26V22Q26 27 21 27H3Z',col)
    case 'chat':return path('M-17 17Q-31 11 -31 -2C-31 -34 31 -34 31 -2Q31 22 -6 22Q-11 27 -23 27Q-17 22 -17 17Z',col)
    case 'ranks':return line('M-20 20V-1M0 20V-21M20 20V-11',col,13)
    case 'time':return ring(0,0,26,col,5)+line('M0 -16V1L12 8',col,5)
    case 'share':return path('M6 -10V-26L33 -1L6 24V9Q-13 7 -31 23Q-28 -7 6 -10Z',col)
    case 'eye':return line('M-31 0Q0 -42 31 0Q0 42 -31 0Z',col,5)+dot(0,0,11,col)
    case 'music':return path('M-16 -20L24 -28V12Q24 22 11 22C-3 22 -3 7 18 6V-10L-10 -4V20Q-10 28 -23 28C-37 28 -37 13 -16 13Z',col)
    case 'star':return path('M0 -32L10 -12L32 -9L16 7L20 29L0 18L-20 29L-16 7L-32 -9L-10 -12Z',col)
    case 'poll':return line('M-22 -18H17M-22 0H0M-22 18H24',col,9)
    default:return dot(-8,-13,13,col)+path('M-32 21C-32 0 15 0 15 21Q15 25 11 25H-28Q-32 25 -32 21',col)+line('M13 -3H32M22 -13V7',col,5.5)
   }
  }
  function icon(kind,hue,x,y,size,uid,badge=false){
   const mask=rounded(96,96,27),q=light(hue)>.51?text:'#ffffff'
   return at(x,y,'<g class="app144"><defs>'+blend(uid,[[mix(hue,'#ffffff',.24)],[hue],[mix(hue,'#0c1648',.09)]])+'</defs>'+
    at(-48,-48,(badge?line(mask,'#ffffff',10,.92):line(mask,'#080c23',2,.08))+path(mask,'url(#'+uid+')'))+
    at(0,0,mark(kind,q),badge?1.06:.98)+'</g>',size/100)
  }
  function avatar(f,i,name,x,y,size,accent,kind,uid){
   const face=broadcast71.face(f,i,name,x,y,size,accent,'#ffffff')
   return face?'<g class="portrait144">'+face+'</g>'+(kind?icon(kind,accent,x+size*.36,y+size*.36,size*.43,uid,true):''):''
  }
  function writer(c){
   const face=family(c,gxFonts[c.font]||gxFonts.Sans)
   const base=+c.weight||700
   return (x,y,s,z,w,align='start',color=c.ink,bold=620,extra='')=>gxText({...c,pack:2,weight:base===700?bold:base},face,t=>esc(String(t??'').replace(/[\u0000-\u001f]/g,' ')),x,y,s,z,color,align,w,bold,'style="font-variant-numeric:tabular-nums" '+extra)
  }


  function draw(c,d,t,u,h){
   const {id,k,f,person,head,v,target,num,round,tile,write}=h
   const {sid,bed,panel,a,ink,paper,asset,flower,avatar:sampleFace,group}=u
   const mode=f[broadcast71.keyFor(c)]||'Pack original',event=t.event==='Any'?d.what:t.event
   const kind=kindFor(({train:'flame boost',challenge:'gift',milestone:'star',pointsGoal:'star',customGoal:'star',downGoal:f.metric,topStreak:'streak',timer:'clock',watch:'viewers',playing:'music'})[id]||event||id)
   const base=readable(ink,paper),sub=mix(base,paper,.18),soft=mix(base,paper,.83)
   const T=writer(c),title=(x,y,s,z,w,align='start',weight=650)=>T(x,y,s,z,w,align,base,weight)
   const note=(x,y,s,z,w,align='start')=>T(x,y,s,z,w,align,sub,470)
   const tone=key=>specific(c)?a:colors[key],hue=tone(kind)
   const solid=contrast(hue,paper)<2.3?mix(hue,base,.36):hue
   const pad=(h,w=620,x=10,y=7)=>bed(x,y,w,h-14)
   const frame=(height,body)=>{write(height,body);return true}
   let index=0
   const next=()=>sid+'Glyph'+ ++index
   const badge=(x,y,n,key=kind)=>icon(key,tone(key),x,y,n,next())
   const face=(name,i,x,y,n,key='')=>avatar(f,i,name,x,y,n,key?tone(key):hue,key,next())
   const chip=(x,y,w,z,col=base,o=.08)=>panel(x,y,w,z,col,Math.min(w*.45,z*.39),o)
   const bar=(x,y,w,z,r,col=solid)=>panel(x,y,w,z,base,z/2,.12)+(r>0?panel(x,y,w*r,z,col,z/2):'')
   const hr=(x,y,w)=>line('M'+x+' '+y+'h'+w,base,1.5,.17)
   const fraction=Math.min(1,Math.max(0,v/target))
   const segments=(x,y,w,z,r,n)=>seq(n,i=>{
    const gap=n>12?3:5,bw=(w+gap)/n-gap
    return bar(x+i*(bw+gap),y,bw,z,Math.min(1,Math.max(0,r*n-i)))
   })
   const dial=(x,y,r,q,z=12,clock=false)=>at(x,y,ring(0,0,r,base,z,.11)+
    `<circle r="${r}" transform="rotate(-90)" fill="none" stroke="${solid}" stroke-width="${z}" stroke-linecap="round" pathLength="100" stroke-dasharray="${100*q} 100" ${clock?'data-ring="1"':''}/>`)
   if(k==='goal'||k==='challenge'){
    const left=id==='downGoal',r=left?1-fraction:fraction,paired=id==='gifts'||k==='challenge',label=left?f.metric+' · '+head:c.giftId&&head===t.label&&c.giftName?c.giftName:head
    const value=left||f.scoreStyle==='Remaining'?num(target-v)+' left':f.scoreStyle==='Percent'?Math.round(100*fraction)+'%':num(v)+' / '+num(target)
    const leading=(x,y,n)=>paired?asset(x,y,n,at(0,0,mark('gift',hue),1.4)):badge(x,y,n)
    const info=(y,x=148)=>title(x,y,label,40,600-x-199)+note(596,y,value,35,187,'end')
    if(mode==='Dial'){
     return frame(213,pad(213)+dial(112,106,69,r,14)+leading(112,106,83)+note(216,89,label,38,362)+title(216,154,value,57,367))
    }
    if(mode==='Number'){
     return frame(190,pad(190)+leading(85,95,96)+note(161,67,label,35,429)+title(159,154,value,67,430,'start',580))
    }
    if(mode==='Tower'||mode==='Liquid tube'){
     const tube=mode==='Liquid tube',z=tube?334:306,x=tube?112:105,w=tube?83:65,top=53
     const baseRail=panel(x-w*.5,top,w,z,base,w/2,.11)
     const fill=tube?'<defs><clipPath id="'+sid+'water">'+panel(x-w*.5,top,w,z,base,w/2)+'</clipPath></defs>'+
       '<g clip-path="url(#'+sid+'water)">'+panel(x-w*.5,top+z*(1-r),w,z*r,solid,0)+(r>0&&r<1?at(x,top+z*(1-r),path('M-43 0Q-18 -16 0 -4T44 -3V7H-43Z',solid,.82)):'')+'</g>':
       seq(10,j=>panel(x-33,top+(9-j)*31,66,25,10*r>j?solid:base,7,10*r>j?1:.12))
     const mid=top+z*.5
     return frame(z+106,pad(z+106)+(tube?baseRail:'')+fill+seq(6,i=>line('M174 '+(top+i*z/5)+'h'+(i%5===0?23:11),base,4,.27))+
      leading(273,mid-88,92)+note(229,mid+22,label,45,358)+title(226,mid+113,value,79,364,'start',600))
    }
    const flags=mode==='Flag posts',finish=mode==='Finish line',steps=mode==='Steps',milestone=id==='milestone'&&mode==='Bar'
    const tall=flags||milestone,ht=tall?181:141
    let body=pad(ht)+leading(82,tall?82:70,90)+info(67)
    if(flags){
     const n=f.flagCount||4,dx=436/n
     body+=bar(149,91,436,13,r)+seq(n,j=>{
      const pos=149+(j+1)*dx,active=(j+1)<=n*r
      return dot(pos,97,10,active?solid:soft)+ring(pos,97,10,paper,2)+note(pos,144,num(Math.ceil((j+1)*target/n)),28,Math.min(dx-4,66),'middle')
     })
    }else if(finish){
     body+=bar(149,92,397,13,r)+line('M574 82V115',base,4)+path('M576 82Q592 77 603 84V101Q590 95 576 100Z',solid)+dot(149+397*r,98,10,solid)+ring(149+397*r,98,10,paper,3)
    }else if(steps||id==='train')body+=segments(149,90,445,17,r,steps?10:12)
    else body+=bar(149,91,445,14,r)
    if(milestone)body+=seq(3,i=>dot(158+143*i,137,6,!i&&r===1?solid:sub)+note(174+143*i,147,num(target+i*Math.max(1,c.target)),28,105))
    return frame(ht,body)
   }
   if(id==='timer'){
    const value=Math.max(0,Math.floor(v)),time=String(Math.floor(value/60)).padStart(2,'0')+':'+String(value%60).padStart(2,'0')
    const read=(x,y,z,w,align='middle')=>T(x,y,time,z,w,align,base,570,'data-timer="1"')
    const q=Math.min(1,value/Math.max(1,c.value+(d.extra||0)))
    const rule=(route,width)=>line(route,base,width,.12)+line(route,solid,width,1,`data-ring="1" pathLength="100" stroke-dasharray="${100*q} 100"`)
    if(mode==='Orbital')return frame(436,pad(436,432,104)+dial(320,218,172,q,17,true)+badge(320,136,62)+read(320,246,86,279)+note(320,306,head,35,211,'middle'))
    if(mode==='Flip clock')return frame(265,pad(265)+badge(65,60,49)+title(106,73,head,37,427)+chip(47,104,245,119)+chip(348,104,245,119)+
     hr(47,164,245)+hr(348,164,245)+read(320,198,104,433)+rule('M84 236H556',6))
    if(mode==='Lap timer')return frame(190,pad(190)+rule('M320 35H526A62 60 0 0 1 526 155H114A62 60 0 0 1 114 35H320',9)+badge(112,96,77)+title(173,110,head,39,159)+read(447,119,63,201))
    if(mode==='Split')return frame(181,pad(181,237,10)+pad(181,375,255)+badge(129,63,63)+title(129,143,head,35,172,'middle')+read(442,110,87,320)+rule('M309 137H575',8))
    if(mode==='Timeline')return frame(165,pad(165)+badge(83,69,78)+title(146,85,head,38,235)+read(586,90,61,202,'end')+rule('M62 124H578',14))
    return frame(154,pad(154)+dial(87,77,48,q,9,true)+at(87,77,mark('time',solid),.99)+title(165,92,head,39,183)+read(586,102,77,220,'end'))
   }


   if(k==='rank'||id==='boardCycle'){
    const rotation=id==='boardCycle',album=id==='collection',trim=f.trimTitle==='Hide'
    const podium=mode==='Podium'||mode==='Cabinet',ribbon=mode==='Ribbon',race=mode==='Pursuit'||mode==='Medal list'
    const limit=f.limit||3,lead=trim?21:86
    const count=Math.max(1,Math.min(limit,rotation?Math.max(...d.boards.map(x=>x.length)):d.board.length))
    const step=race?114:89
    const height=lead+23+(podium?236+90*Math.max(0,count-3):ribbon?177*Math.ceil(count/3):count*step)
    const table=(rows,index=0)=>{
     const top=rows.slice(0,limit),max=rows[0]?.[1]||0,total=rows.reduce((s,x)=>s+Number(x[1]),0)
     const value=(score,j)=>f.numbers==='Gap to top'?(j?score===max?'Tie':'−'+num(max-score):num(score)):f.numbers==='Share of board'?Math.round(100*score/Math.max(1,total))+'%':(album||f.rankingBy==='Best streak'?'×':'')+num(score)
     const photo=(name,j,x,y,n)=>album?tile(name,x,y,n):face(name,j,x,y,n)
     const header=trim?'':badge(68,53,49,album?'gift':'ranks')+title(109,67,rotation?atlas60.boardLabels[index]:head,42,rotation?344:414)+
      (rotation?seq(d.boards.length,i=>dot(580-(d.boards.length-1-i)*21,53,i===index?6.5:5,base,i===index?.88:.25)):d.leadingGift71?tile(d.leadingGift71,565,52,59):'')+hr(43,lead,553)
     if(!top.length)return header+note(320,(height+lead)/2+11,album?'Waiting for gifts':'No scores yet',39,482,'middle')
     const move=(name,j)=>{
      const prev=d.order?.indexOf(name)
      return prev>=0?prev-j:0
     }
     const arrow=(name,j,x,y)=>{
      const diff=move(name,j)
      return !diff?'':at(x,y,path(diff>0?'M-10 6L0 -7L10 6Z':'M-10 -6L0 7L10 -6Z',diff>0?readable('#008557',paper):readable('#c3294b',paper)))
     }
     const ordinal=(i,x,y,n=35)=>T(x,y,i+1,n,49,'middle',i?sub:readable(tone('ranks'),paper),630)
     return header+top.map(([name,score],j)=>{
      const progress=Math.max(0,Math.min(1,score/Math.max(max,1))),amount=value(score,j)
      let row=''
      if((podium&&j<3)||ribbon){
       const band=podium?0:Math.floor(j/3),n=Math.min(3,top.length-band*3),i=podium&&n===3?[1,0,2][j]:j%3
       const w=570/n,x=35+w*(i+.5),y=lead+(podium?0:band*177)
       const radius=podium?(j?68:87):58,mid=y+(podium?(j?92:69):47)
       const profile=photo(name,j,x,mid,radius)
       row=(i?line('M'+(x-w/2)+' '+(y+28)+'v'+(podium?191:121),base,1.5,.14):'')+(band&&!i?hr(43,y,553):'')
       if(podium&&!j)row+=chip(x-w*.48,y+9,w*.96,218,tone('ranks'),.073)
       const ry=mid+radius*.34,rx=x+radius*.39
       row+=profile?profile+dot(rx,ry,18,paper)+ordinal(j,rx,ry+9,24):ordinal(j,x,mid+14,49)
       row+=title(x,mid+radius*.5+48,name,35,w-15,'middle')+note(x,mid+radius*.5+88,amount,34,w-16,'middle')+arrow(name,j,x+w*.37,mid)
      }else{
       const y=lead+(podium?236+(j-3)*90:j*step)
       const mid=y+(race?54:45),profile=photo(name,j,123,mid,60),left=profile?173:94
       const first=album&&race&&d.first?.get(name)
       row=(j?hr(49,y,540):'')+ordinal(j,60,mid+12)+profile+arrow(name,j,410,mid)+
         title(left,mid+(first?-5:13),name,40,387-left,'start',j?560:660)+
         title(586,mid+13,amount,39,153,'end',600)
       if(first)row+=note(left,mid+24,'First · '+first,24,220)
       if(race)row+=bar(left,y+89,587-left,10,progress,tone('ranks'))
      }
      return '<g data-jump="'+move(name,j)+'">'+row+'</g>'
     }).join('')
    }
    return frame(height,pad(height)+(rotation?round(d.boards,d.focus,table):table(d.board)))
   }
   if(k==='prize'||id==='giftAlert'){
    const w=k==='prize'?winner(c):null,streak=id==='topStreak',alert=id==='giftAlert'
    const who=alert?person:w&&c.showSender!==false?w.sender:''
    const gift=alert?c.giftName||'Gift':w?w.gift:'Waiting for gifts'
    const units=alert?Math.max(1,v):w?.count||0
    const what=gift+(units>1&&!streak?' ×'+num(units):'')
    const amount=w?streak?'×'+num(units):c.pHide?'':(w.coins*units).toLocaleString('en-GB')+' coins':''
    const fallback=w?.id==='5655'||gift==='Rose'?group(0,0,.29,flower):icon('gift',hue,0,0,84,next())
    const art=(x,y,z)=>asset(x,y,z,fallback)+(c.pFlip&&w&&!activeMedia(c)?`<g class="sampleFlip">${group(x,y,z/118,sampleFace(w.seq%3))}</g>`:'')
    const sender=(x,y,z,w,mid=false)=>{
     if(!who)return ''
     const pf=f.viewerFace==='On',width=pf?z*1.5:0
     return face(who,0,x+z*.58,y-z*.33,1.18*z)+title(mid&&!pf?x+w/2:x+width,y,who,z,w-width,mid&&!pf?'middle':'start')
    }
    const first=mode==='Pack original',right=!!amount
    if(mode==='Record bar'||alert&&first){
     if(!alert&&(who||right))return frame(251,pad(251)+art(107,125,154)+title(212,70,head,40,378)+note(212,127,what,42,380)+sender(212,198,44,right?207:377)+(right?title(589,198,amount,39,who?156:373,'end'):''))
     const y=alert&&first?86:108,z=alert&&first?111:163,x=alert&&first?165:216
     if(alert&&who)return frame(y*2,pad(y*2)+art((x+9)*.5,y,z)+sender(x,y-9,40,255)+(c.giftName||units>1?note(596,y-9,what,30,157,'end'):'')+title(x,y+43,head,37,594-x,'start',510))
     let s=pad(y*2)+art((x+9)*.5,y,z)+title(x,y-14,head,alert?38:44,592-x)
     s+=sender(x,y+40,alert?39:45,595-x-(right?158:0))+(right?note(590,y+40,amount,42,who?146:595-x,'end'):'')
     if(!who&&!right)s+=note(x,y+40,what,41,591-x)
     return frame(y*2,s)
    }
    if(mode==='Plinth'){
     const h=who?529:437
     return frame(h,pad(h)+title(320,80,head,52,508,'middle')+art(320,221,248)+
      title(320,396,what+(right?'  '+amount:''),54,530,'middle')+(who?hr(65,423,510)+sender(134,491,50,383,true):''))
    }
    if(mode==='Collector seal'){
     return frame(488,pad(488)+dial(186,240,124,1,8)+art(186,240,215)+title(335,136,head,46,250)+
       note(335,190,what,39,249)+(right?title(335,284,amount,streak?76:50,253):'')+(who?hr(335,312,247)+sender(332,392,48,256):''))
    }
    // Recognition widgets are narrow in portrait scenes. Give the gift and
    // score their own line, keeping the sender legible at 36% scene width.
    const height=who?457:343
    return frame(height,pad(height)+badge(85,75,67,streak?'flame':'gift')+title(144,96,head,57,443)+hr(50,132,540)+
     art(149,235,188)+(right?title(277,226,amount,streak?93:59,304)+note(277,303,what,49,304):title(277,254,what,55,304))+
     (who?hr(50,335,540)+sender(65,417,60,516):''))
   }
   if(k==='feed'||id==='chatDock'){
    const list=d.feed.slice(0,f.limit),chat=id==='chat',gift=id==='giftFeed',time=id==='chatDock'&&f.timestamps!=='Hide'
    const compact=mode==='Side rail',separate=mode==='Bubbles',single=mode==='Latest only'
    if(single)list.length=Math.min(1,list.length)
    else if(f.flow==='Bottom')list.reverse()
    const start=single?0:80,step=compact?82:single?160:separate?137:116
    const total=start+(list.length?list.length*step:115)+(single||separate?0:25)
    const eyebrow=single?'':badge(65,49,51,gift?'gift':'chat')+title(110,64,head,40,465)
    const body=(!separate?pad(total):pad(86))+eyebrow+list.map(([user,msg,e,at],i)=>{
     const alias=f.author==='Anonymous'?'Viewer':user,ev=e||(chat?'Chat':gift?'Gift':msg||'Chat')
     const type=kindFor(ev),y=start+i*step,mid=y+step/2,x=separate&&i%2?88:72,n=compact?52:single?88:71
     const photo=f.author!=='Anonymous'&&face(alias,i,x,mid,n,gift?'':type)
     const meta=time?at||'—':(chat||gift||ev===msg?'':ev)
     const avatar=photo||badge(x,mid,n,type)
     let row=separate?pad(step,602,10+x-72,y+7):!single?hr(48,y,545):''
     if(gift&&photo)row+=tile(String(msg).split(' ×')[0],x+27,mid+23,42)
     if(compact)return row+line('M31 '+(mid-21)+'v42',tone(type),6)+avatar+title(116,mid+12,alias,33,141)+note(273,mid+12,msg,32,time?221:312)+(time?note(581,mid+10,meta,22,79,'end'):'')
     const left=x+n*.5+27
     return row+avatar+title(left,mid-7,alias,single?42:37,(meta?435:577)-left)+
      (meta?note(576,mid-8,meta,27,126,'end'):'')+note(left,mid+(single?44:37),msg,single?40:35,576-left)
    }).join('')
    return frame(total,body+(list.length?'':(separate?pad(114,620,10,87):'')+note(320,start+72,gift?'Waiting for gifts':chat?'Waiting for chat':'Waiting for events',36,466,'middle')))
   }


   if(k==='alert'||k==='latest'){
    const label=id==='last'?event:head,who=person,quote=id==='spot'
    const portrait=(x,y,n)=>face(who,0,x,y,n,kind)||(f.aliasMark==='Initial'?dot(x,y,n*.45,hue)+
     T(x,y+n*.16,Array.from(who.replace(/^@/,'')).slice(0,2).join('').toUpperCase(),n*.44,n*.77,'middle',readable('#ffffff',hue),650):badge(x,y,n,f.aliasMark==='Star'?'star':kind))
    if(mode==='Arrival crest'||mode==='Pennant'){
     const crest=mode==='Arrival crest'
     return frame(crest?303:240,pad(crest?303:240,crest?553:620,crest?44:10)+portrait(320,crest?85:68,crest?100:77)+
      title(320,crest?213:169,who,crest?55:50,465,'middle')+note(320,crest?266:214,label,crest?40:36,463,'middle'))
    }
    if(mode==='Name burst'||mode==='Name tag'){
     return frame(109,pad(109)+portrait(66,54,62)+title(121,69,who,42,194)+note(590,67,label,35,256,'end'))
    }
    if(quote){
     if(mode==='Voice line')return frame(208,pad(208)+portrait(84,74,84)+title(157,78,who,42,220)+
      seq(15,i=>{const z=[13,31,19,54,33,10,29][i%7];return line('M'+(397+i*13)+' '+(66-z/2)+'v'+z,solid,7,.86)})+
      note(59,159,d.message,42,516))
     if(mode==='Quote card')return frame(250,pad(250)+badge(67,53,48,'chat')+title(110,65,head,35,438)+hr(45,90,540)+portrait(93,158,90)+title(168,151,who,43,401)+note(168,205,d.message,38,407))
     return frame(148,pad(148)+portrait(79,74,86)+title(154,65,who,41,245)+note(590,60,head,27,174,'end')+note(154,112,d.message,36,438))
    }
    if(mode==='Welcome ribbon'||mode==='Calling card'){
     return frame(197,pad(197)+portrait(99,98,126)+note(197,79,label,36,381)+title(195,144,who,58,388))
    }
    return frame(147,pad(147)+portrait(83,73,89)+title(154,65,k==='latest'?label:who,40,433)+note(154,111,k==='latest'?who:label,38,436))
   }
   if(k==='level'||k==='badge'){
    const points=id==='pointCard',newArrival=id==='giftEntry'||id==='subEntry',random=id==='randomRank'
    const score=points?Math.floor(v/f.every)+1:v,caption=points?num(v)+' pts':random?d.badge:newArrival?head:'Level '+num(score)
    const label=points?'Level '+num(score):newArrival?'':head
    const frac=points?v%f.every/f.every:random||newArrival?1:Math.min(1,v/Math.max(1,Math.ceil(v/10)*10))
    const mark=(x,y,n)=>face(person,0,x,y,n,'star')||badge(x,y,n,'star')
    if(mode==='Honours')return frame(250,pad(250)+dial(135,126,82,frac,10)+mark(135,126,110)+note(252,79,label||caption,34,331)+title(252,148,person,56,325)+(label?note(252,200,caption,37,321):''))
    if(mode==='Ribbon medal')return frame(298,pad(298)+mark(320,82,95)+title(320,205,person,55,482,'middle')+note(320,256,[label,caption].filter(Boolean).join(' · '),38,509,'middle'))
    if(mode==='Broadcast pin')return frame(119,pad(119)+mark(75,59,71)+title(137,73,person,40,208)+note(584,73,caption,36,216,'end'))
    return frame(158,pad(158)+mark(86,78,87)+title(154,66,person,39,259)+note(590,65,caption,34,167,'end')+note(154,111,label,32,429)+bar(154,127,424,7,frac))
   }
   const digits=x=>f.digits==='Exact'?String(Math.floor(+x||0)).replace(/\B(?=(\d{3})+(?!\d))/g,','):num(x)
   if(k==='counter'){
    const label=id==='giftCount'&&f.selected!=='Any gift'?f.selected:head
    if(mode==='Counter seal')return frame(341,pad(341,435,103)+badge(320,88,105)+title(320,218,digits(v),88,334,'middle')+note(320,290,label,44,345,'middle'))
    if(mode==='Score tape')return frame(156,pad(156)+badge(84,78,90)+note(159,89,label,38,203)+chip(377,32,218,90)+title(487,96,digits(v),55,181,'middle'))
    if(mode==='Digits')return frame(213,pad(213)+note(50,62,label,39,407)+badge(554,76,74)+title(44,185,digits(v),96,495,'start',570))
    return frame(127,pad(127)+badge(82,63,77)+title(146,77,label,39,242)+title(592,84,digits(v),61,180,'end',580))
   }
   if(id==='stats'){
    const tower=mode==='Stat tower',pulse=mode==='Pulse trio',labels=['Viewers','Likes','Follows'],keys=['eye','heart','follow'],h=tower?363:pulse?231:151
    return frame(h,pad(h)+seq(3,j=>{
     const x=130+190*j,y=75+106*j
     return tower?(j?hr(50,y-53,534):'')+badge(83,y,73,keys[j])+title(145,y+15,labels[j],41,216)+title(586,y+17,digits(d.stats[j]),54,189,'end',590):
     (j?line('M'+(x-95)+' 43v'+(h-86),base,1.6,.15):'')+(pulse?badge(x,62,62,keys[j]):'')+note(x,pulse?130:54,labels[j],31,159,'middle')+title(x,pulse?199:121,digits(d.stats[j]),51,166,'middle')
    }))
   }

   if(id==='playing'){
    const song=d.song,user=song?.user,credit=f.credit!=='Hide'&&user?('From '+user):''
    const track=song?.title||'Off air',artist=song?.artist||'Queue a request'
    const intro=(x,y)=>title(x,y,head,33,credit?243:397)+(credit?note(583,y,credit,28,193,'end'):'')
    if(mode==='Compact')return frame(116,pad(116)+badge(73,58,72,'music')+title(137,72,track,40,222)+note(589,71,artist,34,208,'end'))
    if(mode==='Sleeve'){
     return frame(341,pad(341)+intro(55,69)+hr(52,98,532)+badge(160,215,179,'music')+title(283,204,track,51,291)+note(283,260,artist,36,291))
    }
    if(mode==='Marquee')return frame(207,pad(207)+badge(75,64,62,'music')+intro(124,78)+hr(47,109,538)+title(52,169,track,47,289)+note(588,168,artist,34,215,'end'))
    if(mode==='Now & next'){
     const nextSong=songs54.ready()[0]?.title
     return frame(245,pad(245)+badge(92,95,108,'music')+intro(177,69)+title(177,131,track,44,234)+note(586,130,artist,32,156,'end')+
      hr(51,158,533)+title(56,210,'Next',34,103)+note(171,210,nextSong||'Queue empty',34,395))
    }
    if(mode==='Turntable'){
     const disc=dot(128,119,84,'#171923')+seq(4,j=>ring(128,119,38+10*j,'#a4acb8',1.3,.25))+dot(128,119,32,tone('music'))+dot(128,119,8,paper)
     return frame(235,pad(235)+disc+intro(247,69)+title(245,136,track,48,328)+note(245,189,artist,38,326))
    }
    const eq=seq(5,i=>{const z=[19,52,35,68,29][i];return line('M'+(472+i*25)+' '+(107-z/2)+'v'+z,song?tone('music'):sub,12,song?1:.5)})
    return frame(221,pad(221)+badge(88,110,98,'music')+note(167,61,head,32,259)+title(167,129,track,49,267)+note(167,179,artist,32,386)+eq)
   }
   if(k==='queue'||k==='requests'||k==='pitch'){
    const music=k==='requests',join=k==='queue',first=mode==='Up next',simple=mode==='Pack original'
    const list=music?d.tracks:join?d.queue.map((x,i)=>[x,i?'Waiting':'Next']):d.ideas.map(([x,s])=>[x,num(s)+(s===1?' vote':' votes')])
    const label=join&&d.current?'Up · '+d.current:k==='pitch'&&d.closed?'Voting closed':head
    const cue=join?list.length+' / '+Math.min(50,c.target):music?list.length+' queued':'!pick 1–4'
    const intro=badge(67,54,52,music?'music':join?'follow':'chat')+title(111,68,label,41,282)+note(585,67,cue,32,179,'end')+hr(49,95,538)
    const credit=r=>music&&f.credit==='Show'&&r[2]?'From '+r[2]:''
    if(!list.length){
     const h=first?247:simple?175:194
     return frame(h,pad(h)+intro+note(320,(h+100)/2+8,join?'!join to play':music?'No titles queued':'!pitch an idea',38,498,'middle'))
    }
    if(first){
     const top=k==='pitch'?[...list].sort((a,b)=>parseInt(b[1])-parseInt(a[1]))[0]:list[0],next=list.find(q=>q!==top)
     return frame(306,pad(306)+intro+title(51,155,top[0],51,511)+note(52,206,top[1],35,credit(top)?241:500)+(credit(top)?note(589,206,credit(top),29,271,'end'):'')+
      hr(51,228,532)+note(56,273,next?'Then · '+next[0]:'End of queue',34,526))
    }
    const rows=list.slice(0,simple?3:music?5:4),s=music?115:simple?75:89
    const h=116+rows.length*s
    return frame(h,pad(h)+intro+rows.map((row,j)=>{
     const y=95+j*s
     return (j?hr(52,y,533):'')+(simple?'':note(69,y+s*.5+12,j+1,32,39,'middle'))+
      title(simple?53:114,y+(music?48:s*.5+13),row[0],39,music?300:316)+note(588,y+(music?47:s*.5+13),row[1],31,143,'end')+
      (music?note(115,y+88,credit(row),30,435):'')
    }).join(''))
   }
   if(k==='arena'||k==='duel'||k==='forecast'){
    const poll=id==='poll'||id==='prediction',paired=id==='roomScore'&&f.teams==='2 v 2',multi=id==='roomScore'&&f.teams==='Open field'
    const scores=k==='duel'?[v,d.target]:atlas60.tally(d,f),names=k==='duel'?[c.a,c.b]:d.contestants
    const total=scores.reduce((a,b)=>a+b,0),gap=scores[0]-scores[1],victor=d.closed&&d.result?d.result==='a'?0:1:-1
    const titleText=k==='forecast'?f.query:head
    const status=k==='arena'?(d.closed?(d.tie?'Draw':'Final'):'R'+d.wave)+' · '+d.wins.join('–'):poll?d.closed?victor<0?'Locked':'Answer '+(victor?'B':'A'):num(total)+(total===1?' vote':' votes'):gap?'Lead '+num(Math.abs(gap)):'Even'
    const proportion=i=>total?scores[i]/total:1/scores.length
    const score=i=>{
     const delta=scores[i]-Math.max(...scores.filter((s,n)=>n!==i))
     return f.measure==='Percent'?(total?i===1&&!multi?100-Math.round(100*proportion(0)):Math.round(proportion(i)*100):0)+'%':f.measure==='Difference'?(delta>0?'+':delta<0?'−':'')+num(Math.abs(delta)):num(scores[i])
    }
    const name=i=>(victor===i?'✓ ':'')+(paired?names[i]+' + '+names[i+2]:names[i])
    const intro=badge(68,53,54,'poll')+title(113,67,titleText,40,280)+note(590,66,status,33,181,'end')+hr(44,92,550)
    const team=i=>i%2===0?tone('poll'):c.branded?u.detail:'#ed6845'
    const n=scores.length
    if(mode==='Duel towers'){
     const w=550/n
     return frame(431,pad(431)+intro+seq(n,i=>{
      const x=45+w*(i+.5),h=164*proportion(i)
      return chip(x-37,181,74,166,base,.085)+panel(x-37,347-h,74,h,team(i),19)+title(x,158,score(i),39,w-9,'middle')+note(x,394,name(i),35,w-6,'middle')
     }))
    }
    if(n===2&&['Versus','Split vote','Pack original'].includes(mode)){
     const last=mode==='Pack original',versus=mode==='Versus',ht=last?190:261
     const z=548*proportion(0)
     return frame(ht,pad(ht)+intro+seq(2,i=>{
      const x=last?i?590:53:i?464:176,align=last?i?'end':'start':'middle'
      return last?title(x,147,name(i)+'  '+score(i),37,251,align):note(x,141,name(i),34,227,align)+title(x,205,score(i),54,217,align)
     })+(versus?dot(320,170,28,base,.09)+title(320,178,'vs',27,40,'middle'):'')+
      panel(46,ht-37,548,14,team(1),7)+panel(46,ht-37,z,14,team(0),7)+line('M'+(46+z)+' '+(ht-38)+'v16',paper,5))
    }
    const breakdown=mode==='Breakdown',step=breakdown?116:mode==='Pack original'?75:97
    const order=Array.from({length:n},(_,i)=>i)
    if(multi)order.sort((x,y)=>scores[y]-scores[x])
    const height=117+step*n
    return frame(height,pad(height)+intro+order.map((i,j)=>{
     const y=94+j*step
     return (j?hr(51,y,538):'')+dot(66,y+41,10,team(i))+title(93,y+55,name(i),38,308)+title(584,y+55,score(i),39,154,'end')+
      (paired&&breakdown?note(104,y+97,num(d.totals[i])+' + '+num(d.totals[i+2]),29,194):'')+
      (step>80?bar(paired&&breakdown?320:94,y+72,paired&&breakdown?248:479,10,proportion(i),team(i)):'')
    }).join(''))
   }

   return false
  }


  // Rule alerts and the Follow preview use this same wrapped, measured plate.
  function alert(c,e,title,body,pic,logo,media,uid){
   const {primary:p,secondary:s,edge,accent:a}=c,kind=kindFor(e.event),hue=specific(c)?p:colors[kind]
   const base=readable(c.ink,s),sub=mix(base,s,.16),T=writer(c)
   const showPhoto=c.viewerFace==='On'&&e.event!=='Countdown'&&!!e.user
   const left=logo&&c.logo==='Left',right=logo&&!left,z=Math.min(97,c.logoSize)
   const inset=edge.shape==='Pill'?61:37
   const mark=left?z+17:0,lead=left&&!pic&&!showPhoto?0:111,x=inset+mark+lead
   const available=640-x-inset-(right?z+14:0)-(pic&&showPhoto?95:0),size=Math.max(30,Math.min(58,c.size)),detail=34
   const rows=['']
   gxMeasure.font='480 '+detail+'px '+family(c,gxFonts[c.font]||gxFonts.Sans)
   for(const word of body.split(/\s+/)){
    const i=rows.length-1,phrase=(rows[i]+' '+word).trim()
    if(rows[i]&&gxMeasure.measureText(phrase).width>gxPictures.wrap(c,available)&&i<3)rows.push(word)
    else rows[i]=phrase
   }
   const h=104+size+(rows.length-1)*42,mid=h/2,pad=edges.pad(edge),W=640+pad*2,H=h+pad*2
   const shape=at(9,7,surface(622,h-14,uid+'pane',edge,gxTexture({...c,branded:true},622,h-14,uid+'pattern',p,a),p,s))
   const image=(src,x,w)=>`<image x="${x}" y="${mid-w/2}" width="${w}" height="${w}" href="${esc(src)}" preserveAspectRatio="xMidYMid meet"/>`
   const app=showPhoto?avatar(c,0,e.user,inset+mark+45,mid,88,hue,kind,uid+'avatar'):
    pic||left?'':icon(kind,hue,inset+46,mid,92,uid+'icon')
   const art=app+(logo?image(logo,left?inset:640-inset-z,z):'')+(pic?media(pic,e,src=>image(src,showPhoto?640-inset-(right?z+14:0)-85:inset+mark,showPhoto?85:92)):'')
   const y=21+size
   const text=T(x,y,title,size,available,'start',base,650)+rows.map((s,i)=>T(x,y+45+i*42,s,detail,available,'start',sub,480)).join('')
   const inside='<g class="castPanel">'+shape+'</g><g class="castText">'+art+text+'</g>'
   return {innerHeight:h,inside,h:H*640/W,svg:`<svg xmlns="http://www.w3.org/2000/svg" class="castAlert cast1" data-look140="2-5" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${at(pad,pad,edges.wrap(edge,inside))}</svg>`}
  }
  const css=`
  [data-look140="2-5"] :is(.castPanel,.castText){animation:none!important}
  [data-look140="2-5"] .portrait144 > [data-face71] > path:first-child{stroke:#fff;stroke-width:3}
  [data-look140="2-5"] .portrait144 > [data-face71] > path:nth-child(2){stroke-opacity:.18;stroke-width:2}
  [data-look140="2-5"] .portrait144 > [data-face71] > path:nth-child(3){stroke-dasharray:none;stroke-opacity:.34;stroke-width:2}
  [data-look140="2-5"] .portrait144 [data-initial71] text{font-family:-apple-system,BlinkMacSystemFont,system-ui,sans-serif!important;font-weight:600!important}
  [data-look140="2-5"] :is(.skim60,.glint71,.mnSweep,.vapor140){animation:none!important;opacity:0}
  [data-look140="2-5"] .gxDrift,[data-look140="2-5"]+.prizeBox.gxDrift{animation:none!important}
  [data-look140="2-5"][data-mx=Off] :is(.gxRise,.gxPop,.gxLift),.prizeStage.muted144{animation:none!important}
  [data-look140="2-5"][data-mx=Off].rxOut .rxPlay{animation:rxStill var(--time) both}
  @media(prefers-reduced-motion:no-preference){
   @keyframes notice144{0%{transform:translateY(-12px) scale(.976);opacity:0}61%{transform:translateY(1px) scale(1.002);opacity:1}100%{transform:none;opacity:1}}
   @keyframes breathe144{0%,32%,100%{fill-opacity:1}68%{fill-opacity:.845}}
   @keyframes acknowledge144{0%{transform:scale(.94)}60%{transform:scale(1.027)}100%{transform:none}}
   @keyframes dismiss144{0%,91%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-6%)}}
   [data-look140="2-5"][data-idle=On]:not([data-mx=Off]) :is(.app144>g>path:last-child,.portrait144 [data-initial71] path,[data-material="frost"]>path:nth-child(3)){animation:breathe144 var(--breath144,5.8s) ease-in-out infinite}
   [data-look140="2-5"][data-ms=Fast]{--arrival144:.33s;--breath144:4.6s}
   [data-look140="2-5"][data-ms=Slow]{--arrival144:.54s;--breath144:7.1s}
   [data-look140="2-5"][data-mx=Subtle]{--arrival144:.31s}
   [data-look140="2-5"][data-mx]:not([data-mx=Off]) .gxRise,.prizeStage.notify144.gxRise,.rxOut.native144:not([data-mx=Off])>.rxPlay>.castAlert{
     transform-box:fill-box;transform-origin:center;animation:notice144 var(--arrival144,.415s) cubic-bezier(.2,.75,.35,1) backwards}
   [data-look140="2-5"][data-mx]:not([data-mx=Off]) .fired60 .app144>g:last-child>path:last-child{transform-box:fill-box;transform-origin:center;animation:acknowledge144 .35s ease-out}
   .rxOut.native144:not([data-mx=Off])>.rxPlay{animation:dismiss144 var(--time) both}
   #widgetCanvas.adjusting [data-look140="2-5"] .gxRise,#widgetCanvas.adjusting .notify144{animation:none}
  }
  @media(prefers-reduced-motion:reduce){
   [data-look140="2-5"] :is(.gxRise,.gxLift,.gxPop,.app144,.portrait144),.prizeStage.notify144,.prizeStage.muted144{animation:none!important}
  }`
  return {active,paper,text,blue,mix,readable,family,surface,draw,alert,css}
 })()

 function skin(which,w,h,id,edge,texture,quiet,p,s,a,ink){
  if(which==='glass')return notice.surface(w,h,id,edge,texture,p,s)
  const r=which==='alloy'?10:which==='night'?22:which==='garden'?34:26,mid=h/2
  const shape=edge.shape!=='Theme'?edges.path(edge,w,h):which==='cloud'?pillow(w,h):arcShape(w-2,h-2,r)
  let defs=`<clipPath id="${id}rim140"><path d="${shape}"/></clipPath>`,v='',above='',rim=''
  const g=(n,cols,dir)=>{defs+=blend(id+n,cols,dir);return 'url(#'+id+n+')'}
  const rimPath=(c,z=2,o=1)=>{rim=line(shape,c,z,o)}
  const white='#ffffff',shade='#11182b',m=w/2
  if(which==='garden'){
    const tone=g('air',[[white,.76],[s,.06],[p,.09]],'d')
    v=path(shape,s,.985)+path(shape,tone)+line(shape,p,15,.19)+line(shape,white,9,.9)+line(shape,p,6,.5)
    v+=line(`M10 ${h-14}Q100 ${h-91} 159 ${h+15}M${w-123} 4Q${w-80} 29 ${w-10} 0`,p,2,.32)
    v+=at(6,h-10,spray(p,a),.53,-25)+at(w-10,11,spray(p,a),quiet?.48:.66,139)
    v+=at(w-58,-2,blossom(a),.32,-25)+at(41,h,blossom(p),.25,12)
    rimPath(p,1.5,.66)
  }else if(which==='cloud'){
    const blush=g('blush',[[white,1],[s,.2],[s,0],[a,.48],[p,.3]],'v')
    const cord=g('cord',[[p,.65],[a],[p,.72]],'d')
    v=path(shape,s,.995)+path(shape,blush)+line(shape,white,24,.66)+line(shape,cord,14,.49)+line(shape,'#ffebed',6,.93)
    v+=seq(4,j=>dot((j<2?0:w)+(j%2?19:-5),j%2?0:h,j%2?20:37,white,.42))
    above=at(w-23,h*.27,dance('puff',dot(0,0,8,white,.8)+dot(-12,-9,4,p,.68)+dot(9,13,3,p,.5),-.6),quiet?.45:.8)
    rimPath(p,1.8,.87)
  }else if(which==='glaze'){
    const gold=g('gold',[[a],[white],['#ffbd50'],['#ffffc6'],[a]],'d')
    const syrup=g('syrup',[[p,.54],[s,.06],[s,.02],[p,.21]],'d')
    v=path(shape,s,.98)+path(shape,syrup)+line(shape,p,14,.5)+line(shape,gold,6,.83)
    const track=`M-22 ${h*.82}Q-1 ${-h*.44} 236 0M${w-177} ${h+7}Q${w+4} ${h+10} ${w+4} ${mid*.7}`
    v+=line(track,gold,2,.64)+path(`M0 0H${w}V6Q${m} ${h*.24} 0 9Z`,white,.065)
    v+=seq(11,i=>dot((i+1)*w/12,i%2?h-8-(i%3):7+i%5,(i%3===1)?2:1.25,'#ffeaaf',.53))
    above=star(w-21,h*.27,quiet?7:14,'#ffe6b5',-.4)+star(19,h-16,quiet?6:11,white,-1.8)
    if(!quiet)above+=star(w-39,h*.3+11,6,p,-2.2)
    rimPath('#5b2559',2.1)
  }else if(which==='alloy'){
    const satin=g('satin',[[white,.92],[s,.18],[s,.03],['#304858',.12],[white,.94],['#4b5c73',.22]])
    const silver=g('silver',[[ink,.34],[white],[ink,.49],[white]],'h')
    v=path(shape,s)+path(shape,satin)+line(shape,silver,4,.72)
    const latch=`M10 ${mid*.48}V${h-mid*.48}`
    v+=line(latch,white,7,.95)+line(latch,ink,4,.88)+dance('strobe',line(latch,p,3))
    // Debossed scale at the lower right. No moving texture under text.
    v+=seq(9,i=>line(`M${w-24-i*7} ${h-5}v-${i%4===0?6:3}`,ink,1.7,.47))
    v+=line(`M38 3H${w-19}`,white,2,.84)
    rimPath('#162538',1.7,.69)
  }else if(which==='night'){
    const dusk=g('dusk',[[p,.2],[s,.025],[s,.03],[a,.125]],'h')
    const inked=g('inked',[[a],[p],[ink,.3],[p],[a]],'d')
    v=path(shape,s,.97)+path(shape,dusk)
    const horizon=`M0 ${h+7}Q${m*.75} ${h-12} ${w+9} ${h+2}`
    v+=line(horizon,inked,10,.26)+line(horizon,inked,4,.7)+line(`M15 2H${w*.36}`,p,3,.76)
    const moon=path('M-3 -10A10 10 0 1 0 9 5A10 10 0 0 1 -3 -10',a)
    above=at(w-18,14,dance('moon',moon),quiet?.52:.73,-8)+star(w-15,10,quiet?2:4,white,-.7)
    rimPath(inked,2.6,.94)
  }
  return '<defs>'+defs+'</defs><g clip-path="url(#'+id+'rim140)">'+v+texture+'</g>'+above+(edge.border!=='Off'?edges.rim(edge,shape):rim)
 }


 function pet(f,d,mode,a,b,head,r,clear,rail){
  const key=({Orbit:'standard',Luna:'coach',Spark:'edit',Muse:'artist'})[f.finish]||'standard'
  const jet=mode==='Jet pack',dock=!jet&&mode==='Charging dock'
  const color=({standard:'#35eafd',coach:'#15ffe1',edit:'#ff83c1',artist:'#ffe28e'})[key]
  const label=head==='Pip'||head==='Studio pet'?'GIX':head
  const el=(x,y,rx,ry,c,o=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}"/>`
  const shadows=el(320,369,132,17,'#030612',.38)+dance('reflect',el(320,365,105,11,color,.39))
  const orbit=dance('drone',seq(2,i=>at(i?263:377,320,path('M-19 -49Q-3 70 13 2L14 -42Z',color,.45)+path('M-5 -39V10L5 -36Z','#fff',.86),1,i?9:-9)))
  const dockBase=el(320,371,144,26,'#0a0f21')+el(320,362,144,26,'#ecf1ff')+el(320,361,130,21,'#222842')+el(320,360,110,18,color,.8)
  const nameTag=dock?path('M173 359H467L445 388H195Z','#111628')+rail(204,366,232,14,r,10):rail(156,464,328,15,r,10)
  const size=jet?333:dock?344:371
  const sparkles=star(482,189,15,color,-.6)+star(166,105,10,'#fff9e7',-1.8)+star(150,291,11,b,-2.1)
  const tick=d?.success?seq(7,i=>at(320,181,star(0,-178,10+i%3*3,i%2?color:'#ffe98c',-i*.45),1,-81+i*27)):''
  const loc=at(320,jet?172:dock?190:183,dance('companion',gem(key,size)))
  return shadows+(jet?orbit:dock?dockBase:'')+sparkles+tick+loc+clear(320,dock?450:441,label,49,465)+nameTag
 }
 const styleKeys=['','cute','minimal','gamer','other','','world']
 const look=c=>String(c.pack||0)+'-'+(Number(c[styleKeys[c.pack]])||0)
 const liveLooks=[[1,1],[1,2],[1,3],[1,4],[2,1],[2,2],[2,3],[2,5],[3,1],[3,2],[3,3],[3,4],[4,1],[4,2],[4,3],[4,4],[6,0],[6,1],[6,2],[6,3],[6,4]]
 // Demo picks span the same active looks as the editor without changing a scene.
 function sample(t,offset){
  const pick=Number.isSafeInteger(offset)&&liveLooks[offset]?offset:0
  const [i,v]=liveLooks[pick<16?((pick%4)*4+(pick>>2)):pick]
  const c=dress(initialWidget(t,true),i,true)
  c[styleKeys[i]]=v
  c.vertical=true;c.size=streamSize(t);c.position=atlas60.frame(t.id)?'Centre':'Camera seam'
  return c
 }
 function next(c,direction){
  const list=liveLooks,idx=list.findIndex(([i,v])=>i===c.pack&&v===c[styleKeys[i]])
  let dest=idx+direction
  if(idx<0){
   const k=familyKey(c.pack)
   const start=list.findIndex(([i])=>i===k)
   dest=direction>0?Math.max(start,0):Math.max(start,0)-1
  }
  const [i,v]=list[(dest+list.length)%list.length]
  return {i,key:styleKeys[i],v}
 }
 function title(c){
  const i=c.pack,s=i===5?5:c[styleKeys[i]]||0
  const book=[[],confection,minimalNames,gamerNames,otherNames,otherNames,gxWorld.names]
  return book[i]?.[s]||'Original'
 }
 function controls(c,scene=false){
  const tag=scene?'layer':'overlay'
  const btn=(n,label)=>`<button type="button" data-cycle140="${n}" aria-label="${label} ${tag} style" title="${label} · ${esc(title((({i,key,v})=>({pack:i,[key]:v}))(next(c,n))))}" onclick="finish140.change(${n},${scene})"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round"><path d="${n<0?'M14.5 6l-6 6 6 6':'M9.5 6l6 6-6 6'}"/></svg></button>`
  return `<div class="stepLook140" data-scene="${+scene}" role="group" aria-label="Cycle just this ${tag}"><small>${scene?'Selected layer':'Overlay style'}</small>${btn(-1,'Previous')}<b aria-live="polite">${esc(title(c))}</b>${btn(1,'Next')}</div>`
 }
 function change(n,scene){
  if(n!==1&&n!==-1)return
  const q=`.stepLook140[data-scene="${+scene}"] [data-cycle140="${n}"]`
  const top=document.querySelector(q)?.getBoundingClientRect().top
  if(scene)mixer.cycle140(n)
  else{
   if(!widgetConfig)return
   const c=widgetConfig,{i,key,v}=next(c,n)
   const changed=dress(c,i)
   if(c.keepFont)changed.font=c.font
   if(c.manualHighlight)changed.color=c.color
   if(c.manualInk)changed.ink=c.ink
   changed[key]=v;widgetConfig=changed;widgetDirty=true
   drawEditor();gxSync()
  }
  const dest=document.querySelector(q)
  if(dest){
   dest.focus({preventScroll:true})
   const delta=dest.getBoundingClientRect().top-top
   if(Number.isFinite(delta)&&Math.abs(delta)>1)scrollBy({top:delta,behavior:'instant'})
  }
 }
 // Type specific light signatures sit on the trim. No beam travels across text.
 function ambient(c,t,d,h,a){
  const pi=mx.props(c)
  if(!c.pack||pi.idle==='Off'||pi.intensity==='Off'||c.motion==='None'||t.id==='pet')return ''
  const kind=t.kind,code=look(c)
  if(['prize','jar','wall','hearts','burst','wheel'].includes(kind)||t.id==='giftAlert')return mx.ambient(c,t,d,h,a)
  const ratio=Math.min(1,Math.max(0,(Number(d.value)||0)/Math.max(1,d.target||1)))
  const b=c.branded?c.ink:code==='1-4'?'#ffc657':code==='4-3'?'#8cfff6':code==='1-2'?'#fff0d6':a
  const rank=kind==='rank'||kind==='league'||kind==='chart'
  const goal=kind==='goal'||kind==='challenge'
  const pixel=code==='1-3'||code==='2-1'||code==='4-1'||c.pack===5
  const sharp=c.pack===3||code==='4-4'
  const blink=(x,y,j=0)=>at(x,y,dance(pixel?'bit':sharp?'lock':code==='1-2'?'puff':'strobe',
    pixel?path('M-3 3v-6h6v6Z',a):sharp?path('M-7 3L-3 -3H6L2 3Z',a):dot(0,0,3.6,b),-j*.36))
  // The cue sits at the measured end of a bar or in a clear gutter.
  // Its silhouette and rhythm belong to this finish, never to the value itself.
  function accent(){
   switch(code){
    case '1-0':return at(0,0,blossom(a),.22)
    case '1-1':return dance('bit',line('M-7 1H0M3 1V-5H9V1Z',b,2))
    case '1-2':return dance('puff',path('M-7 3C-12 3 -11 -3 -6 -3Q-2 -11 3 -4Q11 -6 9 2Q6 4 -7 3',b)+line('M-8 2Q-2 5 8 2',a,1.8))
    case '1-3':return dance('bit',path('M-9 -4h3v-3h4v3h4v-3h4v3h3v6h-3v3H3v3H-3V5h-3V2h-3Z',a)+path('M-6 -3h3v2h-3Z','#fff'))
    case '1-4':return star(0,0,10,b)
    case '2-1':return dance('caret',path('M-6 1H6V4H-6Z',b))
    case '2-2':return dance('lock',line('M-10 -4v8M10 -4v8M-6 0H6',b,2)+dot(0,0,3.4,a))
    case '2-3':return blink(-5,0)+blink(5,0,2)
    case '2-5':return ring(0,0,8,b,.9,.56)+dance('vapor',dot(0,0,4.5,a)+dot(-1,-1,1.8,'#fff'))
    case '3-1':return dance('jewel',path('M-9 0L0 -7L9 0L0 7Z',a)+line('M-5 0L0 -4L5 0','#fff5d2',1.45))
    case '3-2':return seq(3,i=>at(7*i-7,0,dance('charge',path('M-5 4L0 -4H5L0 4Z',a),-.2*i)))
    case '3-3':return dance('lock',path('M-12 -3L4 -2L12 -6L3 4Z',a)+line('M-8 -3H3L10 -5','#f8faff',1.4))
    case '3-4':return dance('bit',line('M-13 3H-6L-1 -2H9',b,2)+dot(10,-2,3,a))
    case '4-1':return dance('bit',path('M-2 -7h4v5h5v4H2v5h-4V2h-5v-4h5Z',a)+dot(0,0,2,'#fff'))
    case '4-2':return dance('wave',line('M-13 2Q-7 -5 0 0T13 -2',a,3))
    case '4-3':return dance('reflect',line('M-10 2v-6h5M10 -2v6H5',b,1.7))+dot(0,0,2.5,a)
    case '4-4':return dance('lock',path('M-16 4L6 -4H15L-4 4Z',a))
    default:return blink(0,0)
   }
  }
  const packLight=accent()
  let v=''
  if(kind==='roll'&&h>300){
   // Reflected light beside the die. The number and faces never tumble on idle.
   v=star(158,146,13,b,-1.4)+star(458,60,10,a,-.4)+star(483,190,8,b,-.9)
  }else if(t.id==='compass'&&h>245){
   const position=at(320,96,dance('bearing',path('M-6 -80L0 -86L6 -80L0 -77Z',a)+line('M-8 80Q0 82 8 80',b,3)))
   v=position+at(157,99,packLight)+at(483,99,packLight)
  }else if(kind==='keys'){
   // An idle rim reflection avoids illuminating or depressing a key.
   const y=h>210?72:h-10
   v=seq(2,j=>at(j?592:48,y,dance('vapor',line('M-16 0H16',a,3)+dot(0,0,3.8,b),-j*.84)))
  }else if(kind==='arena'||kind==='survivor'){
   v=seq(2,i=>at(i?592:48,h-11,packLight))
  }else if(t.id==='disc'&&h>285){
   v=at(37,104,packLight)+at(603,104,packLight)
  }else if(kind==='pitch'||kind==='queue'||kind==='requests'){
   v=seq(3,i=>blink(16,25+i*11,i))
  }else if((kind==='trio'||kind==='vip')&&h>218){
   v=at(38,h-14,packLight)+at(602,h-14,packLight)
  }else if(kind==='chain'||kind==='odd'){
   v=seq(3,j=>at(292+j*28,h-9,dance('bit',line('M-7 0H7',a,3),-.39*j)))
  }else if(t.id==='giftCinema'&&!d.hidden&&d.n){
   v=seq(6,j=>star(j%2?602:38,h*(.28+.19*Math.floor(j/2)),12,j%2?a:b,-.59*j))
  }else if(goal&&h<178){
   const x=61+(640-122)*ratio
   v=at(x,h-9,packLight)+line(`M${x-13} ${h-9}h26`,b,2,.67)
  }else if(rank||kind==='feed'){
   const n=rank?3:4
   v=seq(n,i=>blink(15,Math.min(h*.45,28)+i*Math.min(15,h*.13),i))
  }else if(kind==='stats'||kind==='duel'){
   v=seq(kind==='duel'?2:3,i=>at((i+.5)*640/(kind==='duel'?2:3),h-8,dance('lock',line('M-16 0H16',a,2.6,.86),-.75*i)))
  }else if(kind==='timer'){
   v=at(607,18,dance('tick',line('M0 6V-6M6 0H-6',a,2)))+ring(607,18,9,b,1.3)
  }else if(['likes','song','nowPlaying','chat','pulse','count'].includes(t.id)||kind==='level'){
   v=seq(4,j=>at(565+j*9,h-9,dance('meter',path('M-2 0V-9H2V0Z',a),-.2*j)))
  }else if(!['frame','film','game','opening','camera'].includes(kind)&&h<=230){
   v=at(c.pack===1?36:596,h-10,packLight)
  }
  return v?`<g aria-hidden="true" opacity="${pi.intensity==='Subtle'?.52:.9}" data-signature="${kind}">${v}</g>`:''
 }
 const css=notice.css+`
 @media(prefers-reduced-motion:no-preference){
  @keyframes bearing140{0%,100%{transform:rotate(-13deg)}45%{transform:rotate(16deg)}84%{transform:rotate(-8deg)}}
  @keyframes caret140{0%,58%,100%{opacity:1}72%{opacity:.14}}
  @keyframes volt140{0%,67%,100%{opacity:.42}81%{opacity:1}}
  @keyframes wave140{0%,100%{transform:skewY(-8deg)}50%{transform:skewY(13deg) scale(.94)}}
  @keyframes flourish140{0%,100%{transform:rotate(-3deg)}38%{transform:rotate(5deg) scale(1.045)}75%{transform:rotate(1deg)}}
  @keyframes flash140{0%,100%{opacity:.5;transform:scale(.7) rotate(-9deg)}40%{opacity:1;transform:scale(1.08) rotate(13deg)}}
  @keyframes vapor140{0%,100%{transform:scale(.91);opacity:.66}58%{transform:scale(1.11);opacity:1}}
  @keyframes drift140{0%,100%{transform:translateY(2px) rotate(-1.5deg)}43%{transform:translateY(-4px) rotate(2deg)}73%{transform:translateY(-2px) rotate(.75deg)}}
  @keyframes gixPet140{0%,100%{transform:translateY(3px) rotate(.5deg)}39%{transform:translateY(-8px) rotate(-1.2deg)}67%{transform:translateY(-4px) rotate(-.5deg)}85%{transform:translateY(1px) rotate(.5deg)}}
  @keyframes facet140{0%,100%{transform:rotate(-5deg) translateY(2px)}35%{transform:rotate(5deg) translateY(-3px)}81%{transform:rotate(-1deg)}}
  @keyframes puff140{0%,100%{transform:translateY(3px) scale(.79);opacity:.67}47%{transform:translateY(-3px) scale(1.05);opacity:1}}
  @keyframes latch140{0%,67%,100%{transform:scaleX(1);opacity:.95}76%{transform:scaleX(.65);opacity:.35}}
  @keyframes status140{0%,100%{opacity:.4}40%{opacity:1}}
  @keyframes led140{0%,65%,100%{opacity:1}78%{opacity:.15}}
  @keyframes meter140{0%,100%{transform:scaleY(.37)}38%{transform:scaleY(1)}69%{transform:scaleY(.7)}}
  @keyframes clock140{to{transform:rotate(360deg)}}
  [data-idle=On]:not([data-mx=Off]) .f140{transform-box:fill-box;transform-origin:50% 50%;animation:var(--signature140,status140) var(--cycle140,3.9s) var(--ease140,ease-in-out) var(--lag140,0s) infinite}
  .bearing140{--signature140:bearing140;--cycle140:7s}
  .caret140{--signature140:caret140;--cycle140:2.6s;--ease140:steps(2,end)}
  .charge140{--signature140:volt140;--cycle140:3s}
  .wave140{--signature140:wave140;--cycle140:4.1s}
  .bloom140{--signature140:flourish140;--cycle140:6.4s}
  .nova140{--signature140:flash140;--cycle140:3.2s}
  .cloud140,.moon140{--signature140:drift140;--cycle140:5.2s}
  .jewel140{--signature140:facet140;--cycle140:5.4s}
  .puff140,.drone140{--signature140:puff140;--cycle140:3.1s}
  .vapor140,.reflect140{--signature140:vapor140;--cycle140:5.6s}
  .lock140{--signature140:latch140;--cycle140:3.8s}
  .bit140{--signature140:led140;--cycle140:3.1s;--ease140:steps(2,end)}
  .tick140{--signature140:clock140;--cycle140:8s;--ease140:steps(8,end)}
  .companion140{--signature140:gixPet140;--cycle140:5.7s}
  .meter140{--signature140:meter140;--cycle140:2.7s;transform-origin:center bottom!important}
  [data-mx=Subtle] .f140:not(.companion140){--signature140:status140}
  [data-mx=Subtle] .companion140{--signature140:drift140}
 }`
 const style=document.createElement('style')
 style.textContent=css;document.head.appendChild(style)
 return {notice,skin,ornaments,blossom,pet,css,ambient,look,next,controls,change,title,sample,count:liveLooks.length}
})()
