// Proposed gix.chat.v1. Synthetic fixtures only. No model, network or credentials.
'use strict'
const assert=require('node:assert/strict'),fs=require('node:fs')
const api=Function(fs.readFileSync(require.resolve('./studio-bridge.js'),'utf8')+'\nreturn gixBridge140')()
const v='gix.chat.v1',conversationId='conversation-1',mode='assistant',creatorId='fixture-local',ids={creatorId,role:mode,conversationId}
const proposal={version:v,capabilities:{chat:true,tokenStreaming:false,sessionHistory:true,persistentConversations:false,persistentDemoMemory:'windows-opt-in; live verification pending',realMediaJobs:false,uploads:false,voice:false,liveAnalytics:false,notifications:false,briefing:false,reviewOnlySampleProposals:true}}
const caps={...proposal.capabilities,tokenStreaming:true,realMediaJobs:true,notifications:true,briefing:true,uploads:true,voice:true,memory:true,feedback:true,previewReview:true}
const simulated={...proposal,owner:creatorId,mode,conversationId,scopes:api.grants,expiresAt:new Date(Date.now()+60000).toISOString()}
const init=(c=caps)=>({...simulated,capabilities:c})
const frame=(r,n,type,payload={},more={})=>({v,conversationId,seq:n,eventId:'event-'+n,at:api.at(),requestId:r.requestId,messageId:'msg-1',type,payload,...more})
const answer={text:'Fixture',revisionId:'rev-01',provider:'synthetic',sample:true}
const sample={kind:'overlay',proposalId:'preset-1',description:'Fixture overlay',source:'sample',reviewRequired:true,status:'sample'}
const echo={authorized:()=>true,async request(r){return {...r,ok:true}},async *events(r,{after}){
 if(!after)yield frame(r,1,'message.accepted',{mode,durable:false})
 yield frame(r,2,'message.completed',answer)
}}
const client=(port={},session=init())=>api.client({...echo,...port},session)
let steps=0
function ok(x,d){assert.ok(x,d);steps++}
async function bad(fn){await assert.rejects(async()=>fn());steps++}
const stream=(c,op='message.send',p={text:'hello'},o={})=>c.request(op,ids,p,o)
const revise={expectedRevision:'rev-01'}
const journal=(r,c=caps,after=0)=>{const j=api.journal({mode,conversationId,capabilities:c,after});j.expect(r);return j}
;(async()=>{
 const base=client({},simulated),r=stream(base),seen=[]
 ok(r.v===v&&r.requestId&&r.idempotencyKey&&r.mode===mode&&!('creatorId' in r)&&!('scopes' in r))
 for(const [op,b] of Object.entries({'message.send':true,'conversation.get':true,'task.cancel':false,'voice.speak':false,'attachment.init':false,'memory.propose':false,'preview.approve':false,'briefing.preferences':false,'notification.preferences':false}))ok(base.supported(op)===b)
 await bad(()=>base.request('message.send',ids,{text:'test',attachmentIds:['refA']}))
 await base.observe(r,e=>seen.push(e))
 ok(seen.length===2&&seen[0].type==='message.accepted'&&!seen[0].durable&&seen[1].type==='message.completed'&&seen[1].sample)
 const simple=journal(r,proposal.capabilities)
 await bad(()=>simple.accept(frame(r,1,'message.accepted',{mode,durable:true})))
 simple.accept(frame(r,1,'message.accepted',{mode,durable:false}));simple.accept(frame(r,2,'message.processing'))
 await bad(()=>simple.accept(frame(r,3,'message.delta',{offset:0,text:'x'})))
 await bad(()=>simple.accept(frame(r,3,'task.started',{stage:'Render',jobId:'job-91'})))
 const limited=journal(r)
 ok(limited.accept(frame(r,1,'capability.unavailable',{operation:r.operation,reason:'Not connected',alternative:'Use local tools'})).alternative==='Use local tools')
 for(const [k,value] of Object.entries({v:'gix.chat.v2',conversationId:'other',eventId:'bad credential',messageId:'',requestId:'somebody',at:'yesterday',seq:0,type:'message.thinking',payload:{mode:'editor',durable:false}})){
  await bad(()=>journal(r).accept(frame(r,1,'message.accepted',{mode,durable:false},{[k]:value})))
 }
 const ack=journal(r),accept=frame(r,1,'message.accepted',{mode,durable:false})
 ack.accept(accept);ok(ack.accept(accept)===null)
 await bad(()=>ack.accept({...accept,seq:2}))
 await bad(()=>ack.accept(frame(r,3,'message.received')))
 ok(ack.cursor()===1)
 ack.accept(frame(r,2,'message.received'))
 await bad(()=>ack.accept(frame(r,3,'message.read')))
 await bad(()=>ack.accept(frame(r,3,'message.processing',{}, {messageId:'other-id'})))
 ack.accept(frame(r,3,'message.processing'))
 await bad(()=>ack.accept(frame(r,4,'message.delta',{offset:1,text:'out of order'})))
 const partial=ack.accept(frame(r,4,'message.delta',{text:'Hi 🎧',offset:0,trace:'discard',arguments:['untrusted']}))
 ok(partial.text==='Hi 🎧'&&!('trace' in partial)&&!('arguments' in partial))
 ack.accept(frame(r,5,'message.delta',{text:'!',offset:5}))
 await bad(()=>ack.accept(frame(r,6,'preview.ready',{...sample,artifactRef:'bad://thing'})))
 await bad(()=>ack.accept(frame(r,6,'preview.ready',{...sample,reviewRequired:false})))
 const safe=ack.accept(frame(r,6,'preview.ready',{...sample,run:'ignored'})).preview
 ok(!safe.run&&safe.reviewRequired&&safe.label===sample.description)
 ack.accept(frame(r,7,'message.completed',{...answer,proposals:[sample]}))
 await bad(()=>ack.accept(frame(r,8,'message.completed',answer)))
 const c=client()
 const read=stream(c,'message.ack',{receipt:'read',messageId:'msg-1'})
 ack.expect(read);ok(ack.accept(frame(read,8,'message.read')).type==='message.read')
 // Explicit read is separate from normal answer generation, even with split reply IDs.
 const confirm=stream(c,'message.ack',{receipt:'read',messageId:'out'})
 const receipts=journal(confirm)
 await bad(()=>receipts.accept(frame(confirm,1,'message.accepted',{mode,durable:false})))
 await bad(()=>receipts.accept(frame(confirm,1,'message.received',{}, {messageId:'out'})))
 await bad(()=>receipts.accept(frame(confirm,1,'message.read',{}, {messageId:'in'})))
 await bad(()=>receipts.accept(frame(confirm,1,'message.completed',answer,{messageId:'out'})))
 ok(receipts.cursor()===0)
 ok(receipts.accept(frame(confirm,1,'message.read',{}, {messageId:'out'})).messageId==='out')
 await bad(()=>receipts.accept(frame(confirm,2,'message.read',{}, {messageId:'out'})))
 await bad(()=>receipts.accept(frame(confirm,2,'capability.unavailable',{operation:'message.ack',reason:'Unsupported'})))
 const noReceipt=client({},{...init(),scopes:['message.send']})
 ok(!noReceipt.supported('message.ack'))
 await bad(()=>stream(noReceipt,'message.ack',{receipt:'read',messageId:'out'}))
 await bad(()=>stream(c,'message.ack',{receipt:'seen',messageId:'out'}))
 const req=stream(c)
 await bad(()=>ack.expect({...req,idempotencyKey:r.idempotencyKey}))
 await bad(()=>ack.expect({...r,payload:{text:'mutated'}}))
 await bad(()=>c.submit({...req,operation:'task.cancel'}))
 for(const badSession of [{...ids,creatorId:'other'},{...ids,role:'designer'},{...ids,conversationId:'new-chat'}])await bad(()=>c.request('message.send',badSession,{text:'hello'}))
 for(const peer of [client({authorized:()=>false}),client({},{...simulated,scopes:[]}),client({},{...simulated,expiresAt:'2020-01-01T00:00:00Z'})])await bad(()=>stream(peer))
 const edit=stream(c,'message.edit',{messageId:'msg-1',revisionId:'rev-01',text:'Updated'},revise)
 const ed=journal(edit,caps,8)
 ed.accept(frame(edit,9,'message.accepted',{mode,durable:false}))
 await bad(()=>ed.accept(frame(edit,10,'message.completed',answer)))
 ok(ed.accept(frame(edit,10,'message.completed',{...answer,revisionId:'rev-02'})).text==='Fixture')
 const reply=stream(c,'message.reply',{text:'Reply'},{replyTo:'msg-1'})
 ok(reply.replyTo==='msg-1'&&reply.requestId!==r.requestId)
 await bad(()=>stream(c,'message.reply'))
 await bad(()=>stream(c,'message.regenerate',{messageId:'msg-1',revisionId:'rev-01'}))
 const generation=stream(c,'message.regenerate',{messageId:'msg-1',revisionId:'rev-01'},revise)
 ok(generation.expectedRevision==='rev-01')
 const job=journal(req),j={jobId:'job-02',stage:'Rendering fixture'}
 job.accept(frame(req,1,'message.accepted',{mode,durable:false}))
 job.accept(frame(req,2,'task.queued',j))
 await bad(()=>job.accept(frame(req,3,'task.progress',j)))
 job.accept(frame(req,3,'task.started',j))
 ok(!('total'in job.accept(frame(req,4,'task.progress',j))))
 job.accept(frame(req,5,'task.progress',{...j,completed:2,total:10,unit:'frames'}))
 await bad(()=>job.accept(frame(req,6,'task.progress',{...j,completed:1,total:10,unit:'frames'})))
 await bad(()=>job.accept(frame(req,6,'task.progress',{...j,completed:11,total:10,unit:'frames'})))
 const cancel=stream(c,'task.cancel',{jobId:j.jobId})
 job.expect(cancel);ok((await c.submit(cancel)).requested)
 ok(job.accept(frame(cancel,6,'task.cancelled',j)).jobId===j.jobId)
 await bad(()=>job.accept(frame(req,7,'task.completed',j)))
 const retry=stream(c,'task.retry',{previousRequestId:req.requestId,jobId:j.jobId})
 ok(retry.requestId!==req.requestId&&retry.idempotencyKey!==req.idempotencyKey)
 const fail=journal(r).accept(frame(r,1,'message.failed',{retryable:true,code:'busy',diagnostics:'ignored'}))
 ok(fail.retryable&&!fail.diagnostics)
 const list=journal(stream(c,'memory.list',{}))
 const m={memoryId:'memo-1',status:'pending',revisionId:'r1'}
 const prop=stream(c,'memory.propose',{text:'Caption style',shared:true});list.expect(prop)
 ok(!('value' in list.accept(frame(prop,1,'memory.proposed',{...m,value:'must not enter context'}))))
 for(const [i,op] of ['approve','update','delete','disable','clear','enable'].entries()){
  const payload=i===1?{memoryId:m.memoryId,text:'Update'}:i<3?{memoryId:m.memoryId}:op==='clear'?{confirm:true}:{}
  const request=stream(c,'memory.'+op,payload,revise)
  list.expect(request)
  const e=list.accept(frame(request,i+2,'memory.'+['approved','updated','deleted','disabled','cleared','enabled'][i],{...m,status:op,value:'Preference',revisionId:'r'+(i+2)}))
  ok(('value' in e)===(i<2))
 }
 for(const [k,x] of Object.entries({'memory.clear':{confirm:false},'memory.update':{text:'update'},'memory.propose':{reason:'test'},'attachment.init':{kind:'image',mime:'image/svg+xml',bytes:1},'message.send':{text:'query',creatorId:'test'},'feedback.submit':{thumb:3},'preview.approve':{proposalId:'external://resource'},'notification.preferences':{enabled:'yes'}}))await bad(()=>stream(c,k,x,revise))
 const cases=[
 ['attachment.init',{kind:'image',mime:'image/png',bytes:10*1024*1024}],
 ['attachment.init',{kind:'video',mime:'video/mp4',bytes:100*1024*1024}],
 ['attachment.init',{kind:'document',mime:'application/pdf',bytes:8*1024*1024}],
 ['attachment.init',{kind:'document',mime:'text/plain',bytes:262144}]]
 for(const [op,p] of cases){ok(stream(c,op,p).operation===op);await bad(()=>stream(c,op,{...p,bytes:p.bytes+1}))}
 const fb=stream(c,'feedback.submit',{thumb:-1,correction:'One line',messageId:'msg-1',revisionId:'r1'})
 ok(!journal(fb).accept(frame(fb,1,'feedback.recorded',{approved:false,revisionId:'r1'})).approved)
 for(const op of ['preview.approve','preview.reject']){
  const request=stream(c,op,{proposalId:'approved-for-review'},revise)
  const j=journal(request),t=op==='preview.approve'?'preview.applied':'preview.rejected'
  await bad(()=>j.accept(frame(request,1,t,{proposalId:'mismatch',status:'unknown'})))
  ok(j.accept(frame(request,1,t,{proposalId:'approved-for-review',status:'fixture'})).type===t)
 }
 const off=stream(c,'notification.preferences',{enabled:false},revise)
 await bad(()=>journal(off).accept(frame(off,1,'notification.delivered',{notificationId:'sample'})))
 const reconnect=client({async *events(r,{after}){
   if(!after){yield frame(r,1,'message.accepted',{mode,durable:false});return}
   ok(after===1);yield frame(r,1,'message.accepted',{mode,durable:false});yield frame(r,2,'message.completed',answer)
 }})
 const re=stream(reconnect)
 await bad(()=>reconnect.observe(re,()=>{}))
 let got=0;await reconnect.observe(re,()=>{got++});ok(got===1&&reconnect.cursor()===2)
 const plainCap={...caps,cancelChat:true}
 const dual=client({async *events(r){
   yield frame(r,1,'message.accepted',{mode,durable:false,assistantMessageId:'out'},{messageId:'in'})
   yield frame(r,2,'message.processing',{replyToMessageId:'in'},{messageId:'out'})
   yield frame(r,3,'message.delta',{text:'OK 👍 ',offset:0},{messageId:'out'})
   yield frame(r,4,'message.delta',{text:'two',offset:6},{messageId:'out'})
   yield frame(r,5,'message.cancelled',{partial:true},{messageId:'out'})
 }},init(plainCap))
 const firstRequest=stream(dual),observed=[]
 const terminal=await dual.observe(firstRequest,f=>observed.push(f))
 ok(terminal.type==='message.cancelled'&&terminal.partial&&observed.length===5)
 ok(observed[0].assistantMessageId==='out'&&observed[1].messageId==='out')
 ok((await dual.submit(stream(dual,'message.cancel',{requestId:firstRequest.requestId}))).requested)
 await bad(()=>stream(base,'message.cancel',{requestId:'target'}))
 const pl=journal(firstRequest,plainCap)
 pl.accept(frame(firstRequest,1,'message.accepted',{mode,durable:false,assistantMessageId:'out'},{messageId:'in'}))
 await bad(()=>pl.accept(frame(firstRequest,2,'message.processing',{replyToMessageId:'other'},{messageId:'out'})))
 await bad(()=>pl.accept(frame(firstRequest,2,'message.processing',{replyToMessageId:'in'},{messageId:'in'})))
 ok(pl.accept(frame(firstRequest,2,'message.processing',{replyToMessageId:'in'},{messageId:'out'})).type==='message.processing')
 const clicked=client({async *events(q){yield frame(q,1,'memory.rejected',{memoryId:'proposed-1',revisionId:'rev-02',status:'rejected'})}})
 const rejection=stream(clicked,'memory.reject',{memoryId:'proposed-1'},revise)
 ok((await clicked.observe(rejection,()=>{})).type==='memory.rejected')
 const ab=new AbortController();ab.abort()
 await bad(()=>c.observe(req,()=>{},ab.signal))
 console.log(steps+' assertions passed · proposed gix.chat.v1 fixtures only')
})().catch(e=>{console.error(e);process.exitCode=1})
