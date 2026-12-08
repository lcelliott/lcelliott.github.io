// Full-art collectible card system. No changes to card identity, rarity or economy.
const materials=[
['#a8afb4','#39444c','#eef0e9','IRON'],
['#83c9a3','#1b4737','#e7f5bb','JADE'],
['#6db8ed','#163b68','#dbf5ff','SAPPHIRE'],
['#b893ed','#45256a','#f4dbff','AMETHYST'],
['#e6b85f','#6c3817','#fff0b1','GILDED'],
['#f37983','#6b182f','#ffddc7','CRIMSON'],
['#7ce4ec','#1c6575','#f0ffff','ASTRAL'],
['#f4d991','#86594c','#fff6e4','ETERNAL']
];
const marks=[
'<path d="M-9 7 0-10 9 7M-5 2h10M0-10v-4" />',
'<path d="M-11 4Q-6-5 0 1T11 0M-11 9Q-6 0 0 6T11 5M0-11l4 6-4 4-4-4Z"/>',
'<path d="M0-12C4-5 12 1 5 8 1 12-8 8-9 2-10-2-4-6-5-10 0-7 1-4 0-12ZM0 0Q-5 8 1 9 6 6 0 0Z"/>',
'<path d="M0-12v24M-10-6l20 12M-10 6 10-6M-4-8 0-4l4-4M-4 8l4-4 4 4"/>',
'<path d="M0-12 11 0 0 12-11 0ZM0-7 6 0 0 7-6 0ZM-14 0h3m22 0h3"/>',
'<path d="M0-13 3-4 13 0 3 4 0 13-3 4-13 0-3-4ZM-8-8 8 8M-8 8 8-8"/>'];
const lore=[
["The forest answers its howl.","Warden of the ancient skies.","Stone remembers every oath.","A labyrinth given flesh.","One gaze turns courage to dust.","The old forest walks again.","Emerald flame guards the deepwood.","The roots of creation follow its steps."],
["Where coral hides, it hunts.","A song from beneath the tide.","The reef rises to defend itself.","A shadow beneath black water.","Its arms embrace entire ships.","The ocean bends beneath its wake.","Storms bow to its command.","Every head remembers the abyss."],
["Born among dying embers.","A spark with a wicked grin.","A mountain with a molten heart.","It follows the scent of smoke.","The sky ignites in its wake.","The earth cracks beneath its stride.","From ash, the sun is born again.","Even fire kneels before it."],
["It leaves no trace in snow.","Winter sings through its wings.","The mountain hides its footsteps.","An avalanche with a heartbeat.","A breath colder than moonlight.","Its wings carry an endless winter.","Even frost cannot silence its flame.","The last cold before the stars fade."],
["It moves between the shadows.","A whisper where light once lived.","It gallops through forgotten dreams.","Dark stone holds a restless soul.","Its heads feed on fading light.","The night opens at its command.","It swims between distant worlds.","Silence wears a crown."],
["A spark from a distant star.","Guardian of the silver moon.","Constellations follow its path.","The dawn burns in its mane.","Its heads hold ancient heavens.","Galaxies spiral beneath its wings.","Its fire renews the heavens.","Time itself bows to the eternal."]
];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mark=k=>'<svg viewBox="-16 -16 32 32" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+marks[k]+'</svg>';
function frame(r){
 let corners='';
 for(let i=0;i<4;i++){
 const t=['','translate(200 0) scale(-1 1)','translate(0 280) scale(1 -1)','translate(200 280) scale(-1 -1)'][i];
 corners+='<g transform="'+t+'"><path d="M8 42V17L17 8H45M12 35V20L20 12H35M8 25l8-8 9-9M16 31q-2-15 15-15M11 43l8-8 6 0M43 11l-8 8v6" stroke-width="1.05"/><path d="M12 12l5 1 1 5-5-1Z" fill="currentColor"/>'+(r>=3?'<path d="M19 8q3 16 17 17-15 4-16 16M8 19q16 3 17 17" stroke-width=".85"/><path d="M30 13l4 4-4 4-4-4Z" fill="currentColor"/>':'')+(r>=5?'<path d="M7 53q18-6 23-19Q17 40 12 30M53 7Q47 25 34 30Q40 17 30 12" stroke-width="1.1"/><path d="M9 47l3 5-3 5-3-5ZM47 9l5 3 5-3-5-3Z" fill="currentColor"/>':'')+'</g>';
 }
 return '<svg class="tc-frame" viewBox="0 0 200 280" preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden="true"><rect x="3" y="3" width="194" height="274" rx="8" stroke-width="1.3" opacity=".72"/><rect x="7" y="7" width="186" height="266" rx="6" stroke-width=".55" opacity=".65"/>'+corners+'<path d="M55 10H91l9 5 9-5h36M55 270h36l9-5 9 5h36M10 65v150M190 65v150" stroke-width=".7" opacity=".7"/>'+(r>=4?'<path d="M10 122l5 18-5 18M190 122l-5 18 5 18" stroke-width="1.3"/><path d="M100 8l4 5-4 5-4-5ZM100 262l4 5-4 5-4-5Z" fill="currentColor"/>':'')+'</svg>';
}
export function renderCard({id,name,rarity,realm,realmIndex,value,count,large=false,unknown=false,inspect=false}){
 const r=id%8,k=realmIndex,[metal,dark,light,finish]=materials[r],number=String(id+1).padStart(3,'0');
 const description=unknown?'Undiscovered creature':lore[k][r];
 const title=unknown?'Unknown':name;
 const stars=Array.from({length:Math.min(5,r+1)},()=>'<i></i>').join('');
 const art=unknown?'<div class="tc-hidden"><span>?</span></div>':'<img class="tc-art" src="/play/mythic/art/'+id+'.webp?v=1.2" alt="" draggable="false">';
 const body='<div class="tc-surface">'+art+'<div class="tc-grade"></div><div class="tc-foil"></div><div class="tc-grain"></div>'+frame(r)+'<div class="tc-top"><span class="tc-emblem">'+mark(k)+'</span><span class="tc-edition"><b>MYTHIC.</b><small>'+esc(realm)+'</small></span><span class="tc-number">'+number+'<small>/048</small></span></div><div class="tc-bottom"><div class="tc-rarity"><span>'+stars+'</span><b>'+esc(rarity)+'</b></div><div class="tc-name '+(title.length>16?'long':'')+'">'+esc(title)+'</div><div class="tc-lore">'+esc(description)+'</div><div class="tc-rule"></div><div class="tc-meta"><span>'+finish+'</span><b>'+(unknown?'—':esc(value)+' <i>◉</i>')+'</b></div></div></div>';
 const classes='trading-card rarity-'+r+(large?' tc-large':'')+(unknown?' tc-unknown':'');
 return '<'+(inspect?'button':'div')+' class="'+classes+'" style="--metal:'+metal+';--metal-dark:'+dark+';--metal-light:'+light+'" '+(inspect?'data-inspect="'+id+'" aria-label="Inspect '+esc(name)+'"':'role="img" aria-label="'+esc(title+', '+rarity+' creature, '+realm)+'"')+'>'+body+(!large&&!unknown?'<span class="tc-quantity">×'+count+'</span>':'')+'</'+(inspect?'button':'div')+'>';
}
export function cardBack(){
 return '<div class="tc-back-art"><svg viewBox="0 0 200 280" fill="none" aria-hidden="true"><rect x="6" y="6" width="188" height="268" rx="8" stroke="#b69255"/><rect x="12" y="12" width="176" height="256" rx="5" stroke="#b69255" stroke-opacity=".55"/><path d="M12 48V24L24 12h24M152 12h24l12 12v24M12 232v24l12 12h24M152 268h24l12-12v-24" stroke="#e5ca8c" stroke-width="2"/><g stroke="#b38c57" stroke-opacity=".55"><path d="M100 20 180 140 100 260 20 140Z"/><path d="M100 37 162 140 100 243 38 140Z"/><ellipse cx="100" cy="140" rx="74" ry="100"/><ellipse cx="100" cy="140" rx="63" ry="88"/><circle cx="100" cy="140" r="54"/><circle cx="100" cy="140" r="45" stroke-dasharray="2 5"/><path d="M100 43v16M100 221v16M27 140h15M158 140h15"/></g><g stroke="#edce8c" stroke-width="1.6"><path d="M100 89 111 121 145 140 111 151 100 190 89 151 55 140 89 121Z" fill="#1e1623"/><path d="M100 104v69M72 140h56M100 116l16 24-16 24-16-24Z"/><circle cx="100" cy="140" r="6" fill="#e7c57d"/></g><g stroke="#b69255"><path d="M31 36q18 0 18 18M169 36q-18 0-18 18M31 244q18 0 18-18M169 244q-18 0-18-18"/></g></svg><div class="tc-back-title">MYTHIC.<small>COLLECT THE IMPOSSIBLE</small></div><div class="tc-back-footer">THE ANCIENT ARCHIVES</div></div>';
}
