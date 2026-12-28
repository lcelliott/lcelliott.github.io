/* GOATIX • local overlay library. Append only. Scene indices 0–41 are stable. */
const atlas60=(()=>{
'use strict'
const additions=`heartGoal|Heart Me goal|Goals|Gift|pulse|Heart Me|18|30|Fill the heart with Heart Me gifts. Likes and other gifts do not count.|heart fan club
coinsGoal|Coin goal|Goals|Gift|goal|Coin target|650|1000|Each completed gift contributes its unit price multiplied by the final count.|coins diamonds
subsGoal|Subscriber goal|Goals|Subscribe|goal|New subs|8|15|Track new subscriptions separately from follows.|sub membership
commentsGoal|Comment goal|Goals|Chat|goal|Chat target|186|250|Each accepted chat message adds one.|chat messages
viewerGoal|Viewer goal|Goals|Viewers|goal|Watching now|82|100|Use the current audience reading. A new reading replaces the last.|watch concurrent
pointsGoal|Points goal|Goals|Points|goal|Chat points|350|500|Rehearse a collective target for free activity points.|chat points
customGoal|Custom goal|Goals|Step|goal|Challenge|5|8|Add your own headline and progress. Test moves it forward by your step.|manual target
downGoal|Countdown goal|Goals|Any|goal|Left to go|7|25|Choose a metric. Each event reduces the amount left to reach the target.|remaining follows likes coins viewers subscribers shares
tapRun|Tap sprint|Goals|Like|sprint|Tap sprint|16|50|A short consecutive-like challenge. A quiet period resets the chain.|tap goal hearts likes
shareBoard|Top sharers|Rankings|Share|rank|Most shares|0|1|Rank by cumulative shares, with ties in arrival order.|top shares leaderboard
activeBoard|Top engagement|Rankings|Any|rank|Most active|0|1|One point per accepted interaction. Passive views do not count.|top engagers leaderboard
boardCycle|Leaderboard rotation|Rankings|Any|boards|Room leaders|0|1|Cycle between gifts, likes, shares, activity and points. Set the dwell time below.|leaderboard rotator top gifters sharers likers engagers points
place|Live rank|Rankings|Climb|place|Gaming|31|430|Set your starting place and test a climb locally. No rankings are fetched.|room rank gap chart movement position
league|League tracker|Rankings|Climb|league|Division B|64|100|Choose a division and test promotion locally. No platform data is connected.|level fragments league tracker movement tournament division time left crest badge
randomRank|Rank drop|Recognition|Follow|badge|Welcome rank|1|1|Award a playful fictional title on follow. No prizes or paid entry.|random rank
roomScore|Battle record|Rankings|Score|arena|Match score|32|27|Edit team names. Add points to either side, finish a round or reset for a new opponent.|tiktok live battle score wins losses
summit|Time on top|Games|Chat|summit|On the summit|0|20|Free challenge. A new player can claim the lead with !claim before time expires.|throne king hill
pitch|Pitch podium|Games|Chat|pitch|Chat pitches|0|1|A free alternative to auctions. Submit !pitch and a short idea. Each alias gets one !pick vote by number.|live auction non bidding
survival|Last one in|Games|Chat|survivor|Last one in|0|1|Join with !in before the first cut. Advance the free knockout round by round. No stakes or prizes.|spin royale elimination
roll|Pocket roll|Games|Chat|roll|Dice break|4|1|Try !roll for a free die throw. No balance, odds or reward.|lucky roll dice
compass|Clue compass|Games|Chat|word|Clue compass|0|1|Find the link between three clues. The host can uncover one hint at a time.|semantic guessing contexto
cipher|Letter lock|Games|Chat|word|Letter lock|0|1|Try a five-letter word. The dial counts letters in the correct position.|word guess wordle
missing|Lantern letters|Games|Chat|word|Lantern letters|0|6|Light up a hidden word one letter at a time. Six misses end the round.|hangman missing letters
scramble|Word scramble|Games|Chat|word|Unscramble|0|1|Unmix the letters. Answers ignore case.|anagram
relayWord|Word relay|Games|Chat|chain|Word relay|0|1|Play a new word beginning with the previous final letter. No repeats.|word chain
odd|Odd one out|Games|Chat|odd|Find the outsider|0|1|Pick 1–4. Reveal the reasoning or start another set.|quiz
raid|Core raid|Games|Like|raid|Core raid|0|60|Work together with likes to break the shield. Each wave gets stronger.|boss battle
queue|Join queue|Games|Chat|queue|Next up|0|8|!join and !leave arrange a free queue. The host calls the next name.|waiting list
pointCard|Player points|Recognition|Chat|badge|Chat points|240|500|Preview a personal !points lookup. Set the next level threshold.|points card score
prediction|Chat forecast|Games|Chat|forecast|Can we beat it?|8|5|Free vote. Type !vote a or !vote b. Lock the result and mark who was right.|predictions polls
statLoop|Stat rotation|Counters|Any|statsRoll|This session|0|1|Alternate viewers, likes, comments, shares, follows and gifts without covering your game.|rotator stats carousel
likeCount|Like counter|Counters|Like|counter|Likes|1280|1|Track cumulative likes. Set the size of each sample.|likes stats
giftCount|Gift counter|Counters|Gift|counter|Gifts|18|1|Total completed gifts. Choose a single gift or all gifts.|count gifts rose
commentCount|Comment counter|Counters|Chat|counter|Comments|72|1|Count chat messages without displaying the messages.|chat stats
shareCount|Share counter|Counters|Share|counter|Shares|43|1|Show a running total of shares.|shares stats
lastSub|Latest subscriber|Activity|Subscribe|latest|New sub|0|1|Show the most recent subscriber.|last subscriber
lastLike|Latest liker|Activity|Like|latest|Last like|0|1|Recognise the latest viewer to leave a like.|last liker
lastShare|Latest sharer|Activity|Share|latest|Last share|0|1|Highlight the latest share without a feed.|last sharer
lastRail|Last events bar|Activity|Any|eventBar|Last events|0|1|Follow, gift, subscription, share and like in a compact strip.|latest ticker
lastCycle|Last events carousel|Activity|Any|eventCycle|Latest|0|1|Show the most recent name for each event, one at a time.|last x rotator
chatDock|Chat monitor|Activity|Any|dock|Studio monitor|0|1|A timestamped vertical feed for your second screen. Open the local link in this browser.|obs dock messages live feed
giftFeed|Gift feed|Activity|Gift|feed|Recent gifts|0|1|Only completed gift events appear here.|live feed
songQueue|Request queue|Tools|Next|requests|Up next|0|1|Displays approved Song Requests only. Sample metadata is optional. No music plays.|songs playlist
giftTrio|Gift trio|Gift records|Gift|trio|Gift trio|0|3|Three separate collection goals. Choose the gifts and set a target per gift.|gift challenge bar campaigns
giftLoop|Custom gift rotation|Gift records|Gift|gallery|In the collection|0|3|Rotate through the selected gifts and show progress on each.|gift cycler carousel challenge
firework|Gift firework|Effects|Gift|firework|A gift from|3|1|An original burst around the selected icon. Static gift art only.|gift fireworks
spotShow|Spotlight alert|Alerts|Any|spotShow|Centre stage|1|1|A large transparent event reveal. Pick a trigger and replay it. The centre stays clear between cues in armed mode.|full screen alerts fullscreen
actionStrip|Action carousel|Tools|Next|actions|Try in chat|0|1|Rotate through your enabled command names, or type short custom prompts.|interaction slider
snow|Snow drift|Effects|Next|snow|Snowfall|0|1|Transparent foreground flakes. Choose a density. A test stirs the flurry.|falling snow
ice|Frost frame|Effects|Next|ice|Frost|0|8|Decorative ice at the edges for a few seconds. Your camera keeps running.|freeze the stream thaw
vipBox|Superfan roll|Recognition|Join|vip|Superfans|0|1|Spotlight fan aliases. Only a confirmed superfan sample adds an entry.|super fan box
giftEntry|Supporter entrance|Recognition|Join|badge|Top supporter|1|1|Announce the leading gifter when they join. Other entrants are ignored.|top gifter entrance
subEntry|Subscriber entrance|Recognition|Join|badge|Subscriber|1|1|Show an arrival only for a subscriber sample.|sub entrance
subRank|Subscriber milestone|Recognition|Level|badge|Sub milestone|6|1|Celebrate a confirmed subscriber level increase. Set the starting level below.|sub level up
cameraSkin|Camera trim|Tools|Next|trim|On camera|0|1|A transparent frame with room inside for your camera. Choose its proportions.|graphic overlays webcam border
pet|Studio pet|Effects|Any|pet|GIX|4|10|Choose your GIX companion. Free likes, chat, follows and shares recharge the battery.|stream pet GIX companion Pip
keys|Input display|Tools|Press|keys|Inputs|0|1|Try the pads or a focused keyboard test. No system key capture or typing history.|keyboard controller
profile|Creator card|Tools|Next|profile|Find me here|0|1|Show an alias and a short line you supply. No profile lookup.|tiktok card follow social
playerCard|Player card|Tools|Next|player|Party open|0|1|Display a player alias and game name. No account connection.|roblox card gamer
subAlert|Subscriber alert|Alerts|Subscribe|latest|New subscriber|0|1|Preview a subscription notice, or use an Actions rule for event routing.|subscribe alert
shareAlert|Share alert|Alerts|Share|latest|Shared by|0|1|Preview an individual share. Use Actions to route a transient alert to a screen.|share alert
giftCinema|Full-screen Gift Animation|Alerts|Gift|giftCinema|Gift received|1|1|Play an original GOATIX effect or silent local media on a completed gift. Choose a gift, a minimum total, or both. Use a screen rule to queue the animation.|full screen gifts animation animated gifts cinema reaction alert effect celebration full-screen
giftGallery|Gift Gallery|Gift records|Gift|album|Missing gifts|0|1|Try three sample gifts as cards or a ticker. Your own gallery requires viewer permission.|missing gallery cards carousel album ticker collection progress grey greyed grayscale monochrome gifts unlock
followEquals|FOLLOW =|Activity|Follow|legend|FOLLOW|0|1|Write a follow prompt and rehearse its reaction.|follow followers follower = equals prompt event label CTA follow=
likeEquals|LIKES =|Activity|Like|legend|LIKES|0|1|Write a like prompt and rehearse its reaction.|likes taps like = equals prompt event label CTA likes=
currentFollowers|Current Followers|Counters|Follow|counter|Followers|24000|1|Preview an account total, including decreases. Only a recent, verified profile reading can supply the private monitor.|current follower amount account followers total follower count following followers now actual current live unfollow follower number`.split('\n').map(line=>{
 const [id,name,group,event,kind,label,start,end,help,tags]=line.split('|')
 return {id,name,group,event,kind,label,value:+start,target:+end,help,tags}
})
const extra=new Map(additions.map(t=>[t.id,t]))
const register=list=>additions.forEach(t=>list.push({...t,i:list.length}))
const levels=['Sparrow','Comet','Pulsar','Quasar','Supernova']
const names=['Nova','Echo','Sol','Rune','Kai','Mika','Juno','Sky']
const metrics=['Viewers','Likes','Comments','Shares','Followers','Gifts']
const bands=['Gift','Like','Share','Activity','Points']
const events=['Follow','Gift','Subscribe','Share','Like']
const boardLabels=['Top gifters','Most likes','Most shares','Most active','Chat points']
const gifts={Rose:['5655',1],'Heart Me':['7934',1],'Finger Heart':['5487',5],'Hand Heart':['5660',100],'Money Gun':['7168',500],Galaxy:['11046',1000],Lion:['6369',29999],'TikTok Universe':['9072',44999]}
const available=Object.keys(gifts)
const words=[
 ['LIGHT','It can travel','A lens can bend it','The opposite of dark'],
 ['WAVES','They carry energy','Some are made of sound','They break on a beach'],
 ['FRAME','Holds a view','A fraction of a video','Surrounds a picture'],
 ['CLOUD','Changes shape','Can cast a shadow','May bring rain'],
 ['BRUSH','Has a handle','Can be digital','Use it to paint'],
 ['FLAME','Moves with the air','Gives off heat','At the top of a candle']
]
const quizzes=[
 [['Oak','Beech','Birch','Sage'],3,'Sage is an herb'],
 [['Violet','Copper','Zinc','Iron'],0,'Violet is a colour'],
 [['Fox','Hawk','Hare','Wolf'],1,'A hawk has wings'],
 [['Drum','Piano','Lens','Horn'],2,'A lens is not an instrument']
]
const number=(x,l=0,h=999999,d=l)=>Number.isFinite(+x)?Math.max(l,Math.min(h,Math.trunc(+x))):d
const string=(v,cap=40)=>typeof v==='string'?Array.from(v.replace(/[\u0000-\u001f<>]/g,'').trim()).slice(0,cap).join(''):''
const has=(items,x)=>items.includes(x)
// Old follow goals and counters keep their session semantics until explicitly switched.
const account=c=>c?.type==='currentFollowers'||(c?.type==='count'||c?.type==='follow')&&c.studio60?.basis147==='Account total'
const accountFormat=(c,n)=>Number.isSafeInteger(n)&&n>=0?(c.studio60?.digits==='Short'?new Intl.NumberFormat('en',{notation:'compact',maximumFractionDigits:1}).format(n):n.toLocaleString('en-GB')):'—'
function fields(c){
 const id=c.type,t=typeFor(c),list=[]
 const sel=(key,label,values,init=values[0])=>list.push({key,label,values,init})
 const num=(key,label,init,min=1,max=999999)=>list.push({key,label,init,min,max})
 const str=(key,label,init,max=24)=>list.push({key,label,init,cap:max})
 if(gxGallery.ids.has(id)){gxGallery.fields(c,sel,num,str);return list}
 if(id==='follow'||id==='count')sel('basis147','Count from',['Session follows','Account total'])
 if(account(c))sel('digits','Numbers',['Exact','Short'])
 if(id==='downGoal')sel('metric','Count down',['Follow','Like','Share','Subscribe','Viewers','Coins'])
 if(t.kind==='goal'||id==='challenge'){
  sel('shape','Progress display',['Bar','Dial','Number','Steps','Tower'])
  if(!account(c)&&!['train','milestone','downGoal','viewerGoal','campaign'].includes(id))sel('end','At the target',['Hold','Carry over','Raise by target','Double target','Hide until reset'])
 }
 if(id==='heartGoal'){sel('footer','Below the heart',['Title','Last contributor','Hidden']);sel('meter','Counter',['Collected','Remaining','Percent']);sel('mode','Heart finish',['Glass','Outline','Segmented']);sel('end','At the target',['Hold','Carry over','Double target','Hide until reset'])}
 if(['coinsGoal','pointsGoal','customGoal','tapRun','likes','likeCount','giftCount','giftTrio','giftLoop','raid','place','league','pointCard','downGoal'].includes(id))
  num('step','Units per test',({place:120,coinsGoal:50,pointsGoal:10,pointCard:5,likeCount:10,likes:5,league:7,raid:12,tapRun:5})[id]||1,1,9999)
 if(['tapRun','summit','ice'].includes(id))num('seconds',id==='tapRun'?'Reset after inactivity (s)':id==='ice'?'Thaw after (s)':'Hold the lead (s)',id==='tapRun'?12:t.target,2,180)
 if(['boardCycle','statLoop','lastCycle','actionStrip','giftLoop','social','news'].includes(id))num('period','Seconds per item',5,2,30)
 if(['boardCycle','statLoop','lastCycle','actionStrip','giftLoop'].includes(id))sel('rotate','Rotation',['Automatic','Manual'])
 if(['news','social'].includes(id)){sel('rotate','Rotation',['Automatic','Manual']);str('additional','More slides · optional, comma-separated','',120)}
 if(['feed','rank','boards','dock'].includes(t.kind))num('limit','Visible rows',t.kind==='dock'?5:3,1,6)
 if(['chat','ticker','chatDock','giftFeed'].includes(id)){
  if(['ticker','chatDock'].includes(id))sel('filter','Only show',['All','Chat','Gift','Subscribe','Follow','Like','Share','Join'])
  sel('role','Audience',['Everyone','Followers','Subscribers','Moderators','Super Fans'])
 }
 if(id==='roomScore'){
   sel('teams','Teams',['1 v 1','2 v 2','Open field'])
   str('left','A · Room','Orbit');str('right','B · Opponent','Comet')
   if(['2 v 2','Open field'].includes(c.studio60?.teams)){
    str('third','C · '+(c.studio60.teams==='2 v 2'?'Partners A':'Room'),'Lyra');str('fourth','D · '+(c.studio60.teams==='2 v 2'?'Partners B':'Room'),'Dawn')
    num('thirdStart','Score C',14,0,999999);num('fourthStart','Score D',5,0,999999)
   }
   num('step','Points per tap',5,1,1000)
  }
 if(id==='prediction'){str('left','Choice A','Yes');str('right','Choice B','No');str('query','Question','Beat our best run?',32)}
 if(id==='spotShow'){sel('mode','Cue',['Follow','Gift','Like','Subscribe','Share','Chat','Join']);sel('display','After the cue',['Hold for layout','Clear after 4s']);str('line','Second line','Glad you’re here',32)}
 if(id==='subRank')num('level','Initial level',6,1,100)
 if(id==='pointCard'){num('points','Initial points',240,0,999999);num('every','Points per level',500,1,999999)}
 if(id==='randomRank'){str('list','Titles · comma-separated',levels.join(', '),100);str('odds','Relative weights · one per title','50, 24, 16, 8, 2',48)}
 if(id==='giftCount')sel('selected','Count',['Any gift',...available])
 if(['giftTrio','giftLoop'].includes(id))for(let j=0;j<3;j++)sel('item'+j,'Gift '+(j+1),available,['Rose','Heart Me','Lion'][j])
 if(id==='actionStrip'){sel('source','Show',['Your prompts','Enabled chat rules']);str('list','Prompts · comma-separated','!points, !join, !vote a, !roll',140)}
 if(id==='statLoop')str('list','Initial totals · viewers, likes, chat, shares, follows, gifts','42, 720, 64, 21, 17, 9',80)
 if(['lastRail','lastCycle','boardCycle','songQueue','vipBox','queue','giftFeed','chatDock','giftTrio','giftLoop'].includes(id))sel('sample','Starting values',['Examples','Empty'],'songQueue'===id?'Empty':'Examples')
 if(['cameraSkin','snow','ice','spotShow'].includes(id))sel('ratio','Frame proportions',['9:16','16:9','1:1','4:3'],id==='cameraSkin'||c.vertical===false?'16:9':'9:16')
 if(id==='snow')sel('density','Snowfall',['Sparse','Steady','Flurry'],'Steady')
 if(id==='cameraSkin'){sel('caption','Nameplate',['Bottom','Top','None']);str('captionText','On-screen label','NOVA')}
 if(['profile','playerCard'].includes(id)){str('handle','Alias','@nova');str('line',id==='profile'?'Tagline':'Game',id==='profile'?'Weekends • 7pm':'Night Circuit',32)}
 if(id==='keys')sel('keys','Layout',['W A S D','Arrows','Pad'])
 if(id==='pet')sel('finish','GIX companion',['Orbit','Luna','Spark','Muse'])
 if(['compass','cipher','scramble','missing','odd'].includes(id))num('puzzle','Puzzle number',1,1,id==='odd'?quizzes.length:words.length)
 if(id==='relayWord')str('start','First word','Orbit',12)
 if(id==='raid')num('growth','Difficulty increase (%)',20,0,100)
 if(id==='survival')str('list','Starting roster · comma-separated','Nova, Sol, Echo, Rune, Mika',100)
 if(id==='pitch')str('list','Starter ideas · comma-separated','One life, Speed round, Chat decides',100)
 if(['subEntry','subRank','giftEntry','pointCard','randomRank','summit'].includes(id))str('alias','Featured alias',id==='giftEntry'?'Luna':'Nova')
 if(id==='burst')sel('volley','Cannon spread',['Fan','Salute','Cascade'])
 if(['hearts','burst','wall'].includes(id))sel('caption','Detail',['No label','Show label'])
 if(id==='timer'){sel('clock','Clock design',['Stopwatch','Orbital','Split','Timeline']);sel('finish','When the timer ends',['Show zero','Hide','Count again'])}
 if(id==='playing')sel('layout','Title layout',['Levels','Compact','Marquee','Sleeve'])
 if(['lastCycle','statLoop','boardCycle'].includes(id))sel('startWith','Start with',id==='lastCycle'?events:id==='statLoop'?metrics:boardLabels)
 if(id==='chatDock')sel('timestamps','Local clock',['Show','Hide'])
 if(['feed','rank'].includes(t.kind)&&!list.some(x=>x.key==='sample'))sel('sample','Starting rows',['Examples','Empty'],['collection','pointsBoard','likesBoard'].includes(id)?'Empty':'Examples')
 broadcast71.fields(c,list,sel,num,str)
 return list
}
function pref(c){
 const cfg=c.studio60||{},out={}
 for(const f of fields(c)){
  const x=cfg[f.key];out[f.key]=f.values?(f.values.includes(x)?x:f.init):f.cap?(string(x,f.cap)||f.init):number(x,f.min,f.max,f.init)
 }
 return out
}
function applyDefaults(c,t){
 if(['giftGallery','heartGoal','firework','giftCount','giftTrio','giftLoop','coinsGoal','giftFeed','spotShow','giftCinema'].includes(t.id)){
  c.giftId='';c.giftName=''
 }
 if(['spotShow','snow','ice','giftCinema'].includes(t.id))c.position='Centre'
 return broadcast71.defaults(c)
}
const frame=id=>['snow','spotShow','ice','giftCinema'].includes(id)
function size(t){
 if(gxGallery.ids.has(t.id))return t.id==='giftGallery'?76:72
 if(frame(t.id))return 100
 if(['spotShow','snow','ice','cameraSkin'].includes(t.id))return 90
 if(['pulse','roll','pet'].includes(t.kind))return 38
 if(['word','chain','keys','queue','badge','summit','forecast','boards','vip','requests','dock','trio','gallery'].includes(t.kind))return 58
 if(['showcase','profile','player','firework','survivor','pitch','odd','sprint','raid'].includes(t.kind))return 66
 return 0
}
const listOf=(v,len=6)=>String(v||'').split(',').map(item=>string(item,24)).filter(Boolean).slice(0,len)
const unique=rows=>[...new Map(rows.map(s=>[s.toLowerCase(),s])).values()]
function award(board,player,units){
 let item=board.find(v=>v[0].toLowerCase()===player.toLowerCase())
 if(!item){if(board.length>=100)return;board.push(item=[player,0])}
 item[1]=Math.min(999999999,item[1]+units);board.sort((a,b)=>b[1]-a[1])
}
function score(rows,metric){
 const board=[]
 for(const e of rows.slice().reverse()){
  if(metric==='Activity'?!['Join','Viewers','Stream start','Stream end'].includes(e.event):e.event===metric)
   award(board,e.user,metric==='Activity'?1:e.amount)
 }
 return board
}
const sampleBoard=i=>[[names[i],42+i*17],[names[i+1],29+i*12],[names[i+2],13+i*6]]
const eligible=(e,f)=>(!f.role||f.role==='Everyone'||f.role===e.viewer||e.viewer===f.role.slice(0,-1))&&(!f.filter||f.filter==='All'||f.filter===e.event)
const alias=(d,x)=>d.n?names[(d.n-1)%names.length]:x||names[0]
const statIndex={Viewers:0,Like:1,Chat:2,Share:3,Follow:4,Gift:5}
const countdown=(s,unit=1000)=>Date.now()+s*unit
const queueSongs=()=>songs54.ready().map(x=>[string(x.title,32),string(x.artist,24),string(x.user,24)]).slice(0,5)
const readyNames=['Rim Light','Paper Lane','Across Town']
function seed(c,d){
 const id=c.type,t=typeFor(c),f=pref(c),r=desk.snapshot54(),q=r.rows,examples=f.sample==='Examples'
 const metric=f.metric||t.event
 d.focus=f.startWith?Math.max(0,(id==='lastCycle'?events:id==='statLoop'?metrics:boardLabels).indexOf(f.startWith)):0;d.wave=1;d.open=true;d.stamp=0;d.note=''
 broadcast71.init(c,d,f)
 if(gxGallery.ids.has(id))gxGallery.seed(c,d)
 d.person=f.alias||d.person
 if(id==='subRank')d.value=f.level
 if(id==='pointCard')d.value=f.points
 d.main=metric==='Coins'?'Gift':metric
 if(id==='roomScore'||id==='prediction'){d.wins=[0,0];d.contestants=[f.left,f.right,f.third,f.fourth];d.totals=[c.value,c.target,f.thirdStart||0,f.fourthStart||0];d.voters=new Set()}
 if(id==='heartGoal'||id==='coinsGoal'||id==='giftCount'){
  const rows=q.filter(e=>e.event==='Gift'&&giftPass(c,e,f))
  if(rows.length){d.value=rows.reduce((p,e)=>p+e.amount*(id==='coinsGoal'?coinValue(e):1),0);d.person=rows[0].user;d.hasGift=true}
 }
 if(['giftTrio','giftLoop'].includes(id)){
  d.items=[0,1,2].map((j)=>[f['item'+j],examples?[2,1,0][j]:0])
  if(q.some(e=>e.event==='Gift'))for(const row of d.items)row[1]=q.filter(e=>e.event==='Gift'&&giftEq(row[0],e)).reduce((a,e)=>a+e.amount,0)
 }
 if(id==='lastRail'||id==='lastCycle')d.last=events.map((key,i)=>[key,q.find(e=>e.event===key)?.user||(examples?names[i]:'—')])
 if(id==='actionStrip')d.prompts=f.source==='Enabled chat rules'?rules.filter(w=>w.on&&w.event==='Chat'&&w.word).map(w=>string(w.word,30)).slice(0,8):listOf(f.list,8)
 if(id==='songQueue'){d.tracks=queueSongs();if(!d.tracks.length&&examples)d.tracks=readyNames.map((k,i)=>[k,['Sol','Sky','Echo'][i]])}
 if(id==='queue')d.queue=examples?names.slice(0,Math.min(3,c.target)):[]
 if(id==='vipBox')d.fans=examples?names.slice(1,4):[]
 if(id==='statLoop'){
  const vals=listOf(f.list);d.numbers=metrics.map((n,i)=>number(vals[i]||0))
  if(q.length)d.numbers=metrics.map((x,i)=>i?q.filter(e=>statIndex[e.event]===i).reduce((a,e)=>a+e.amount,0):r.viewers||0)
 }
 if(id==='odd'){d.question=quizzes[f.puzzle-1];d.chosen=-1}
 if(t.kind==='word'){
  d.puzzle=words[f.puzzle-1];d.word=d.puzzle[0];d.letters=[];d.attempt='';d.correct=0;d.hints=1
  d.scrambled=d.word.split('').reverse().join('');if(d.scrambled===d.word)d.scrambled=d.word.slice(1)+d.word[0]
 }
 if(id==='relayWord')d.chain=[f.start.toUpperCase().replace(/[^A-Z]/g,'')||'ORBIT']
 if(id==='survival')d.roster=unique(listOf(f.list,12))
 if(id==='pitch'){d.ideas=unique(listOf(f.list,4)).map(s=>[s,0]);d.voters=new Set()}
 if(id==='randomRank'){d.titles=listOf(f.list);d.badge=d.titles[0]||'Nova'}
 if(id==='keys')d.key=-1
 if(t.kind==='rank'&&['shareBoard','activeBoard','ranks'].includes(id)){
  let b=score(q,id==='shareBoard'?'Share':id==='ranks'?'Gift':'Activity')
  if(id==='ranks'&&f.rankingBy!=='Gift units'){
   b=[]
   for(const event of q.slice().reverse())if(event.event==='Gift'&&event.user&&event.end!==false){
    const n=number(event.amount,0,9999999,0)
    if(f.rankingBy==='Best streak'){
     if(n<2||String(event.giftId)==='7934'||event.gift==='Heart Me'||event.comboEligible===false)continue
     const best=b.find(x=>x[0].toLowerCase()===event.user.toLowerCase())?.[1]||0
     if(n>best)award(b,event.user,n-best)
    }else if(coinValue(event))award(b,event.user,n*coinValue(event))
   }
   if(!b.length&&examples)d.leadingGift71=f.rankingBy==='Best streak'?'Rose':'Lion'
   if(!b.length&&examples)b=f.rankingBy==='Best streak'?[['Mika',12],['Echo',9],['Rune',4]]:[['Luna',29999],['Mika',12],['Echo',9]]
  }
  if(b.length||f.sample==='Empty')d.board=b
 }
 if(['collection','pointsBoard','likesBoard'].includes(id)&&!d.board.length&&examples)d.board=sampleBoard(1).map((x,i)=>id==='collection'?[['Rose','Heart Me','Lion'][i],x[1]]:x)
 if(id==='boardCycle')d.boards=bands.map((m,i)=>{
  const arr=m==='Points'?[...r.points].sort((a,b)=>b[1]-a[1]):score(q,m)
  return arr.length?arr:examples?sampleBoard(i):[]
 })
 if(t.kind==='feed'||id==='chatDock'){
  const rows=q.filter(e=>eligible(e,f)&&(t.event==='Any'||e.event===t.event)).slice(0,f.limit)
  if(rows.length)d.feed=rows.map(e=>[e.user,summary(e),e.event,hhmm(e.time||e.ts)])
  else if(f.sample==='Empty'||(f.role&&f.role!=='Everyone')||f.filter&&f.filter!=='All')d.feed=[]
  else if(['giftFeed','chatDock'].includes(id))d.feed=names.slice(0,3).map((n,i)=>[n,id==='giftFeed'?['Rose ×12','Lion ×1','Heart Me ×1'][i]:['Hello studio','Follow','Rose ×12'][i],id==='giftFeed'?'Gift':['Chat','Follow','Gift'][i]])
 }
 if(id==='chatDock')d.feed.forEach((v,i)=>v[3]??=hhmm(Date.now()-i*60000))
 return d
}
function summary(e){return e.event==='Gift'?string(e.gift,18)+' ×'+e.amount:e.event==='Chat'?string(e.text,42):e.event==='Like'?'Likes ×'+e.amount:e.event}
function hhmm(v){const t=new Date(typeof v==='number'&&v>1e10?v:Date.now());return [t.getHours(),t.getMinutes()].map(a=>String(a).padStart(2,'0')).join(':')}
function giftEq(n,e){
 const wanted=gifts[n]?.[0]
 const rec=String(e.giftId||e.gift_id||'')
 return wanted&&rec?wanted===rec:String(e.gift||'').toLowerCase()===n.toLowerCase()||!!wanted&&wanted===String(e.gift)
}
function coinValue(e){return number(e.coins??e.diamondCount??e.diamond_count??gifts[available.find(n=>giftEq(n,e))]?.[1],0,999999,0)}
function weighted(f,len){
 const weights=listOf(f.odds).map(s=>number(s,0,99999,1))
 if(weights.length!==len||!weights.some(Boolean))return Math.floor(Math.random()*len)
 let cursor=Math.random()*weights.reduce((s,n)=>s+n,0)
 return Math.max(0,weights.findIndex(w=>(cursor-=w)<0))
}
function tally(d,f){
 const sums=d.totals.slice()
 if(f.teams==='2 v 2')return [sums[0]+sums[2],sums[1]+sums[3]]
 return f.teams==='Open field'?sums:sums.slice(0,2)
}
function giftPass(c,e,f=pref(c)){return c.type==='heartGoal'?giftEq('Heart Me',e):c.type==='giftCount'&&f.selected!=='Any gift'?giftEq(f.selected,e):['gifts','challenge','firework','giftCinema'].includes(c.type)&&c.giftId?String(e.giftId||e.gift_id||e.gift)===String(c.giftId)||!e.giftId&&!e.gift_id&&!!c.giftName&&same(c.giftName,e.gift):true}
function outcome(c,d,f=pref(c)){
 if(!d.target||d.value<d.target||!f.end)return
 d.success=true
 switch(f.end){
 case 'Carry over':d.value%=d.target;break
 case 'Raise by target':d.target=Math.min(999999999,d.target+Math.max(c.target,1)*(1+Math.floor((d.value-d.target)/Math.max(c.target,1))));break
 case 'Double target':while(d.target<=d.value&&d.target<999999999)d.target=Math.min(999999999,d.target*2);break
 case 'Hide until reset':d.hidden=true;break
 case 'Hold':d.value=d.target;break
 }
 d.note='Goal reached · '+f.end
}
function agree(c,d,e,f){
 if(!e)return true
 if(e.event==='Gift'&&(e.type==='gift_streak'||e.complete===false||e.final===false))return false
 const id=c.type,t=typeFor(c)
 if(id==='downGoal')return d.main===e.event
 if(id==='giftCinema')return e.event==='Gift'&&e.end!==false&&giftPass(c,e,f)&&sources71.qualifies(f,e)
 if(id==='spotShow')return f.mode===e.event
 if(id==='subEntry')return e.event==='Join'&&e.viewer==='Subscribers'
 if(id==='vipBox')return e.event==='Join'&&e.viewer==='Super Fans'
 if(id==='giftEntry')return e.event==='Join'&&e.user.toLowerCase()===(score(desk.snapshot54().rows,'Gift')[0]?.[0]||f.alias).toLowerCase()
 if(id==='subRank')return (e.event==='Subscribe'||e.event==='Level'&&e.viewer==='Subscribers')&&e.level>d.value
 if(t.event!=='Any'&&e.event!==t.event)return false
 if(t.kind==='feed'||id==='chatDock')return eligible(e,f)
 if(e.event==='Gift'&&!giftPass(c,e,f))return false
 if(id==='lastRail'||id==='lastCycle')return events.includes(e.event)
 if(id==='statLoop')return e.event in statIndex
 if(id==='pet')return ['Like','Chat','Follow','Share'].includes(e.event)
 return true
}

const same=(a,b)=>String(a).toLowerCase()===String(b).toLowerCase()
function timeLeft(d){return d.stamp>0?Math.max(0,Math.ceil((d.stamp-Date.now())/1000)):0}
function reconcile(c,d){
 if(!d.stamp||d.stamp>Date.now())return false
 d.stamp=0
 if(c.type==='giftCinema'&&sources71.advance(c,d))return true
 if(c.type==='summit'){d.closed=true;d.note=d.person+' held the lead.'}
 if(c.type==='tapRun'){d.value=0;d.note='The tap chain expired.'}
 if(c.type==='ice'||c.type==='spotShow'||c.type==='giftCinema'){d.hidden=true;d.note='Cleared · replay to show again'}
 return true
}
function play(c,d,e,side=0,op=''){
 const t=typeFor(c),id=t.id,k=t.kind,f=pref(c)
 if(account(c)){
  if(e||c.privateCheck93){d.note='Only a verified profile refresh can change an account reading.';return true}
  const value=Math.max(0,Math.min(999999999999,Math.floor(+d.value||0)+(side==='lower147'?-1:1)))
  d.n++;d.previous=d.value;d.value=value;d.success=false
  d.note='Sample profile · '+value.toLocaleString('en-GB')+' followers'
  return true
 }
 if(gxGallery.play(c,d,e,op))return true
 const goal=k==='goal'&&!['milestone','campaign','train'].includes(id)||id==='challenge'
 const activity=['feed','rank'].includes(k)&&!['collection','pointsBoard','likesBoard'].includes(id)
 if(!extra.has(id)&&!goal&&!activity)return false
 reconcile(c,d)
 if(!agree(c,d,e,f)){d.note='This sample doesn’t match. Nothing changed.';return true}
 if(d.hidden&&!['ice','spotShow','giftCinema'].includes(id)){d.note='Reset to show the finished goal.';return true}
 const random=n=>Math.floor(Math.random()*n),n=d.n+1,user=string(e?.user,24)||names[n%names.length],key=user.toLowerCase()
 const amount=e?number(e.amount,0,9999999,1):f.step||1
 const event=e?.event||(d.main==='Any'?events[n%5]:d.main)
 const raw=string(e?.text||'',120),answer=raw.toUpperCase().replace(/^!ANSWER\s+/,'')
 const stop=s=>{d.note=s;return true}
 const next=s=>{d.n=n;d.note=s||'Test '+n+' · '+event;return true}
 d.success=false;d.previous=d.value
 if(broadcast71.enhanced(c))return broadcast71.move(c,d,f,amount,op,next,stop)
 if(goal||id==='heartGoal'){
  const gauge=id==='viewerGoal'||id==='downGoal'&&f.metric==='Viewers'
  const coins=id==='coinsGoal'||id==='downGoal'&&f.metric==='Coins'
  d.value=gauge&&e?amount:Math.min(999999999,d.value+amount*(coins&&e?coinValue(e):1))
  d.person=user;d.n=n;d.note=gauge?'Audience · '+d.value:'Progress · '+d.value+' / '+d.target
  outcome(c,d,f);return true
 }
 if(k==='rank'){
  if(id==='activeBoard'&&['Join','Viewers','Stream start','Stream end'].includes(event))return stop('A view does not count as an interaction.')
  d.order=d.board.map(z=>z[0]);d.person=user
  if(id==='ranks'&&f.rankingBy==='Best streak'){
   if(e&&(amount<2||e.end===false||String(e.giftId)==='7934'||e.gift==='Heart Me'||e.comboEligible===false))return stop('Waiting for a qualifying streak')
   const current=d.board.find(row=>row[0].toLowerCase()===user.toLowerCase())?.[1]||0
   const high=e?amount:Math.max(2,(d.board[0]?.[1]||0)+1)
   if(high<=current)return stop('Streak already counted')
   award(d.board,user,high-current)
  }else if(id==='ranks'&&f.rankingBy==='Gift coins'){
   if(e&&(!coinValue(e)||e.end===false))return stop('A completed gift and coin value are required')
   award(d.board,user,e?amount*coinValue(e):(d.board[0]?.[1]||0)+1)
  }else award(d.board,user,e?(id==='activeBoard'?1:amount):(d.board[0]?.[1]||0)+1)
  if(id==='ranks'&&d.board[0]?.[0]===user)d.leadingGift71=e?sources71.metadata(e.giftId||e.gift)?.name:f.rankingBy==='Best streak'?'Rose':null
  return next(user+' · table updated')
 }
 if(k==='feed'||k==='dock'){
  const what=f.filter&&f.filter!=='All'?f.filter:event
  const text=e?summary(e):what==='Gift'?'Rose ×'+n:what==='Chat'?['Ready for round two?','Great timing','That was close'][n%3]:what
  d.feed.unshift([user,text,what,hhmm(e?.time||e?.ts)]);d.feed.length=Math.min(f.limit,d.feed.length)
  return next(user+' · '+what)
 }
 if(k==='word'){
  if(d.closed)return stop('Round complete. Use Next puzzle.')
  if(op==='hint'){d.hints=Math.min(3,d.hints+1);return next('Clue '+d.hints+' of 3')}
  const guess=answer||(id==='missing'?Array.from(d.word).find(v=>!d.letters.includes(v)):n%2?'SOUND':d.word)
  if(!/^[A-Z]{1,18}$/.test(guess||''))return stop('Enter letters only.')
  if(id==='cipher'&&guess.length!==5)return stop('Try exactly five letters.')
  if(id==='missing'&&guess.length===1){
   if(d.letters.includes(guess))return stop('Already tried '+guess)
   d.letters.push(guess);if(!d.word.includes(guess))d.value++
   d.closed=d.value>=d.target
  }else if(guess!==d.word&&id==='missing')return stop('Try a single letter.')
  d.attempt=guess
  d.correct=Array.from(d.word).filter((v,i)=>guess[i]===v).length
  d.success=guess===d.word||Array.from(d.word).every(v=>d.letters.includes(v))
  d.closed=d.closed||d.success
  if(d.success)d.person=user
  return next(d.success?'Solved by '+user:d.closed?'Out of guesses':guess+' · keep trying')
 }
 switch(id){
 case 'tapRun':
  d.value=Math.min(d.target,d.value+amount);d.success=d.value>=d.target;d.stamp=d.success?0:countdown(f.seconds)
  return next(d.success?'Target reached · reset for another round':'Tap chain · '+f.seconds+'s to keep going')
 case 'raid':
  if(d.closed){d.value=0;d.target=Math.min(999999,Math.ceil(d.target*(1+f.growth/100)));d.wave++;d.closed=false}
  d.value=Math.min(d.target,d.value+amount);d.closed=d.value>=d.target;d.success=d.closed
  return next(d.closed?'Shield down · next test starts a new wave':'Wave '+d.wave+' · '+(d.target-d.value)+' shield left')
 case 'place':
  if(d.value<=1)return stop('First place · reset for another climb')
  d.target-=amount
  if(d.target<=0){d.value=Math.max(1,d.value-Math.floor(Math.abs(d.target)/Math.max(1,c.target))-1);d.target=d.value===1?0:Math.max(1,c.target)-Math.abs(d.target)%Math.max(1,c.target);d.success=true}
  return next('Current place · #'+d.value)
 case 'league':
  d.value+=amount;d.wave+=Math.floor(d.value/Math.max(1,d.target));d.success=d.value>=d.target;d.value%=Math.max(1,d.target)
  return next('Division '+d.wave+' · '+(d.target-d.value)+' to advance')
 case 'boardCycle':{
  const at=bands.indexOf(event)
  d.focus=e&&at>=0?at:(d.focus+1)%5
  if(!e||at>=0)award(d.boards[d.focus],user,amount)
  if(e&&['Gift','Share','Like','Subscribe','Chat','Follow'].includes(e.event))award(d.boards[3],user,1)
  return next(boardLabels[d.focus])}
 case 'roomScore':
  if(op==='close'){
   if(d.closed)return stop('Round already final')
   const totals=tally(d,f),rival=Math.max(...totals.slice(1))
   d.tie=totals[0]===rival
   if(!d.tie)d.wins[totals[0]>rival?0:1]++
   d.closed=true;return next('Final · '+d.wins.join(' – ')+' in the series')
  }
  if(op==='again'){
   if(!d.closed)return stop('Finish this round before a rematch.')
   d.closed=false;d.totals=[0,0,0,0];d.wave++
   return next('Round '+d.wave)
  }
  if(d.closed)return stop('Select Rematch to continue')
  if(side>1&&f.teams==='1 v 1')return stop('Choose a four-player layout first')
   d.totals[number(side,0,3)]+=amount;return next(d.contestants[side]+' +'+amount)
 case 'prediction':
  if(op==='close'){d.closed=true;return next('Voting locked')}
  if(op==='a'||op==='b'){
   if(!d.closed)return stop('Lock votes first')
   if(d.result)return stop('Result is final · reset for a new poll')
   d.result=op;return next('Correct prediction · '+(op==='a'?f.left:f.right))
  }
  if(d.closed)return stop('Voting is locked')
  if(raw&&!/^!vote [ab]$/i.test(raw))return stop('Use !vote a or !vote b')
  if(d.voters.has(key))return stop('One vote per alias')
  d.voters.add(key);d.totals[raw?Number(/ b$/i.test(raw)):side]++
  return next(user+' · vote counted')
 case 'summit':
  if(d.closed)return stop('Round complete · reset to start again')
  if(raw&&!same(raw,'!claim'))return stop('Use !claim')
  if(d.stamp&&same(user,d.person))return stop('The same alias can’t extend the clock')
  d.person=user;d.stamp=countdown(f.seconds);return next(user+' on top')
 case 'pitch':{
  if(op==='close'){d.closed=true;return next('Voting closed')}
  if(d.closed)return stop('Round closed')
  if(/^!pitch /i.test(raw)){
   const idea=string(raw.slice(7),22)
   if(!idea||d.ideas.length>=4||d.ideas.some(v=>same(v[0],idea)))return stop('Choose a new pitch. Four ideas maximum.')
   d.ideas.push([idea,0]);return next('Added '+idea)
  }
  const i=raw?/^!pick [1-4]$/i.test(raw)?Number(raw.at(-1))-1:-1:n%Math.max(d.ideas.length,1)
  if(!d.ideas[i])return stop('Use !pitch followed by an idea or !pick 1–4')
  if(d.voters.has(key))return stop('One vote per alias')
  d.voters.add(key);d.ideas[i][1]++;return next(user+' · vote counted')}
 case 'survival':
  if(raw){
   if(!same(raw,'!in')||!d.open||d.roster.length>=12||d.roster.some(v=>same(v,user)))return stop('Use !in once per player before round one. Max 12.')
   d.roster.push(user);return next(user+' joined')
  }
  if(d.roster.length<2)return stop(d.open?'At least two aliases needed.':'Round complete · reset to play again')
  d.open=false;d.departed=d.roster.splice(random(d.roster.length),1)[0]
  d.success=d.roster.length===1;return next(d.success?d.roster[0]+' remains':d.departed+' out')
 case 'roll':
  if(raw&&!same(raw,'!roll'))return stop('Use !roll')
  d.value=1+random(6);d.person=user;return next(user+' rolled '+d.value)
 case 'relayWord':{
  const first=d.chain.at(-1).at(-1),word=answer||[...['TIDE','ECHO','ORBIT','TREE','EMBER','RIVER','ROAD','DOOR','ROSE','EVER','RAY','YARN','NOVA','ARCH','HORIZON'].filter(v=>v.startsWith(first)&&!d.chain.includes(v))][0]
  if(!word||!/^[A-Z]{2,16}$/.test(word)||!word.startsWith(first)||d.chain.includes(word))return stop('New word starting with '+first+' · 2–16 letters')
  if(d.chain.length>=200)return stop('200 links reached · reset the round')
  d.chain.push(word);d.person=user;return next(d.chain.length+' links · spelling is host-checked')}
 case 'odd':{
  if(d.closed)return stop('Round complete · choose Next puzzle')
  const at=raw?/^[1-4]$/.test(raw)?+raw-1:-1:n%2===0?d.question[1]:(d.question[1]+1)%4
  if(at<0)return stop('Try 1, 2, 3 or 4')
  d.chosen=at;d.closed=at===d.question[1];d.person=user;return next(d.closed?d.question[2]:'Try a different one')}
 case 'queue':
  if(op==='next'){if(!d.queue.length)return stop('Queue empty');d.current=d.queue.shift();return next('Now up · '+d.current)}
  if(same(raw,'!leave')){const i=d.queue.findIndex(v=>same(v,user));if(i<0)return stop('Not in queue');d.queue.splice(i,1);return next(user+' left')}
  if(raw&&!same(raw,'!join'))return stop('Use !join or !leave')
  if(d.queue.length>=Math.min(50,c.target))return stop('Queue full')
  if(d.queue.some(x=>same(x,user))||same(d.current||'',user))return stop('Already in line')
  d.queue.push(user);return next(user+' joined')
 case 'pointCard':
  if(raw&&!same(raw,'!points'))return stop('Use !points')
  d.value=raw?desk.snapshot54().points.get(key)||0:d.value+amount;d.person=user;break
 case 'randomRank':d.badge=d.titles[weighted(f,d.titles.length)]||'Nova';d.person=user;break
 case 'lastCycle':case 'lastRail':
  d.focus=events.indexOf(event);d.last[d.focus][1]=user;return next(event+' · '+user)
 case 'statLoop':
  d.focus=e?statIndex[event]:(d.focus+1)%6;d.numbers[d.focus]=d.focus===0&&e?amount:d.numbers[d.focus]+amount;break
 case 'songQueue':{
  const rows=queueSongs()
  if(!rows.length&&f.sample==='Examples'){d.tracks.push(d.tracks.shift());return next('Fictional titles · next sample')}
  d.tracks=rows;return next(rows.length?'Queue refreshed':'No approved requests · open Song Requests')}
 case 'giftLoop':case 'giftTrio':{
  const idx=e?d.items.findIndex(([name])=>giftEq(name,e)):n%3
  if(idx<0)return stop('Gift not in this collection')
  d.focus=idx;d.items[idx][1]+=amount;d.success=d.items.every(row=>row[1]>=c.target)
  return next(d.success?'All three complete':d.items[idx][0]+' ×'+d.items[idx][1])}
 case 'actionStrip':d.focus=(d.focus+1)%Math.max(1,d.prompts.length);return next(d.prompts[d.focus]||'No enabled commands')
 case 'vipBox':
  if(!d.fans.some(x=>same(x,user)))d.fans.unshift(user)
  d.fans.length=Math.min(9,d.fans.length);break
 case 'subRank':d.person=user;d.value=e?.level||d.value+1;break
 case 'giftEntry':d.person=e?.user||f.alias;break
 case 'keys':d.key=op==='pad'?side:n%4;break
 case 'ice':d.hidden=false;d.stamp=op==='thaw'?0:countdown(f.seconds);d.hidden=op==='thaw';return next(d.hidden?'Thawed':'Frost active')
 case 'giftCinema':{
   const accepted=sources71.cue(c,d,e,f)
   if(!accepted.ok)return stop(accepted.note)
   return next(accepted.note)
  }
  case 'spotShow':d.hidden=false;d.person=user;d.stamp=f.display==='Hold for layout'?0:countdown(4);return next(f.mode+' · '+user)
 case 'pet':d.value=d.value>=d.target?1:d.value+1;d.success=d.value>=d.target;break
 case 'firework':d.person=user;d.value=amount;break
 default:d.person=user;d.value+=amount
 }
 return next()
}

const legacyHints={
 follow:'Use follows during this session or the last verified account total. The editor uses samples.',likes:'Count the likes in each sample, not just the number of events.',shares:'Celebrate a share target.',gifts:'Count completed gift units. Choose a specific gift in the library.',timer:'Start, pause or adjust your countdown. Extensions are capped per session.',ranks:'Rank by gift count and animate new positions.',battle:'Practise both scores here. Stream Lab accepts !team a and !team b.',chat:'A short, readable list of chat messages.',hearts:'Send a stream of hearts on likes.',jar:'Drop gifts into a transparent jar. Set its capacity.',count:'Switch between new follows this session and the verified account total. Samples never overwrite a profile.',watch:'Set the starting audience reading.',stats:'Show viewers, likes and activity together.',last:'Display the newest interaction.',lastFollow:'Recognise the newest follower.',lastGift:'Display your latest supporter.',welcome:'A follower thank-you. Use Actions for automatic cues.',entrance:'A welcome when a viewer joins.',level:'Show a sample gifter level increase.',challenge:'Track one gift challenge.',poll:'Two choices. Practise a vote here or use Stream Lab for one vote per alias.',wall:'React to chat with animated emblems.',burst:'Use the gift library to replace the star with a matching icon.',news:'Alternate two messages on cue.',social:'Display your social handles one at a time.',ticker:'Mix events or filter by audience and event type.',spot:'Bring a single message on screen.',topGift:'Highest single gift value. Counts are shown separately.',topStreak:'Best consecutive gift count. Rose is the sample. No native gift video is bundled.',wheel:'Rotate through eight free activity prompts.',train:'Build a 30-second chain of activity.',milestone:'Show successive follower targets.',collection:'See the most collected gifts, ranked by units.',likesBoard:'Rank by total likes.',pointsBoard:'Compare points in this local rehearsal.',fanBadge:'Greet a fan and display their fan club level.',playing:'Uses the title marked on air. No audio or service is connected.',guess:'Practise !guess in Stream Lab.',disc:'Try !drop in Stream Lab. Points are for practice only.',draw:'Use !join in Stream Lab. Free draws with no prizes.',campaign:'Count a set of gifts over a campaign.',giftAlert:'Welcome a gift on screen. Use Actions for automatic cues.'
}
const help=t=>t.help||legacyHints[t.id]||''
const labels={giftGallery:'Unlock next gift',followEquals:'Test follow',likeEquals:'Test like',giftCinema:'Test gift animation',tapRun:'Send taps',place:'Add points',league:'Add progress',boardCycle:'Next table',roomScore:'Point A',prediction:'Vote A',summit:'Take lead',pitch:'Try a vote',survival:'Eliminate one',roll:'Roll',compass:'Try answer',cipher:'Try word',missing:'Try letter',scramble:'Try answer',relayWord:'Add word',odd:'Try a pick',raid:'Send likes',queue:'Join queue',pointCard:'Show points',giftLoop:'Next gift',giftTrio:'Add gift',songQueue:'Refresh queue',snow:'Stir flakes',ice:'Freeze',cameraSkin:'Run lights',pet:'Recharge',keys:'Tap pad',actionStrip:'Next prompt',spotShow:'Play alert',statLoop:'Next stat',lastCycle:'Next event',randomRank:'Reveal rank',firework:'Launch',downGoal:'Add progress',customGoal:'Add step'}
const typed={summit:'!claim',pitch:'!pick 1',survival:'!in',roll:'!roll',compass:'Answer',cipher:'Five letters',missing:'A letter',scramble:'Answer',relayWord:'Next word',odd:'1–4',queue:'!join',pointCard:'!points',prediction:'!vote b'}
const extras={
 pitch:[['close','End voting']],roomScore:[['b+','Point B'],['close','Final'],['again','Rematch']],
 prediction:[['b+','Vote B'],['close','Lock'],['a','Result A'],['b','Result B']],
 queue:[['next','Call next']],ice:[['thaw','Thaw']],compass:[['hint','Clue'],['nextPuzzle','Next puzzle']],cipher:[['nextPuzzle','Next puzzle']],missing:[['nextPuzzle','Next puzzle']],scramble:[['nextPuzzle','Next puzzle']],odd:[['nextPuzzle','Next puzzle']],
 timer:[['hold','Pause'],['minus30','−30s'],['minus','−10s'],['plus','+10s'],['plus30','+30s']],
 heartGoal:[['more','+1'],['less','−1']]
}
const padLabels=f=>f.keys==='Arrows'?['↑','←','↓','→']:f.keys==='Pad'?['X','Y','A','B']:['W','A','S','D']
function testBar(c){
 const f=pref(c),id=c.type
 if(id==='giftGallery')return gxGallery.testBar(c)
 let options=[...broadcast71.tryButtons(c),...(extras[id]||[])]
 if(id==='roomScore'&&f.teams!=='1 v 1')options.splice(1,0,['c+','Point C'],['d+','Point D'])
 const bar=options.map(([key,title])=>`<button type="button" data-atlas="${key}" onclick="atlas60.operate('${key}')">${title}</button>`).join('')
 const hint=typed[id]
 const form=hint?`<form class="entry60" onsubmit="event.preventDefault();atlas60.tryChat()"><label>Test alias<input id="alias60" value="Nova" required autocomplete="off" maxlength="22"></label><label>Practice input<input id="guess60" autocomplete="off" required maxlength="48" placeholder="${hint}"></label><button>Try</button></form>`:''
 const pad=id==='keys'?`<div class="key60" role="group" tabindex="0" aria-label="Test pad. Listens only while this area has focus." onkeydown="atlas60.pad(event)">${padLabels(f).map((s,i)=>`<button type="button" onclick="atlas60.operate('pad',${i})">${s}</button>`).join('')}</div>`:''
 return bar||form||pad||broadcast71.standings(c)?`<div class="atlasTry">${bar?'<div class="row">'+bar+'</div>':''}${form}${pad}</div>`:''
}
function options(c){
 const f=pref(c),fs=fields(c)
 if(!fs.length)return ''
 const field=x=>{
  const key='data-setting="'+x.key+'" onchange="atlas60.edit(this)"',val=f[x.key]
  return '<label>'+x.label+(x.values?'<select '+key+'>'+x.values.map(v=>'<option value="'+esc(v)+'" '+(v===val?'selected':'')+'>'+esc(c.type==='pet'&&x.key==='finish'?({Orbit:'GIX Assistant',Luna:'Coach GIX',Spark:'GIX Editor',Muse:'GIX Artist'})[v]||v:v)+'</option>').join('')+'</select>':'<input '+(x.key==='additional'?'':'required ')+key+(x.cap?' maxlength="'+x.cap+'"':' type="number" min="'+x.min+'" max="'+x.max+'"')+' value="'+esc(String(val))+'">')+'</label>'
 }
 if(gxGallery.ids.has(c.type))return '<div class="opts60">'+fs.map(field).join('')+'</div><small>'+gxGallery.note(c)+'</small>'
 return broadcast71.optionPanel(c,f,fs,field)||`<div class="opts60">${fs.map(field).join('')}</div>`
}
let watch,sendTimer
function reset(){
 clearInterval(watch);watch=null
}
function onDraw(){
 reset()
 const c=widgetConfig,d=widgetData,root=$('widgetCanvas')
 if(!root||!c||!d)return
 if(d.round71&&root.querySelector('[data-round71]')){
  const tick=()=>{
   if(widgetData!==d||!root.isConnected){reset();return}
   broadcast71.syncClock(root,d)
   if(!broadcast71.seconds(d))reset()
  }
  watch=setInterval(tick,400);tick()
 }
 if(d.stamp>0){
  const sync=()=>{
   if(widgetData!==d||!root.isConnected){reset();return}
   if(reconcile(c,d)){paintWidget(true);note();return}
   const clock=root.querySelector('[data-time60]')
   if(clock&&clock.textContent!==timeLeft(d)+'s')clock.textContent=timeLeft(d)+'s'
  }
  watch=setInterval(sync,200);sync()
 }
 if(c.type==='timer'&&document.querySelector('[data-atlas=hold]'))document.querySelector('[data-atlas=hold]').textContent=d.paused?'Resume':'Pause'
}
function note(){
 if($('widgetNotice'))$('widgetNotice').textContent=widgetData.note||'Test updated'
}
function pad(event){
 if(event.repeat)return
 const names=pref(widgetConfig).keys==='Arrows'?['ArrowUp','ArrowLeft','ArrowDown','ArrowRight']:padLabels(pref(widgetConfig))
 const i=names.findIndex(k=>same(k,event.key))
 if(i>=0){event.preventDefault();operate('pad',i)}
}
function operate(op,i=0){
 const d=widgetData,c=widgetConfig
 if(!d||!c)return
 if(op==='nextPuzzle'){
  const f=pref(c);c.studio60={...f,puzzle:f.puzzle%(c.type==='odd'?quizzes.length:words.length)+1}
  document.querySelector('[data-setting=puzzle]').value=c.studio60.puzzle;widgetDirty=true;resetWidget();return
 }
 if(c.type==='heartGoal'&&['less','more'].includes(op)){
  d.hidden=false;d.previous=d.value;d.value=Math.max(0,d.value+(op==='more'?1:-1));d.note='Count adjusted · '+d.value;d.success=false;outcome(c,d);paintWidget();note();return
 }
 if(c.type==='timer'){
  const hold=document.querySelector('[data-atlas=hold]')
  if(op==='hold'){
   if(!d.paused&&!d.end)return toast('Start the countdown first')
   if(!d.paused){clearInterval(widgetClock);d.value=d54(d,c);d.paused=true;d.end=0}
   else{d.paused=false;d.end=countdown(d.value);runWidgetClock(d,c)}
   hold.textContent=d.paused?'Resume':'Pause';d.note=d.paused?'Countdown paused':'Countdown resumed'
  }else{
   const now=d54(d,c),delta=(op.startsWith('plus')?1:-1)*(op.endsWith('30')?30:10)
   d.value=number(now+delta,0,9599);d.touched=true
   if(d.end){d.end=countdown(d.value);if(!d.value){d.value=-1;runWidgetClock(d,c);if(d.expired){note();return}}}
   d.note='Test only · '+d.value+' seconds'
  }
  paintWidget(true);note();return
 }
 if(op.endsWith('+'))i='abcd'.indexOf(op[0])
 play(c,d,null,i,op);if(c.type!=='giftGallery'||!String(op).startsWith('sample')||!d.album?.suppress)paintWidget();note()
}
function preset(s){
 const field=$('wValue')
 if(!field||widgetConfig?.type!=='timer')return
 if((widgetData?.end||widgetData?.paused)&&!confirm('Reset the test countdown to '+(s/60)+' minutes?'))return
 field.value=s;field.dispatchEvent(new Event('input',{bubbles:true}));note()
}
function edit(el){
 const c=widgetConfig
 if(!el.reportValidity())return
 const f=pref(c),name=el.dataset.setting,old=f[name]
 if(old===undefined)return
 f[name]=el.type==='number'?+el.value:string(el.value,140)
 if(name==='collected'&&f.collected>=f.slots){el.value=old;return toast('Held fragments must be fewer than the promotion target.')}
 if(name==='slots'&&f.collected>=f.slots){f.collected=f.slots-1;document.querySelector('[data-setting="collected"]').value=f.collected}
 if(!String(f[name]).trim()&&name!=='additional'||el.type!=='number'&&el.tagName!=='SELECT'&&(privateText(f[name])||/[<>]/.test(el.value))){el.value=old;return toast('Use short display text without private details or links.')}
 if(name.startsWith('item')){
  const other=Object.keys(f).find(key=>key!==name&&key.startsWith('item')&&f[key]===f[name])
  if(other){f[other]=old;document.querySelector('[data-setting='+other+']').value=old}
 }
 if(name==='odds'){
  const a=listOf(f.odds,12)
  if(a.length!==listOf(f.list).length||a.some(x=>!/^\d{1,5}$/.test(x))||!a.some(x=>Number(x)>0)){el.value=old;return toast('Use a whole number per title, at least one greater than zero.')}
 }
 if(name==='list'){
  const arr=listOf(f.list,12)
  if(c.type==='randomRank'){
   if(arr.length>6||arr.length<2||unique(arr).length!==arr.length){el.value=old;return toast('Enter two to six different titles')}
   if(arr.length!==listOf(f.odds).length){f.odds=arr.map(()=>1).join(', ');document.querySelector('[data-setting="odds"]').value=f.odds}
  }
  if(c.type==='statLoop'&&(arr.length!==6||arr.some(x=>!/^\d{1,6}$/.test(x)))||!arr.length||c.type==='survival'&&unique(arr).length<2){el.value=old;return toast(c.type==='statLoop'?'Use six numbers, separated by commas.':'Check your list. At least two names for knockout.')}
 }
 if((name==='basis147'||name==='digits')&&['count','follow'].includes(c.type)){
  if(account(c))c.digits147=c.studio60?.digits||'Exact'
  else c.sessionDigits147=c.studio60?.digits||'Short'
 }
 c.studio60={...c.studio60,...f};widgetDirty=true
 if(name==='basis147'){
  if(f[name]==='Account total')c.studio60.digits=c.digits147||'Exact'
  else c.studio60.digits=c.sessionDigits147||'Short'
  widgetDirty=true;widgetData=widgetModel(c);drawEditor()
  document.querySelector('[data-setting="basis147"]')?.focus({preventScroll:true})
  return
 }
 if(gxGallery.ids.has(c.type)){paintWidget(false);return}
 if(name==='viewerFace'&&typeFor(c).kind==='prize')c.showAvatar=f.viewerFace==='On'
 const layoutChanged=name===broadcast71.keyFor(c)
 if(c.type==='giftCinema'&&name==='ratio'){changeFormat(f.ratio==='9:16');return}
 if(name==='teams'||layoutChanged)broadcast71.refresh(el,c)
 if(layoutChanged&&broadcast71.standings(c)&&(old==='Pack original'||f[name]==='Pack original')){resetWidget();return}
 if(broadcast71.visual(c,name)){paintWidget(true);return}
 if(c.type==='timer'){paintWidget(true);return}
 if(['rotate','period','shape','ratio','finish','mode','density','caption','captionText','handle','line','keys','growth','end','step'].includes(name)){paintWidget(true);return}
 if(name==='teams'||name==='source'){
  const node=document.querySelector('.atlasTry')
  if(node)node.outerHTML=testBar(c)
 }
 resetWidget()
}
function tryChat(){
 const user=v('alias60'),text=v('guess60')
 if(!/^[\w -]{1,22}$/.test(user)||!text||[user,text].some(v=>privateText(v)||/[<>]/.test(v)))return toast('Use a fictional alias and short public text')
 play(widgetConfig,widgetData,{user,text,event:'Chat',amount:1});paintWidget();note()
}
function aliases(t){
 const common={'ranks':'top gifters gift board top streakers streak leaderboard best streak coin leaders','level':'gifter level up','timer':'subathon countdown timer','lastFollow':'last follower','lastGift':'last gifter','giftAlert':'gift alerts','welcome':'follower alert','fanBadge':'fan club entrance','news':'announcements','social':'social media','wall':'emote wall','battle':'team vs team','burst':'gift cannon','jar':'coin jar','topGift':'top gift','topStreak':'top streak rose'}
 return [t.tags,common[t.id],{"topGift":"highest single gifter","ticker":"live feed activity","chat":"feeds chat chatbox","draw":"last one in free raffle name draw","train":"hype train","campaign":"gift campaigns","lastCycle":"last x overlays last events carousel","lastRail":"last x overlays last events bar","cameraSkin":"graphic overlays frame trim","collection":"gift challenges","giftTrio":"gift challenges progress","last":"last events last x overlays","chatDock":"feeds obs dock","giftCount":"gift counter","ranks":"top gifter leaderboards","boardCycle":"leaderboards","news":"announcements","disc":"discdrop","poll":"polls/predictions predictions polls","prediction":"polls/predictions predictions polls","guess":"guess the number","downGoal":"countdown goals","timer":"timers","wheel":"wheel of actions wheel actions spin wheel","statLoop":"stream stats rotator","fanBadge":"fan club level super fans","profile":"tiktok card profile","giftAlert":"gift alerts","spotShow":"full screen alerts"}[t.id],t.kind==='goal'?'goal overlays bar radial dial text tower progress target':t.kind==='rank'?'rankings leaderboards':t.kind==='feed'?'feeds':'',t.name,t.group].join(' ')
}
return {account,accountFormat,frame,preset,tally,listOf,giftEq,giftPass,coinValue,additions,register,extra,fields,pref,seed,play,options,testBar,operate,tryChat,edit,pad,padLabels,applyDefaults,size,help,labels,aliases,available,gifts,events,boardLabels,metrics,reconcile,timeLeft,onDraw,reset,agree}
})()
