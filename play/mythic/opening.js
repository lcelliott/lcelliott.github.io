import {cardBack} from './cards.js?v=1.3';
// Gesture-driven pack and card presentation. The economy remains in rules.js.
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
export function makeOpening({overlay,modal,pack,card,realms,colors,rarities,rc,sound,getOpening,finish,fmt,value}){
let timer=0;
function current(o){return getOpening()===o;}
function later(o,fn,ms){clearTimeout(timer);timer=setTimeout(()=>{if(current(o))fn()},ms)}
const rewardHold=[380,590,850,1150,1750,2700,3200,3750];
function burst(r){
 const scene=overlay.querySelector('.reveal-stage');if(!scene)return;
 scene.classList.add('revealed','reveal-tier-'+r);scene.style.setProperty('--burst',rc[r]);
 if(r<2||reduced())return;
 const frag=document.createDocumentFragment();
 for(let i=0;i<Math.min(36,6+r*4);i++){const p=document.createElement('i');p.className='reveal-spark';const a=i*2.39996,dist=85+Math.random()*125;p.style.setProperty('--dx',Math.cos(a)*dist+'px');p.style.setProperty('--dy',Math.sin(a)*dist+'px');p.style.setProperty('--delay',Math.random()*.15+'s');p.style.setProperty('--size',2+Math.random()*4+'px');frag.append(p);p.onanimationend=()=>p.remove()}
 scene.append(frag);
}
function gesture(el,{update,complete,initial=0,threshold=.92,distance=1,axis='x',relative=true}){
 let active=null,start=0,base=initial,progress=initial;
 function end(e,cancel=false){if(active!==e.pointerId)return;active=null;if(!cancel&&progress>=threshold){complete();return}update(progress,false);base=progress;}
 el.addEventListener('pointerdown',e=>{if(el.dataset.completed||active!==null||e.button>0)return;active=e.pointerId;start=axis==='y'?e.clientY:e.clientX;base=progress;el.setPointerCapture?.(active);update(progress,true);});
 el.addEventListener('pointermove',e=>{if(e.pointerId!==active)return;const p=axis==='y'?e.clientY:e.clientX;const delta=relative?Math.abs(p-start):p-start;progress=clamp(base+delta/distance);update(progress,true);if(progress>=threshold){active=null;el.dataset.completed='1';complete();}});
 el.addEventListener('pointerup',e=>end(e));el.addEventListener('pointercancel',e=>end(e,true));
}
function render(){
 const o=getOpening();if(!o)return;
 if(o.stage==='sealed'){
  modal('<div class="opening-copy"><div class="eyebrow">The seal awaits</div><h2>'+realms[o.k]+'</h2><p>Drag across the top seam to tear the foil.</p></div><div class="pack-scene" style="--realm:'+colors[o.k]+'"><div class="pack-shadow"></div><div class="inner-cards"><div class="stack-card sc3"></div><div class="stack-card sc2"></div><div class="stack-card sc1">'+cardBack()+'</div></div><div class="foil-body">'+pack(o.k,true)+'</div><div class="foil-strip"><span>MYTHIC</span></div><div class="tear-line"></div><div class="tear-target" id="tear" role="slider" tabindex="0" aria-label="Tear pack seam" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i>↔</i></div></div><div class="gesture-hint"><span>SWIPE TO RIP</span><div class="tear-meter"><i></i></div></div><button class="wide subtle" data-do="tear">Open without swiping</button>');
  const el=overlay.querySelector('#tear'),scene=overlay.querySelector('.pack-scene'),meter=overlay.querySelector('.tear-meter i');let last=0;
  gesture(el,{distance:Math.max(120,el.getBoundingClientRect().width*.82),update(p){o.tear=p;scene.style.setProperty('--tear',p);scene.style.setProperty('--tear-pct',p*100+'%');meter.style.width=p*100+'%';el.setAttribute('aria-valuenow',Math.round(p*100));if(p-last>.13){sound('foil');last=p;}},complete:tear});
  el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tear()}});
 }else if(o.stage==='emerging'){return;}
 else if(o.stage==='batch'){return;}
 else if(o.stage==='summary'){
  const best=o.ids.reduce((a,b)=>b%8>a%8?b:a),r=best%8;
  modal('<div class="eyebrow">The collection grows</div><h2>Pack complete</h2><div class="best-pull" style="--pull:'+rc[r]+'"><div class="eyebrow">BEST PULL OF THIS PACK</div><div class="best-pull-card">'+card(best,true)+'</div><strong style="color:'+rc[r]+'">'+rarities[r]+'</strong></div><div class="summary">'+o.ids.map(id=>card(id)).join('')+'</div><p>Total in-game value: '+fmt(o.ids.reduce((a,id)=>a+value(id),0))+' coins</p><button class="gold wide" data-do="finish">Return to packs</button>');
 }else{
  let id=o.ids[o.index],r=id%8,shown=o.stage==='shown';
  modal('<div class="opening-copy"><div class="eyebrow">CARD '+(o.index+1)+' / 5</div><h2 id="reveal-title">'+(shown?rarities[r]:'Turn your card')+'</h2><p id="reveal-sub">'+(shown?'Added to your collection':'Drag slowly to turn the card over.')+'</p></div><div class="card-counter">'+o.ids.map((_,i)=>'<i class="'+(i<=o.index?'on':'')+'"></i>').join('')+'</div><div class="reveal-stage"><div class="reveal-aura"></div><div class="flip-shell" id="flip" role="slider" tabindex="0" aria-label="Rotate card" aria-valuemin="0" aria-valuemax="180" aria-valuenow="'+(shown?180:0)+'"><div class="flip-object" style="--angle:'+(shown?180:0)+'deg"><div class="flip-back">'+cardBack()+'</div><div class="flip-front" style="--rarity:'+rc[r]+'">'+card(id,true)+'</div></div></div></div><div id="reveal-controls">'+(shown?nextControls(o):'<div class="gesture-hint"><span>← DRAG TO TURN →</span><div class="tear-meter"><i id="flip-meter"></i></div></div><button class="wide subtle" data-do="reveal">Turn card without swiping</button>')+'</div><button class="wide subtle" data-do="skip">Reveal all five cards</button>');
  if(!shown){
   const shell=overlay.querySelector('#flip'),obj=shell.querySelector('.flip-object'),meter=overlay.querySelector('#flip-meter');let edgeSound=false;
   gesture(shell,{distance:Math.max(115,shell.getBoundingClientRect().width*.75),update(p,drag){obj.style.transition=drag?'none':'transform .18s ease';obj.style.setProperty('--angle',p*180+'deg');obj.style.setProperty('--foil-x',(p*160-80)+'%');shell.setAttribute('aria-valuenow',Math.round(p*180));meter.style.width=p*100+'%';if(p>.48&&!edgeSound){edgeSound=true;o.flipPlayed=true;sound('flip');}},complete:reveal});
   shell.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();reveal()}});
  }
 }
}
function enableTilt(o){const el=overlay.querySelector('#flip'),obj=el?.querySelector('.flip-object');if(!el||!obj||reduced())return;let active=null;const move=e=>{if(o.stage!=='shown'||(e.pointerType!=='mouse'&&e.pointerId!==active))return;const b=el.getBoundingClientRect(),x=clamp((e.clientX-b.left)/b.width),y=clamp((e.clientY-b.top)/b.height);obj.style.transition='transform .08s linear';obj.style.setProperty('--tilt-y',(x-.5)*16+'deg');obj.style.setProperty('--tilt-x',(.5-y)*12+'deg');obj.style.setProperty('--foil-x',(x*150-75)+'%');obj.style.setProperty('--foil-y',(y*80-40)+'%');};const reset=()=>{active=null;obj.style.transition='transform .25s ease';obj.style.setProperty('--tilt-y','0deg');obj.style.setProperty('--tilt-x','0deg');obj.style.setProperty('--foil-x','0%');obj.style.setProperty('--foil-y','0%');};el.addEventListener('pointerdown',e=>{if(o.stage!=='shown')return;active=e.pointerId;el.setPointerCapture?.(active);move(e)});el.addEventListener('pointermove',move);el.addEventListener('pointerup',reset);el.addEventListener('pointercancel',reset);el.addEventListener('pointerleave',reset);}
function nextControls(o){return '<button class="gold wide" data-do="next">'+(o.index===4?'View all cards':'Next card')+'</button>';}
function tear(){const o=getOpening();if(!o||o.stage!=='sealed')return;o.stage='emerging';const scene=overlay.querySelector('.pack-scene');if(!scene){o.stage='hidden';render();return}scene.style.setProperty('--tear',1);scene.style.setProperty('--tear-pct','100%');scene.classList.add('ripped');overlay.querySelector('.gesture-hint')?.remove();const b=overlay.querySelector('[data-do="tear"]');if(b)b.disabled=true;sound('rip');later(o,()=>{sound('shuffle');scene.classList.add('cards-out')},880); // use separate completion timer
 setTimeout(()=>{if(current(o)&&o.stage==='emerging'){o.stage='hidden';render()}},1980);
}
function reveal(){const o=getOpening();if(!o||o.stage!=='hidden')return;o.stage='shown';const r=o.ids[o.index]%8;const skip=overlay.querySelector('[data-do=skip]');if(skip&&r>=5){skip.disabled=true;setTimeout(()=>{if(current(o)&&skip.isConnected)skip.disabled=false},rewardHold[r]);}const obj=overlay.querySelector('.flip-object');if(obj){overlay.querySelector('#flip').dataset.completed='1';obj.style.transition='transform .32s cubic-bezier(.2,.65,.25,1)';obj.style.setProperty('--angle','180deg');overlay.querySelector('#flip').setAttribute('aria-valuenow','180');}
 if(!o.flipPlayed)sound('flip');o.flipPlayed=false;later(o,()=>{if(o.stage!=='shown')return;sound('reveal',r);const h=overlay.querySelector('#reveal-title'),p=overlay.querySelector('#reveal-sub'),c=overlay.querySelector('#reveal-controls');if(h){h.textContent=rarities[r];h.style.color=rc[r];}if(p)p.textContent=r>=5?'Discovered · '+rarities[r]+' creature':'Added to your collection';if(c){c.innerHTML=nextControls(o);if(r>=5){const b=c.querySelector('button');b.disabled=true;setTimeout(()=>{if(current(o)&&o.stage==='shown'&&b.isConnected)b.disabled=false},rewardHold[r]-200);}}burst(r);enableTilt(o)},200);
}
function summary(){const o=getOpening();if(!o||!['shown','batch','hidden'].includes(o.stage))return;clearTimeout(timer);o.stage='summary';render();sound('best',Math.max(...o.ids.map(id=>id%8)));}
function revealAll(){const o=getOpening();if(!o||!['hidden','shown'].includes(o.stage))return;clearTimeout(timer);const first=o.stage==='shown'?o.index+1:o.index;const pending=o.ids.slice(first);o.stage='batch';sound('fan');modal('<div class="eyebrow">The collection grows</div><h2>Revealing your pack</h2><div class="batch-cards">'+o.ids.map((id,i)=>'<div class="batch-slot '+(i<first?'batch-open':'')+'" data-batch-index="'+i+'">'+(i<first?card(id):'<div class="batch-back">'+cardBack()+'</div>')+'</div>').join('')+'</div><p id="batch-caption" aria-live="polite">Turning the cards…</p><button class="wide subtle" data-do="batchFinish">Skip animation</button>');
let i=0;const step=()=>{if(!current(o)||o.stage!=='batch')return;if(i>=pending.length){later(o,summary,180);return;}const id=pending[i],index=first+i,slot=overlay.querySelector('[data-batch-index="'+index+'"]');sound('flip');if(slot)slot.classList.add('batch-turn');later(o,()=>{if(o.stage!=='batch')return;if(slot){slot.innerHTML=card(id);slot.classList.add('batch-open');slot.classList.remove('batch-turn');}sound('reveal',id%8);const label=overlay.querySelector('#batch-caption');if(label)label.textContent=rarities[id%8]+' · '+(index+1)+' / 5';i++;later(o,step, rewardHold[id%8]);},180);};later(o,step,360);}
return {render,tear,reveal,revealAll,summary};
}
