/* HATCH cinematic artwork layer. Retain the v2 gameplay state and controls. */
(()=>{
'use strict';
const previous=window.HatchScenes,base='art-v3/';
let root=null,active=false,heat=0,epoch=0,selected=null;
function art(scene){let v=Math.max(0,Number(scene.dataset.variant)||0);if(scene.classList.contains('home-scene'))return base+'home.webp';return base+(scene.dataset.scene==='egg'?'egg-'+(v%5):'dragon-'+(v%40))+'.webp'}
function mount(r){
 root=r;if(!active){previous?.mount(r);return}
 epoch++;previous?.mount(document.createElement('div'));
 const n=r.querySelector('.scene[data-scene]');selected=n;
 if(n){
  n.classList.remove('fallback');n.style.backgroundImage='';n.innerHTML='';
  const img=new Image();img.className='cinematic-subject';img.alt='';img.decoding='async';img.src=art(n);
  n.append(img);
  if(!n.classList.contains('home-scene')){
   const fx=document.createElement('span');fx.className='cinematic-shine';n.append(fx);
   const particles=document.createElement('span');particles.className='cinematic-embers';for(let i=0;i<12;i++){const e=document.createElement('i');e.style.setProperty('--x',((i*37)%97)+'%');e.style.setProperty('--delay',(-i*.49)+'s');e.style.setProperty('--duration',(3.8+(i%5)*.7)+'s');particles.append(e)}n.append(particles)
  }
  n.style.setProperty('--heat',heat);img.addEventListener('error',()=>{img.remove();n.classList.add('art-unavailable');n.style.backgroundImage='url(icon.svg)'},{once:true});
 }
 r.querySelectorAll('.dragon[data-a^="dragon:"]').forEach(card=>{const id=Number(card.dataset.a.split(':')[1]);if(!Number.isInteger(id)||id<0||id>=40)return;const glyph=card.querySelector('.dragon-glyph');if(!glyph)return;const im=new Image();im.className='dragon-portrait';im.loading='lazy';im.decoding='async';im.alt='';im.src=base+'dragon-'+id+'.webp';glyph.replaceWith(im)});
}
window.HatchScenes={mount,heat(v){heat=Math.max(0,Math.min(1,Number(v)||0));if(!active)previous?.heat(heat);else selected?.style.setProperty('--heat',heat)},get ready(){return active||!!previous?.ready}};
const check=new Image();check.onload=()=>{active=true;document.body.classList.add('art-v3');if(root)mount(root);else mount(document.querySelector('#screen'));};check.onerror=()=>{};check.src=base+'home.webp';
})();