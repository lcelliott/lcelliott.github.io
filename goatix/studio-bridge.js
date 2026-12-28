/* GIX ↔ Studio. Proposed gix.chat.v1 receiver, not a server or a model.
   This distribution has no transport. No auth material or connection string here.
   The future first-party trusted host authenticates the principal, assigns conversation
   membership and enforces entitlements. A browser ID is never proof of authority. */
'use strict'
const gixBridge140=(()=>{
 const version='gix.chat.v1',roles=Object.freeze(['assistant','editor','coach','designer'])
 const restrictions={
  chat:'message.send message.reply message.edit message.regenerate message.ack conversation.create',
  cancelChat:'message.cancel',
  sessionHistory:'conversation.list conversation.search conversation.get',
  memory:'memory.list memory.propose memory.approve memory.reject memory.update memory.delete memory.clear memory.enable memory.disable',
  feedback:'feedback.submit',
  previewReview:'preview.approve preview.reject',
  realMediaJobs:'task.cancel task.retry',
  uploads:'attachment.upload attachment.init attachment.complete',
  voice:'voice.transcribe voice.speak',
  notifications:'notification.preferences',briefing:'briefing.preferences'
 }
 const gates=new Map(Object.entries(restrictions).flatMap(([cap,ops])=>ops.split(' ').map(op=>[op,cap])))
 const grants=Object.freeze([...gates.keys()])
 const readOnly=['conversation.list','conversation.get','conversation.search','memory.list']
 const need=(v,msg='Invalid GIX event')=>{if(!v)throw Error(msg)}
 const id=x=>typeof x==='string'&&/^[a-zA-Z0-9_.:-]{1,128}$/.test(x)
 const str=(x,max=4000)=>typeof x==='string'&&x.length<=max&&!/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(x)
 const plain=x=>!!x&&Object.getPrototypeOf(x)===Object.prototype
 const stamp=x=>str(x,32)&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(\.\d{1,6})?Z$/.test(x)&&Number.isFinite(Date.parse(x))
 const at=()=>new Date().toISOString(),uid=()=>crypto.randomUUID()
 const scoped=(p,n)=>Object.hasOwn(p,n)&&id(p[n])
 const count=x=>Number.isSafeInteger(x)&&x>=0
 const requiredVersion=new Set(['message.edit','message.regenerate','memory.approve','memory.reject','memory.update','memory.delete','memory.clear','memory.enable','memory.disable','preview.approve','preview.reject','notification.preferences','briefing.preferences'])
 const editFields={
  'conversation.create':'title','conversation.list':'cursor','conversation.get':'cursor','conversation.search':'query cursor',
  'message.send':'text attachmentIds','message.edit':'messageId revisionId text','message.regenerate':'messageId revisionId','message.reply':'text attachmentIds','message.ack':'messageId receipt',
  'message.cancel':'requestId',
  'task.cancel':'jobId','task.retry':'jobId previousRequestId',
  'memory.list':'cursor','memory.propose':'text shared','memory.approve':'memoryId','memory.reject':'memoryId','memory.update':'memoryId text','memory.delete':'memoryId','memory.clear':'confirm','memory.disable':'','memory.enable':'',
  'feedback.submit':'messageId revisionId thumb correction','preview.approve':'proposalId','preview.reject':'proposalId',
  'attachment.init':'mime bytes kind','attachment.complete':'assetId','attachment.upload':'assetId',
  'voice.speak':'messageId revisionId','voice.transcribe':'assetId',
  'notification.preferences':'enabled','briefing.preferences':'enabled'
 }
 function checkPayload(op,p){
   need(plain(p)&&JSON.stringify(p).length<=65535)
   const keys=editFields[op].split(' ').filter(Boolean)
   need(Object.keys(p).every(k=>keys.includes(k)),'Unexpected request field')
   for(const k of keys){
     const x=p[k]
     if(k==='cursor'&&x==null||k==='title'&&x==null||k==='attachmentIds'&&x==null||k==='shared'&&x==null||k==='correction'&&x==null)continue
     if(k==='thumb'){need([-1,0,1].includes(x)||x==null&&!!p.correction);continue}
     if(k==='attachmentIds'){need(Array.isArray(x)&&x.length<=4&&x.every(id));continue}
     if(k==='text'||k==='title'||k==='query'||k==='correction'){
       need(str(x,k==='title'?64:k==='text'&&op.startsWith('message.')?800:160)&&!!x.trim(),'Invalid content');continue
     }
     if(k==='enabled'||k==='shared'){need(typeof x==='boolean');continue}
     if(k==='confirm'){need(x===true);continue}
     if(k==='receipt'){need(x==='received'||x==='read');continue}
     if(['mime','bytes','kind'].includes(k))continue
     need(id(x),'An opaque reference is required')
   }
   if(op==='attachment.init'){
     const limits={image:10,video:100,document:p.mime==='application/pdf'?8:.25}
     const kinds={'image/jpeg':'image','image/png':'image','image/webp':'image','video/mp4':'video','video/webm':'video','application/pdf':'document','text/plain':'document','text/markdown':'document'}
     need(Object.hasOwn(kinds,p.mime)&&kinds[p.mime]===p.kind&&count(p.bytes)&&p.bytes>0&&p.bytes<=limits[p.kind]*1024*1024)
   }
 }
 const eventTypes=new Set(('message.accepted message.received message.read message.processing message.delta message.completed message.cancelled message.failed '+
   'task.queued task.started task.progress task.completed task.failed task.cancelled memory.proposed memory.approved memory.rejected memory.updated memory.deleted memory.cleared memory.disabled memory.enabled '+
   'feedback.recorded preview.ready preview.applied preview.rejected notification.delivered capability.unavailable').split(' '))
 const states=Object.freeze([...eventTypes])
 const memoryTarget={'memory.propose':'proposed','memory.approve':'approved','memory.reject':'rejected','memory.update':'updated','memory.delete':'deleted','memory.clear':'cleared','memory.disable':'disabled','memory.enable':'enabled'}
 // Keep an isolated contiguous cursor per authenticated conversation. This log never stores chat text.
 function journal({mode,conversationId,capabilities={},after=0}){
   need(roles.includes(mode)&&id(conversationId)&&count(after))
   const seen=new Map(),requests=new Map(),jobs=new Map(),keys=new Map()
   let cursor=after
   function expect(req){
     need(plain(req)&&req.v===version&&req.conversationId===conversationId&&req.mode===mode&&id(req.requestId)&&grants.includes(req.operation))
     const before=requests.get(req.requestId)
     if(before){need(req===before.request,'Request id reused');return before}
     if(!readOnly.includes(req.operation)){
       need(scoped(req,'idempotencyKey')&&!keys.has(req.idempotencyKey),'Idempotency key reused')
       keys.set(req.idempotencyKey,req.requestId)
     }
     const r={request:req,phase:0,offset:0,closed:false}
     requests.set(req.requestId,r)
     return r
   }
   function accept(e){
     need(plain(e)&&e.v===version&&e.conversationId===conversationId&&id(e.eventId)&&id(e.requestId)&&id(e.messageId)&&stamp(e.at)&&count(e.seq)&&e.seq>0&&eventTypes.has(e.type)&&plain(e.payload))
     const p=e.payload,s=e.type
     need(!('mode' in p)||p.mode===mode,'Wrong role')
     const old=seen.get(e.eventId)
     if(old){need(old.seq===e.seq&&old.requestId===e.requestId&&old.type===s&&old.messageId===e.messageId,'Changed envelope');return null}
     need(e.seq===cursor+1,'Event gap or stale sequence. Resume from the last contiguous cursor.')
     const r=requests.get(e.requestId)
     need(r,'Unknown request')
     const original=r.request,op=original.operation
     if(op==='message.ack')need(s==='capability.unavailable'||s==='message.'+original.payload.receipt,'Receipt operation cannot generate a response')
     const clean={type:s,at:e.at,seq:e.seq,eventId:e.eventId,requestId:e.requestId,messageId:e.messageId,conversationId}
     if(r.messageId)need(r.messageId===e.messageId||(['message.read','message.received'].includes(s)&&r.userMessageId===e.messageId),'Wrong message')
     if(p.replyToMessageId!==undefined&&r.userMessageId)need(p.replyToMessageId===r.userMessageId,'Wrong reply target')
     if(s==='capability.unavailable'){
       need(!r.closed&&p.operation===op&&str(p.reason,180));clean.reason=p.reason;r.closed=true
       if(str(p.alternative,180))clean.alternative=p.alternative
     }else if(s.startsWith('message.')){
       need(op.startsWith('message.')||op==='task.retry')
       const ack=s==='message.received'||s==='message.read'
       need(!r.closed||ack,'Message is already closed')
       if(s==='message.accepted'){
         need(!r.phase&&p.mode===mode&&typeof p.durable==='boolean'&&(!p.durable||capabilities.persistentConversations===true))
         if(p.assistantMessageId!==undefined)need(id(p.assistantMessageId)&&p.assistantMessageId!==e.messageId)
         r.userMessageId=e.messageId
         clean.durable=p.durable;r.messageId=p.assistantMessageId||e.messageId;r.phase=1
         clean.assistantMessageId=r.messageId
       }else if(ack){
         const receipt=s.split('.')[1]
         need(!r[receipt]&&(op==='message.ack'?original.payload.receipt===receipt&&original.payload.messageId===e.messageId:r.phase>=1))
         if(s==='message.read')need(op==='message.ack','Read requires an explicit visible acknowledgement')
         r[receipt]=true
         if(op==='message.ack')r.closed=true
       }else if(s==='message.processing'){
         need(r.phase===1);r.phase=2
       }else if(s==='message.delta'){
         need(capabilities.tokenStreaming===true&&r.phase===2&&str(p.text,2048)&&p.text.length>0&&p.offset===r.offset&&p.offset+p.text.length<=32000,'Unexpected text offset or streaming disabled')
         r.offset+=p.text.length;clean.text=p.text;clean.offset=p.offset
       }else if(s==='message.cancelled'){
         need(capabilities.cancelChat===true&&r.phase>=1&&r.phase<=2)
         clean.partial=r.offset>0;r.closed=true
       }else if(s==='message.completed'){
         need(r.phase>=1&&str(p.text,32000)&&scoped(p,'revisionId')&&str(p.provider,64)&&p.provider.length)
         if(original.payload.revisionId)need(original.payload.revisionId!==p.revisionId,'Expected a new revision')
         if(p.proposals!==undefined){need(Array.isArray(p.proposals)&&p.proposals.length<=8);clean.proposals=p.proposals.map(safeProposal)}
         clean.text=p.text;clean.provider=p.provider;clean.revisionId=p.revisionId;clean.sample=p.sample===true
         if(p.usage&&count(p.usage.input)&&count(p.usage.output))clean.usage={input:p.usage.input,output:p.usage.output}
         r.closed=true
       }else{cleanFailure(p,clean);r.closed=true}
     }else if(s.startsWith('task.')){
       need(capabilities.realMediaJobs===true&&scoped(p,'jobId')&&str(p.stage,72)&&p.stage.trim())
       need(['message.send','message.reply','message.edit','message.regenerate','task.retry','task.cancel'].includes(op))
       const j=jobs.get(p.jobId)
       if(s==='task.queued'||s==='task.started'){
         need(!r.closed&&(r.phase>0||op==='task.retry'))
         need(!j||(s==='task.started'&&j.status==='task.queued'&&j.requestId===e.requestId))
         jobs.set(p.jobId,{status:s,requestId:e.requestId,completed:0,stage:p.stage})
       }else{
         need(j&&!j.closed&&(j.requestId===e.requestId||op==='task.cancel'&&original.payload.jobId===p.jobId&&s==='task.cancelled'))
         if(s==='task.progress'){
          need(j.status==='task.started')
          if('total' in p||'completed' in p||'unit' in p){
            need(count(p.total)&&p.total>0&&count(p.completed)&&p.completed<=p.total&&str(p.unit,25)&&p.unit.trim()&&(j.stage!==p.stage||p.completed>=j.completed))
            clean.completed=p.completed;clean.total=p.total;clean.unit=p.unit
            j.completed=p.completed
          }
          j.stage=p.stage
         }else{
          if(s==='task.failed')cleanFailure(p,clean)
          if(s==='task.completed')need(j.status==='task.started')
          j.closed=true
         }
       }
       clean.jobId=p.jobId;clean.stage=p.stage
     }else if(s.startsWith('memory.')){
       need(!r.closed&&memoryTarget[op]===s.slice(7)&&id(p.revisionId)&&str(p.status,32))
       if(!['memory.cleared','memory.enabled','memory.disabled'].includes(s))need(scoped(p,'memoryId')&&(!original.payload.memoryId||original.payload.memoryId===p.memoryId))
       clean.revisionId=p.revisionId;clean.memoryId=p.memoryId;clean.status=p.status
       if(s==='memory.approved'||s==='memory.updated'){need(str(p.value,160));clean.value=p.value}
       r.closed=true
     }else if(s==='feedback.recorded'){
       need(!r.closed&&op==='feedback.submit'&&original.payload.messageId===e.messageId&&original.payload.revisionId===p.revisionId&&typeof p.approved==='boolean')
       clean.approved=p.approved;clean.revisionId=p.revisionId;r.closed=true
     }else if(s==='preview.ready'){
       need(capabilities.reviewOnlySampleProposals===true||capabilities.previewReview===true)
       need((op.startsWith('message.')||op==='task.retry')&&r.phase>0);clean.preview=safeProposal(p)
     }else if(s.startsWith('preview.')){
       need(!r.closed&&op===(s==='preview.applied'?'preview.approve':'preview.reject')&&original.payload.proposalId===p.proposalId&&str(p.status,64))
       clean.status=p.status;clean.proposalId=p.proposalId;r.closed=true
     }else{
       need(s==='notification.delivered'&&capabilities.notifications===true&&op==='notification.preferences'&&original.payload.enabled&&scoped(p,'notificationId'))
       clean.notificationId=p.notificationId
     }
     cursor=e.seq;seen.set(e.eventId,{seq:e.seq,requestId:e.requestId,type:s,messageId:e.messageId})
     if(seen.size>1024)seen.delete(seen.keys().next().value)
     return Object.freeze(clean)
   }
   return Object.freeze({accept,expect,cursor:()=>cursor})
 }
 function safeProposal(p){
   need(plain(p)&&scoped(p,'proposalId')&&['edit','design','report','overlay'].includes(p.kind)&&str(p.description,320)&&p.reviewRequired===true&&str(p.status,48)&&str(p.source,64))
   if(p.artifactRef!=null)need(id(p.artifactRef))
   return Object.freeze({kind:p.kind,proposalId:p.proposalId,label:p.description,reviewRequired:true,source:p.source,status:p.status,artifactRef:p.artifactRef||null})
 }
 function cleanFailure(p,c){
   need(scoped(p,'code')&&typeof p.retryable==='boolean')
   c.code=p.code;c.retryable=p.retryable
   // Use Studio-authored error strings. Raw diagnostic messages never reach the screen.
 }

 function client(port,session){
   need(port&&typeof port.events==='function'&&typeof port.request==='function'&&typeof port.authorized==='function','Trusted host required')
   need(plain(session)&&session.version===version&&roles.includes(session.mode)&&id(session.owner)&&id(session.conversationId)&&stamp(session.expiresAt)&&Array.isArray(session.scopes)&&plain(session.capabilities))
   const {owner,mode,conversationId,expiresAt}=session,scope=new Set(session.scopes),capabilities=Object.freeze({...session.capabilities})
   const issued=new WeakSet()
   const log=journal({mode,conversationId,capabilities,after:session.after||0})
   const supported=op=>scope.has(op)&&gates.has(op)&&capabilities[gates.get(op)]===true
   function allow(op){
    need(supported(op),'Capability unavailable')
    need(Date.parse(expiresAt)>Date.now()&&port.authorized(owner,mode,conversationId,op)===true,'Session expired or unauthorized')
   }
   function request(op,ids,payload={},options={}){
     allow(op)
     need(ids?.creatorId===owner&&ids?.role===mode&&ids?.conversationId===conversationId,'Wrong creator or role')
     checkPayload(op,payload)
     if(payload.attachmentIds?.length)need(capabilities.uploads===true)
     const r={v:version,conversationId,mode,operation:op,requestId:uid(),payload:Object.freeze(JSON.parse(JSON.stringify(payload)))}
     if(!readOnly.includes(op))r.idempotencyKey=uid()
     if(op==='message.reply'){need(id(options.replyTo));r.replyTo=options.replyTo}
     if(requiredVersion.has(op)){need(id(options.expectedRevision));r.expectedRevision=options.expectedRevision}
     if(r.payload.attachmentIds)Object.freeze(r.payload.attachmentIds)
     Object.freeze(r);log.expect(r);issued.add(r);return r
   }
   async function submit(r){
     need(issued.has(r),'Unbound request');allow(r.operation);log.expect(r)
     const ack=await port.request(r);allow(r.operation)
     need(plain(ack)&&ack.v===version&&ack.requestId===r.requestId&&ack.conversationId===conversationId&&ack.operation===r.operation&&ack.ok===true)
     return Object.freeze({requested:true,requestId:r.requestId})
   }
   async function observe(r,fn,signal){
    need(issued.has(r),'Unbound request');allow(r.operation);log.expect(r)
    let last
    for await(const raw of port.events(r,{signal,after:log.cursor()})){
      allow(r.operation);need(!signal?.aborted,'Observation stopped')
      const e=log.accept(raw)
      if(!e)continue
      fn(e)
      if(r.requestId===e.requestId&&['message.completed','message.failed','message.cancelled','task.cancelled','task.failed','task.completed','capability.unavailable','memory.proposed','memory.approved','memory.updated','memory.rejected','memory.deleted','memory.cleared','memory.disabled','memory.enabled','feedback.recorded','preview.applied','preview.rejected','notification.delivered','message.read','message.received'].includes(e.type)&&(e.type!=='message.read'&&e.type!=='message.received'||r.operation==='message.ack'))last=e
    }
    need(last,'Interrupted before completion')
    return last
   }
   return Object.freeze({supported,request,submit,observe,capabilities,cursor:log.cursor})
 }

 async function validate(file){
   need(file instanceof File&&file.size>0&&file.size<=100*1024*1024,'Select a file up to 100 MB.')
   const ext=file.name.split('.').pop().toLowerCase()
   const accepted={jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp',mp4:'video/mp4',webm:'video/webm',pdf:'application/pdf',txt:'text/plain',md:'text/markdown'}
   need(Object.hasOwn(accepted,ext)&&(!file.type||file.type===accepted[ext]||ext==='md'&&file.type==='text/plain'),'Unsupported file type or extension.')
   const type=accepted[ext]
   if(type.startsWith('image/')){
    const img=await gxPictures.decode(file)
    need(!img.gif,'Choose a still image.')
    return {type,asset:img.poster,meta:img.w+' × '+img.h,kind:'image'}
   }
   const buf=new Uint8Array(await file.slice(0,128).arrayBuffer()),has=(a,s)=>[...s].every((ch,i)=>buf[a+i]===ch.charCodeAt(0))
   if(type.startsWith('video/')){
    need(ext==='mp4'?has(4,'ftyp'):[0x1a,0x45,0xdf,0xa3].every((v,i)=>buf[i]===v),'Video signature does not match.')
    const v=document.createElement('video'),url=URL.createObjectURL(file)
    v.muted=true;v.playsInline=true;v.preload='metadata'
    try{
     await new Promise((yes,no)=>{
      const timer=setTimeout(()=>no(Error('Video metadata timed out.')),7000)
      v.onloadedmetadata=()=>{clearTimeout(timer);yes()};v.onerror=()=>{clearTimeout(timer);no(Error('Video cannot be decoded here.'))};v.src=url
     })
     need(v.videoWidth>0&&v.videoHeight>0&&v.videoWidth*v.videoHeight<=16777216&&v.duration>0&&v.duration<=3600,'Video dimensions or duration unsupported.')
     return {kind:'video',type,asset:file,meta:Math.round(v.duration)+'s · '+v.videoWidth+' × '+v.videoHeight}
    }finally{v.removeAttribute('src');v.load();URL.revokeObjectURL(url)}
   }
   if(ext==='pdf'){
    need(file.size<=8*1024*1024&&has(0,'%PDF-')&&(await file.slice(-2048).text()).includes('%%EOF'),'Choose a PDF up to 8 MB.')
    return {kind:'document',type,asset:file,meta:'PDF · not opened or analysed'}
   }
   need(file.size<=256*1024,'Text files must be under 256 KB.')
   const copy=new TextDecoder('utf-8',{fatal:true}).decode(await file.arrayBuffer())
   need(str(copy,262144)&&!/<\s*(script|svg|iframe|html)|(?:password|private key|api[ _-]?key|secret|token)\s*[:=]/i.test(copy),'Use plain, non-sensitive text.')
   return {kind:'document',type,asset:file,meta:copy.length+' characters · not analysed'}
 }
 return Object.freeze({version,roles,grants,states,client,journal,validate,uid,at})
})()
