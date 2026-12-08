export const meta={game:"MYTHIC.",minPlayers:1,maxPlayers:1};
const names=[
["Direwolf","Griffin","Stone Troll","Minotaur","Basilisk","Elder Treant","Emerald Dragon","World Stag"],
["Reef Serpent","Siren","Coral Golem","Abyssal Shark","Kraken","Leviathan","Ocean Dragon","Abyssal Hydra"],
["Ember Wolf","Flame Imp","Magma Golem","Hellhound","Fire Drake","Infernal Titan","Solar Phoenix","Ashen God"],
["Frost Wolf","Snow Harpy","Yeti","Frost Giant","Ice Wyvern","Glacier Dragon","Winter Phoenix","Eternal Frost"],
["Shadow Cat","Void Wraith","Nightmare","Obsidian Golem","Shadow Hydra","Void Dragon","Astral Leviathan","Null Sovereign"],
["Star Fox","Moon Griffin","Astral Stag","Solar Lion","Celestial Hydra","Galaxy Dragon","Divine Phoenix","Eternal One"]];
const odds=[59000,25000,11500,3500,850,140,9,1];
const values=[5,15,50,150,1000,8000,65000,700000];
const prices=[350,3500,35000,350000,3500000,35000000];
const gates=[0,30,85,180,360,700];
const discoveryGates=[0,4,4,4,5,5];
// Permanent constellation, funded by three shards per completed ascension.
const skills=[
{id:"luck1",name:"Fortune's whisper",branch:0,tier:0,cost:1,requires:[],desc:"+10% Rare and higher drop weights",luck:.10},
{id:"luck2",name:"Fateweaver",branch:0,tier:1,cost:2,requires:["luck1"],desc:"+20% Rare and higher drop weights",luck:.20},
{id:"luck3",name:"Mythic sight",branch:0,tier:2,cost:3,requires:["luck2"],desc:"+30% Rare and higher drop weights",luck:.30},
{id:"luck4",name:"Destiny's hand",branch:0,tier:3,cost:5,requires:["luck3"],desc:"+40% Rare and higher drop weights",luck:.40},
{id:"power1",name:"Emberheart",branch:1,tier:0,cost:1,requires:[],desc:"+20% altar tap power",power:.20},
{id:"power2",name:"Soul channel",branch:1,tier:1,cost:2,requires:["power1"],desc:"+35% altar tap power",power:.35},
{id:"power3",name:"Titan's touch",branch:1,tier:2,cost:3,requires:["power2"],desc:"+5 percentage points critical chance",crit:.05},
{id:"power4",name:"Divine conduit",branch:1,tier:3,cost:5,requires:["power3"],desc:"+75% altar tap power",power:.75},
{id:"wealth1",name:"Golden roots",branch:2,tier:0,cost:1,requires:[],desc:"+20% passive income",passive:.20},
{id:"wealth2",name:"Ancient treasury",branch:2,tier:1,cost:2,requires:["wealth1"],desc:"+10% creature sale value",sale:.10},
{id:"wealth3",name:"Eternal harvest",branch:2,tier:2,cost:3,requires:["wealth2"],desc:"+40% passive income",passive:.40},
{id:"wealth4",name:"Merchant's blessing",branch:2,tier:3,cost:5,requires:["wealth3"],desc:"10% discount on all packs",discount:.10}
];
function ownedSkills(s){return skills.filter(n=>(s.skills||[]).includes(n.id));}
function shards(s){return Math.max(0,s.asc*3-ownedSkills(s).reduce((a,n)=>a+n.cost,0));}
function bonus(s,key){return ownedSkills(s).reduce((a,n)=>a+(n[key]||0),0);}
function effectiveOdds(s){const o=odds.slice();for(let i=2;i<8;i++)o[i]=Math.round(o[i]*(1+bonus(s,"luck")));o[0]-=o.reduce((a,b)=>a+b,0)-100000;return o;}
function packPrices(s){return prices.map(n=>Math.floor(n*(1-bonus(s,"discount"))));}
function saleValues(s){return values.map(n=>Math.floor(n*(1+bonus(s,"sale"))));}
function tapPower(s){return (5+s.up.power*2)*Math.pow(1.20,s.up.evolution)*(1+s.asc*.5)*(1+bonus(s,"power"));}
function criticalChance(s){return Math.min(.30,.04+s.up.crit*.008+bonus(s,"crit"));}
function discovered(s,k){return Object.keys(s.seen||{}).filter(id=>Math.floor(Number(id)/8)===k && s.seen[id]).length;}
function unlocked(s,k){return k===0||k<=(s.legacyRealm||0)||(s.packs>=gates[k]&&discovered(s,k-1)>=discoveryGates[k]);}
const upgradeKeys=["power","crit","critical","auto","offline","evolution"];
function cost(s,k){return Math.floor(({power:100,crit:350,critical:600,auto:450,offline:900,evolution:2200}[k])*Math.pow(1.82,s.up[k]));}
function passive(s){return (Object.entries(s.cards).reduce((a,[id,n])=>a+(n>0?Math.ceil([1,2,4,10,30,100,300,1000][Number(id)%8]*Math.pow(2,Math.floor(Number(id)/8))):0),0)+s.up.auto*12)*(1+bonus(s,"passive"));}
function duplicateSummary(s){let count=0,value=0;for(let id=0;id<48;id++){const n=s.cards[id]||0;if(n>1){count+=n-1;value+=(n-1)*saleValues(s)[id%8]*Math.pow(6,Math.floor(id/8));}}return {count,value};}
function seedNext(x){return (Math.imul(x,1664525)+1013904223)>>>0;}
export function setup(players){return {players:[...players],coins:500,balanceVersion:2,legacyRealm:0,tickCarry:0,seed:123456789,up:{power:0,crit:0,critical:0,auto:0,offline:0,evolution:0},cards:{},seen:{},packs:0,taps:0,asc:0,skills:[],best:0,earned:0,last:[],lastGain:0,lastCrit:false};}
export function validateAction(s,p,a){let ok=false;if(!s.players.includes(p)||!a)return {ok:false,error:"Invalid player"};
if(a.type==="tap")ok=true;
if(a.type==="skill"){const n=skills.find(n=>n.id===a.id);ok=!!n&&s.asc>0&&!(s.skills||[]).includes(n.id)&&n.requires.every(id=>(s.skills||[]).includes(id))&&shards(s)>=n.cost;}
if(a.type==="pack")ok=Number.isInteger(a.realm)&&a.realm>=0&&a.realm<6&&unlocked(s,a.realm)&&s.coins>=packPrices(s)[a.realm];
if(a.type==="upgrade")ok=upgradeKeys.includes(a.key)&&s.up[a.key]<100&&s.coins>=cost(s,a.key);
if(a.type==="sell")ok=Number.isInteger(a.id)&&a.id>=0&&a.id<48&&s.cards[a.id]>0;
if(a.type==="sellDuplicates")ok=duplicateSummary(s).count>0;
if(a.type==="tick")ok=Number.isInteger(a.seconds)&&a.seconds>0&&a.seconds<=28800;
if(a.type==="ascend")ok=s.coins>=3000000*Math.pow(4,s.asc)&&s.packs>=180;
return ok?{ok:true}:{ok:false,error:"Not enough coins or requirements not met"};}
export function applyAction(s,p,a){if(!validateAction(s,p,a).ok)return s;let t={...s,up:{...s.up},cards:{...s.cards},seen:{...s.seen},skills:[...(s.skills||[])],last:[],lastGain:0,lastCrit:false};let gain=0;
if(a.type==="tap"){t.seed=seedNext(t.seed);t.lastCrit=t.seed/4294967296<criticalChance(s);gain=Math.floor(tapPower(s)*(t.lastCrit?3+s.up.critical:1));t.taps++;}
if(a.type==="tick"){const raw=(s.tickCarry||0)+passive(s)*a.seconds*(1+s.asc*.5)/60;gain=Math.floor(raw);t.tickCarry=raw-gain;}
if(a.type==="upgrade"){t.coins-=cost(s,a.key);t.up[a.key]++;}
if(a.type==="pack"){t.coins-=packPrices(s)[a.realm];const o=effectiveOdds(s);t.packs++;for(let j=0;j<5;j++){t.seed=seedNext(t.seed);let x=t.seed/4294967296*100000;let r=0;while(r<7&&x>=o[r]){x-=o[r];r++;}let id=a.realm*8+r;t.cards[id]=(t.cards[id]||0)+1;t.seen[id]=true;t.last.push(id);t.best=Math.max(t.best,r);}}
if(a.type==="sell"){t.cards[a.id]--;gain=saleValues(s)[a.id%8]*Math.pow(6,Math.floor(a.id/8));}
if(a.type==="sellDuplicates"){gain=duplicateSummary(s).value;for(let id=0;id<48;id++)if(t.cards[id]>1)t.cards[id]=1;}
if(a.type==="skill")t.skills.push(a.id);
if(a.type==="ascend"){t.coins=500;t.tickCarry=0;t.asc++;for(const k of upgradeKeys)t.up[k]=0;}
t.coins+=gain;t.earned+=gain;t.lastGain=gain;return t;}
export function isGameOver(){return {over:false};}
export function viewFor(s,p){return {...s,seed:undefined,players:undefined,passive:passive(s)*(1+s.asc*.5),costs:Object.fromEntries(upgradeKeys.map(k=>[k,cost(s,k)])),names,odds:effectiveOdds(s),values:saleValues(s),prices:packPrices(s),skills:skills.map(n=>({...n,owned:(s.skills||[]).includes(n.id),available:validateAction(s,p,{type:"skill",id:n.id}).ok})),shards:shards(s),tapPower:tapPower(s),criticalChance:criticalChance(s),luckBonus:bonus(s,"luck"),gates,discoveryGates,duplicates:duplicateSummary(s),discovered:names.map((_,k)=>discovered(s,k)),unlocked:names.map((_,k)=>unlocked(s,k))};}
