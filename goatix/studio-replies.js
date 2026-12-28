/* Plain-language, deterministic guides for the Studio preview. Read-only queries.
   No timer, no model impersonation, no automatic execution of editor commands. */
'use strict'
const guides140=(()=>{
 const names={assistant:'Assistant',editor:'Editor',designer:'Designer',coach:'Coach'}
 const art={assistant:'standard',editor:'edit',designer:'artist',coach:'coach'}
 const routes={assistant:5,editor:6,designer:15,coach:7}
 const cards={
   assistant:['Build a goal','Preview an alert','Set up TTS','What do you remember?'],
   editor:['Review my cuts','Find quiet spots','Help with captions'],
   designer:['Try a sticker','Make a banner','Remove a background','Gift card'],
   coach:['Review my stream','Compare comments','How about shares?','Check diamonds']
 }
 function context(k){return {overlays:'Overlay Studio',actions:'Actions & Events',speech:'Text to Speech',dashboard:'Live Dashboard',lab:'Stream Lab',artist:'GIX Design',brand:'Brand Identity',bot:'Chatbot',songs:'Song Requests',sounds:'Sound Alerts',migration:'Migration Centre',settings:'Settings',academy:'Academy',giveaways:'Giveaways',loyalty:'Loyalty Points',coach:'Coach GIX',editing:'GIX Edit'}[k]||''}
 function starters(role,k){
  if(role!=='assistant')return cards[role]
  const map={overlays:['Preview a goal','Try my brand'],actions:['Test a gift alert','Why was it skipped?'],speech:['Set up TTS','Why is my voice silent?'],dashboard:['How do I practise?','Show me reports'],editing:['Review my cuts','Trim a clip'],coach:['Review my stream','How about shares?'],artist:['Make a banner','Gift card'],lab:['Try a poll','Run a giveaway'],bot:['Try a command','Review my replies'],brand:['Use my brand','Preview an alert'],loyalty:['How do points work?','Run a giveaway'],giveaways:['Run a giveaway','How do points work?']}
  return map[k]?map[k]:cards[role]
 }
 function header(role){
  const p=gix140.fields(),user=gix140.name(),nick=user?', '+user:''
  const casual=p.banter!=='None'&&p.persona!=='Direct'
  const standard={
   assistant:casual?'Hey'+nick+' 👋':'Hello'+nick,
   editor:'Let’s cut a short'+nick,
   designer:'What are we making'+nick+'?',
   coach:'Ready for a review'+nick+'?'}
  const body={
   assistant:p.goals?'Your focus is '+p.goals+'. Where should we start?':'Pick a tool or ask me about your setup.',
   editor:[p.editing,p.captions,p.sfx].filter(Boolean).join(' • ')||'Review your current cut plan or bring a clip to Edit.',
   designer:p.branding?'Your style is '+p.branding+'. Pick a canvas.':'Try a layout, then make it yours in Design.',
   coach:p.coach?'Your focus is '+p.coach+'. Let’s check the numbers.':'Explore views, comments and shares from a saved report.'}
  return [standard[role],body[role]]
 }
 const clipSummary=()=>{
  const cuts=state.cutProject?.cuts||[]
  return {count:cuts.length,length:Math.round(cuts.reduce((n,c)=>n+Math.max(0,c.end-c.start),0)*10)/10}
 }
 function answer(role,q,linked='',prior='',again=0){
   const p=gix140.fields(),key=q.trim().toLowerCase()
   const joke=p.banter==='Game on'&&p.persona!=='Direct'
   const suggest=p.proactive!=='Only when asked'
   const out=(text,action=null,title='',preview=null)=>({text,action,title,preview})
   if(/^(hello|hey|hi|yo|morning|hiya|gg|sup|bro|mate)[ !?.👋]*$/i.test(key)){
     const who=gix140.name()
     return out((joke?'Lobby’s open 🎮':p.persona==='Direct'?'Hello.':'Hey'+(who?', '+who:'')+'!')+(p.games?' More '+p.games+' today?':' '+header(role)[1]))
   }
   if(/know me|my profile|personalise|what do you know/.test(key))return out('Tell me only what helps. You can skip any question and change or remove your answers later.','profile','Get to Know Me')
   if(/remember|memory|forget|preferences/.test(key)){
    const f=Object.entries(p).map(([k,v])=>k+' · '+v)
    return out(f.length||creator.prefs.length?'Shared on this device\n'+f.concat(creator.prefs.map(x=>'Note · '+x)).join('\n'):'No saved answers or notes yet. I only use preferences you choose to keep.','manage','Review memory')
   }
   if(/^(thanks?|cheers|ty|nice|great|ok|okay|ggs)\b/.test(key))return out(joke?'GGs. You bring the clips, I’ll bring the shortcuts. 🐐':'You’re welcome'+(gix140.name()?', '+gix140.name():'')+'.')
   const composed=prior&&/^(why|how|yes|more|and|that|it|what about|what next|try again|explain)/i.test(key)?key+' '+prior.toLowerCase():key
   if(/briefing|today|where do i start/.test(key)){
     return out((p.goals?'Goal · '+p.goals+'\n':'')+(p.schedule?'Schedule · '+p.schedule+'\n':'')+widgetPresets.length+' saved presets, '+rules.filter(x=>x.on).length+' enabled practice rules and '+state.sessions.length+' stream reports on this device.'+(suggest?' Start with a rehearsal in Live Dashboard.':''),1,'Open dashboard')
   }
   if(/\b(stream\s*deck|elgato|hotkeys?)\b/.test(composed))return out('In Windows Desktop 0.1.3, choose Stream Deck at the bottom and start with Check status. Map System → Hotkey to the F1 shortcut shown. Test it before enabling. The browser can show the guide but cannot register keys.','deck','Set up Stream Deck')
   if(/points|loyalty/.test(composed))return out('You can recognise regulars with local points. Try adding a sample alias. Optional chat scoring is limited to once a minute. Points never buy entry or prizes.',18,'Loyalty Points')
   if(/giveaway|free draw/.test(composed))return out('Add a different alias for each turn or test !join. One place per alias. Pick once to close a free round.',17,'Open Giveaways')
   if(/chatbot|chat command|my replies|try a command/.test(composed))return out('Try a command fills in a draft for !clip. Save the reply and test it as Nova. Nothing posts to real chat.',14,'Open Chatbot')
   if(/how do i practi[cs]e|^start practice/.test(composed))return out('Start a practice session on Live Dashboard. Run a sample follow and try a message. Leave the dashboard to pause it.',1,'Live Dashboard')
   if(/tutorial|teach me|academy/.test(composed))return out('Pick a walkthrough in Academy. Each lesson opens the matching tool and you can mark it complete when you’ve tried it.',16,'Academy')
   if(role==='coach'||/coach|review my stream|comments|views|report|diamonds|shares/.test(composed)){
    const topic=/diamond/.test(key)?'diamonds':/share|reach/.test(key)?'reach':/view/.test(key)?'views':/comment/.test(key)?'comments':({Views:'views',Shares:'reach',Diamonds:'diamonds'})[p.coach]||'comments'
    const rows=reports34(),latest=rows.at(-1)
    const present=latest?['views','comments','shares','diamonds'].map(n=>[n,latest[n]]).filter(([,n])=>Number.isFinite(n)):[]
    return out((demo34?'Sample reports · ':'')+analysis34(topic)+(joke&&suggest?' One change per run. No need to speedrun everything. 🎯':''),7,rows.length?'Review reports':'Log a stream',{kind:'report',sample:demo34,rows:present})
   }
   if(role==='designer'||/design|sticker|banner|emote|background|gift card/.test(composed)){
    const i=/emote/.test(composed)?2:/sticker|outline|background/.test(composed)?1:/gift card/.test(composed)?3:0
    const tip=/remove|background|cutout/.test(composed)?'Choose your photo, pick the background on the canvas and adjust tolerance. It removes a connected colour. For hair or a busy scene, start with a cutout.':
    ['A banner needs one line people can read at a glance. Try a short title on the left and keep the artwork on the right.','A clear silhouette and a pale outline read well on dark gameplay. Try a short expression like GG!','Keep the face big and test it at chat size. Two or three letters are enough.','Make a thank-you graphic with your own words and artwork. The result is a PNG, separate from TikTok gifts.'][i]
    return out(tip+(p.branding?' Your saved look is “'+p.branding+'”.':''),'design','Open in Design',{kind:'design',type:i})
   }
   if(role==='editor'||/edit|trim|quiet|caption|highlight|clip|my cuts/.test(composed)){
    const r=clipSummary()
    let text=/quiet|silence|dead air/.test(key)?'Analyse audio measures energy on your device. Compare the loudest point with the pauses around it. Review before trimming.':
    /caption/.test(key)?'Select a clip and add one short line. In the brief box, “Caption Final round” applies text to the selected cut.'+(p.captions?' Your preference is '+p.captions+'.':''):
    r.count?'You have '+r.count+' cuts, '+r.length+' seconds total. Review each start and end before exporting the plan.':'Choose a clip first. Set the In and Out points around the payoff, then play the cut.'
    if(p.editing)text+=' Edit preference · '+p.editing+'.'
    return out(text,6,'Open Edit',{kind:'edit',...r})
   }
   if(/overlay|goal|gift alert|preview an alert|try my brand/.test(composed)){
    const id=/gift|alert/.test(composed)?'welcome':/like/.test(composed)?'likes':'follow'
    if(/test a gift/.test(key))return out('Choose a screen, select Gift and save your trigger. Use Test beside the rule. Nothing is sent to a real stream.',3,'Open Actions & Events')
    return out((again%2?'Another angle · Compare a narrow style against your gameplay. ':'')+(id==='welcome'?'Here’s a welcome alert with sample data. Choose a follower rule in Actions & Events for a timed alert.':'Start with a goal. Use the style arrows to try another look, then add it to your scene.')+(creator.identity?' You can apply your saved colours in the editor.':''),'overlay','Customise sample',{kind:'overlay',id})
   }
   if(/poll|game|lab/.test(composed))return out('In Stream Lab choose a poll. Send !vote a as one alias, then change the alias and try !vote b.',12,'Stream Lab')
   const contextKey=gValid(linked)
   const r=gProvider.answer({question:composed,context:contextKey==='editing'?'':contextKey})
   const target={actions:3,speech:4,overlays:2,dashboard:1,control:1,songs:11,lab:12,sounds:13,bot:14,brand:8,coach:7,editing:6,settings:10,migration:9}[r.target]
   return out(r.a||'Try “Build a goal” or open Academy for a walkthrough.',target??null,target?routes53[target].label:'')
 }
 return Object.freeze({names,art,routes,context,starters,header,answer})
})()
