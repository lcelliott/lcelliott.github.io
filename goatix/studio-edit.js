/* Local browser timeline. Local draft operations have their own bounded,
   in-memory journal. No HTTP, ambient storage, provider or application hooks.
   Wire-shaped requests are reviewed at the adapter boundary. UI state is
   neither a permission grant nor an authority for registered asset metadata. */
const EditReview149=(()=>{
 'use strict'
 const V1='gix.edit.project.v1',IMAGE='gix.edit.project.v1.1',isObj=n=>n!==null&&typeof n==='object'&&!Array.isArray(n)&&Object.getPrototypeOf(n)===Object.prototype
 const clone=x=>structuredClone(x)
 function lock(x){if(x&&typeof x==='object'&&!Object.isFrozen(x)){for(const v of Object.values(x))lock(v);Object.freeze(x)}return x}
 function gate(ok,what,code='BAD_PROJECT'){if(!ok)throw Object.assign(new Error(what),{code})}
 const token=s=>typeof s==='string'&&/^[a-z][a-z0-9_-]{2,80}$/.test(s)
 const sha=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s)
 function keys(o,required,optional=[]){
  gate(isObj(o)&&required.every(k=>Object.hasOwn(o,k))&&Object.keys(o).every(k=>required.includes(k)||optional.includes(k)),'Use only the fields defined for this operation.','REQUEST_SHAPE')
 }
 function uid(p){return p+'_'+crypto.randomUUID().replaceAll('-','')}
 const natural=n=>Number.isSafeInteger(n)&&n>=0
 const lanes=['video','captions','overlays','sfx']
 const currentAt=(track,ms)=>track.elements.find(k=>k.startMs<=ms&&ms<k.endMs)
 const timeFor=(e,ms)=>ms-e.startMs+(e.type==='video-clip'?e.sourceInMs:e.assetInMs)
 const flatten=p=>p.tracks.flatMap(t=>t.elements)
 const duration=p=>Math.max(0,...flatten(p).map(e=>e.endMs))
 const locate=(p,id)=>flatten(p).find(e=>e.id===id)
 const same=(x,y)=>JSON.stringify(x)===JSON.stringify(y)
 const catalog=(p,n)=>p.tracks[lanes.indexOf(n)].elements
 const style=(h=1080,title=false)=>({fontFamily:'Arial',fontSizePx:Math.max(12,Math.min(136,Math.round(h*(title?.078:.057)))),color:'#FFFFFFFF',outlineColor:'#0B1020FF',outlinePx:Math.min(8,Math.max(1,Math.round(h*.003))),x:5000,y:title?1600:7920,align:'center'})
 const manual=()=>({status:'creator-authored',captionRevision:null,sourceMediaRef:null,sourceInMs:null,sourceOutMs:null})
 // The browser only reopens its own bounded draft format. Nothing embedded
 // in a file or a viewer comment can register a source or enable a service.
 const bounded=(l,h)=>v=>Number.isSafeInteger(v)&&v>=l&&v<=h
 const either=(...items)=>v=>items.includes(v)
 const sentence=n=>v=>typeof v==='string'&&v.length>0&&v.length<=n*2&&Array.from(v).length<=n&&!/[\x00-\x1f]/u.test(v)
 const shape=fields=>v=>isObj(v)&&Object.keys(fields).length===Object.keys(v).length&&Object.keys(fields).every(k=>Object.hasOwn(v,k)&&fields[k](v[k]))
 const entries=(n,m,valid)=>v=>Array.isArray(v)&&v.length>=n&&v.length<=m&&Array.from(v).every(valid)
 const nullable=valid=>v=>v===null||valid(v)
 const bit=v=>typeof v==='boolean',side=bounded(1,3840),coord=bounded(0,10000),place=bounded(0,180000),lengthOf=bounded(1,180000)
 const colour=v=>typeof v==='string'&&/^#[a-fA-F0-9]{8}$/.test(v)
 const mix=v=>Number.isFinite(v)&&v>=-60&&v<=0&&Math.abs(v*10-Math.round(v*10))<.00001
 const textArt=shape({fontFamily:either('Arial','Inter','sans-serif'),fontSizePx:bounded(12,240),color:colour,outlineColor:colour,outlinePx:bounded(0,20),x:coord,y:coord,align:either('left','center','right')})
 const stampInfo=shape({status:either('creator-authored'),captionRevision:nullable(sha),sourceMediaRef:nullable(token),sourceInMs:nullable(place),sourceOutMs:nullable(place)})
 const fileInfo=shape({mediaRef:token,sha256:sha,durationMs:lengthOf,width:side,height:side,hasAudio:bit})
 const interval={id:token,startMs:place,endMs:place},rights={assetRef:token,sha256:sha,license:sentence(120),provenance:sentence(500),commercialCleared:bit}
 const contribution=either('creator-authored')
 const entryCheck=[
  shape({...interval,type:either('video-clip'),mediaRef:token,sourceInMs:place,sourceOutMs:place,fit:either('cover','contain'),gainDb:mix}),
  shape({...interval,type:either('caption'),text:sentence(500),style:textArt,evidence:stampInfo}),
  shape({...interval,type:either('text-overlay'),text:sentence(500),style:textArt,origin:contribution,linkedEffectId:nullable(token)}),
  shape({...interval,type:either('sound-effect'),assetRef:token,assetInMs:bounded(0,30000),assetOutMs:bounded(1,30000),gainDb:mix,origin:contribution,
    provenance:shape({...rights,durationMs:bounded(1,30000)})})
 ]
 const logoCheck=shape({...interval,type:either('image-overlay'),assetRef:token,origin:either('creator-authored'),x:coord,y:coord,scale:bounded(500,10000),opacity:coord,
   provenance:shape({...rights,mime:either('image/png','image/jpeg'),width:bounded(1,2048),height:bounded(1,2048)})})
 const versions=Object.freeze(Object.fromEntries([V1,IMAGE].map(v=>[v,shape({
   v:either(v),projectId:token,revisionId:token,parentRevisionId:nullable(token),revisionNumber:bounded(1,100),
   timebase:either(1000),durationMs:lengthOf,canvas:shape({width:side,height:side}),media:entries(1,8,fileInfo),
   tracks:rows=>Array.isArray(rows)&&rows.length===4&&lanes.every((name,i)=>shape({id:either(name),type:either(name),
    elements:entries(i?0:1,128,e=>entryCheck[i](e)||(v===IMAGE&&i===2&&logoCheck(e)))})(rows[i])),
   uncertainty:shape({withheldCaptionCount:nullable(bounded(0,10000)),notes:entries(0,20,sentence(250))}),
   reviewState:either('review-required'),releaseAllowed:either(false)
 })])))


 function maps(p,e){
  const t=e.evidence,v=currentAt(p.tracks[0],e.startMs)
  return Boolean(v&&v.endMs>=e.endMs&&v.mediaRef===t.sourceMediaRef&&timeFor(v,e.startMs)===t.sourceInMs&&timeFor(v,e.endMs)===t.sourceOutMs)
 }
 function validate(p,schemas){
  const known=isObj(p)&&(p.v===V1||p.v===IMAGE)&&schemas[p.v]
  gate(known&&known(p),'The draft does not match its local project format. Check the field limits.')
  gate(p.timebase===1000&&p.reviewState==='review-required'&&p.releaseAllowed===false&&p.durationMs===duration(p),'The timeline length or review status is inconsistent.')
  gate(p.revisionNumber===1?p.parentRevisionId===null:p.parentRevisionId!==null&&p.parentRevisionId!==p.revisionId,'Invalid revision chain.')
  gate(new Set(p.media.map(m=>m.mediaRef)).size===p.media.length,'Duplicate media reference.')
  gate(flatten(p).length<=128,'A timeline can have up to 128 items. Remove an item before continuing.','TOO_MANY_ITEMS')
  const seen=new Set(),assets=new Map()
  for(const [i,lane] of p.tracks.entries()){
   gate(lane.id===lanes[i]&&lane.type===lanes[i],'Four ordered lanes are required.')
   let end=0
   for(const e of lane.elements){
    gate(!seen.has(e.id),'Repeated clip identifier.');seen.add(e.id)
    gate(end<=e.startMs,'Clips overlap in '+lane.id+'. Move one to an open range.','OVERLAP')
    end=e.endMs
    gate(end>e.startMs&&end<=180000,'Use a positive duration inside three minutes.')
    if(e.text!==undefined)gate(e.text.trim()&&!/[{}\\\u2028\u2029\u202a-\u202e\u2066-\u2069]/u.test(e.text),'Use plain caption text without control sequences, braces or backslashes.')
    if(e.type==='video-clip'){
     const m=p.media.find(k=>k.mediaRef===e.mediaRef)
     gate(m&&e.sourceOutMs<=m.durationMs&&e.endMs-e.startMs===e.sourceOutMs-e.sourceInMs,'Trim the video inside the original source.','SOURCE_RANGE')
    }else if(e.type==='caption'){
     const info=e.evidence
     if(info.status==='creator-authored'){
      gate(Object.keys(info).every(k=>k==='status'||info[k]===null),'Manual captions cannot include verification claims.')
     }else{
      gate(sha(info.captionRevision)&&token(info.sourceMediaRef)&&natural(info.sourceInMs)&&info.sourceOutMs>info.sourceInMs&&p.media.some(k=>k.mediaRef===info.sourceMediaRef&&info.sourceOutMs<=k.durationMs),'Caption source evidence is incomplete.')
      gate(info.status!=='verified-proposal'||maps(p,e),'A verified caption no longer matches the footage.','EVIDENCE')
     }
    }else if(e.type==='sound-effect'||e.type==='image-overlay'){
     const v=e.provenance
     gate(v.assetRef===e.assetRef&&(!assets.has(v.assetRef)||same(assets.get(v.assetRef),v)),'The same reference cannot specify two different assets.')
     assets.set(v.assetRef,v)
     if(e.type==='sound-effect')gate(e.assetOutMs<=v.durationMs&&e.assetOutMs-e.assetInMs===e.endMs-e.startMs,'Trim the cue within the registered audio.','CUE_RANGE')
     else gate(p.v===IMAGE&&e.origin==='creator-authored','Enable registered still images before adding a logo.')
    }
   }
  }
  return p
 }
 function build(m,schemas){
  const k=uid('el')
  const p={v:V1,projectId:uid('prj'),revisionId:uid('rev'),parentRevisionId:null,revisionNumber:1,timebase:1000,durationMs:m.durationMs,canvas:{width:m.width,height:m.height},media:[clone(m)],
   tracks:lanes.map(id=>({id,type:id,elements:id==='video'?[{id:k,type:'video-clip',mediaRef:m.mediaRef,startMs:0,endMs:m.durationMs,sourceInMs:0,sourceOutMs:m.durationMs,fit:'contain',gainDb:0}]:[]})),
   uncertainty:{withheldCaptionCount:null,notes:[]},reviewState:'review-required',releaseAllowed:false}
  return lock(validate(p,schemas))
 }
 // v1.1 scale limits both canvas axes. Position is the center of the displayed art.
 function fitImage(canvas,item){
  const {width,height}=item.provenance
  const k=Math.min(canvas.width/width,canvas.height/height)*item.scale/10000
  return {width:width*k,height:height*k}
 }
 function requirements(p){
  const blockers=[],advice=[]
  const missing=p.tracks[1].elements.filter(x=>x.evidence.status==='needs-review')
  if(missing.length)blockers.push('Re-time, rewrite or remove '+missing.length+' flagged caption'+(missing.length>1?'s':'')+'. Verified source timing changed.')
  const bad=flatten(p).filter(x=>x.provenance&&!x.provenance.commercialCleared)
  if(bad.length)blockers.push('Replace or remove '+bad.length+' uncleared image or sound asset'+(bad.length>1?'s':'')+'. A warning acknowledgement cannot grant rights.')
  if(p.canvas.width%2||p.canvas.height%2)blockers.push('Use even canvas dimensions for the 30 fps renderer.')
  if(flatten(p).some(e=>e.endMs-e.startMs<34))blockers.push('Lengthen cuts under one 30 fps frame to at least 34 ms.')
  if(p.tracks[3].elements.some(s=>s.origin==='creator-authored'))advice.push('Check the level of your own sound cues.')
  if(p.tracks[3].elements.some(s=>p.tracks[1].elements.some(c=>c.startMs<s.endMs&&s.startMs<c.endMs)))advice.push('Check that effects leave speech audible.')
  return {blockers,advice}
 }
 function plan(p,ms){
  const [video,caption,overlay,sound]=p.tracks.map(l=>currentAt(l,ms))
  return {video,caption:caption?.evidence.status==='needs-review'?undefined:caption,overlay,sound,mediaMs:video?timeFor(video,ms):null,assetMs:sound?timeFor(sound,ms):null,flagged:caption?.evidence.status==='needs-review'}
 }

 const spec={
  'video.add':['mediaRef sourceInMs sourceOutMs startMs','fit gainDb'],
  'video.trim':['elementId sourceInMs sourceOutMs startMs'],
  'video.split':['elementId atMs'],
  'video.update':['elementId','fit gainDb'],
  'element.move':['elementId startMs'],'element.remove':['elementId'],
  'caption.add':['text startMs endMs','style'],'caption.update':['elementId','text startMs endMs style'],
  'overlay.add':['text startMs endMs','style'],'overlay.update':['elementId','text startMs endMs style'],
  'image.add':['assetRef startMs endMs x y scale opacity'],'image.update':['elementId','x y scale opacity startMs endMs'],
  'sfx.add':['assetRef startMs assetInMs assetOutMs gainDb'],'sfx.update':['elementId','startMs assetInMs assetOutMs gainDb'],
  'project.undo':[''],'project.redo':[''],'project.upgrade-image-overlays':['']
 }
 function apply(p,a,registered){
  const {op}=a
  gate(Object.hasOwn(spec,op),'This operation is not available in the local review.','UNSUPPORTED')
  const [must,may]=spec[op].map(s=>s.split(' ').filter(Boolean))
  keys(a,['op',...must],may)
  const [kind,change]=op.split('.')
  gate(kind!=='image'||p.v===IMAGE,'Enable registered images first.','NEEDS_IMAGE_SCHEMA')
  const e=a.elementId?locate(p,a.elementId):null
  if(must.includes('elementId'))gate(e,'Select an existing element.')
  if(e)gate(kind==='element'||({caption:'caption',overlay:'text-overlay',image:'image-overlay',video:'video-clip',sfx:'sound-effect'})[kind]===e.type,'Use the operation for this track.')
  const span=item=>item.endMs-item.startMs
  if(op==='element.move'){
   const len=span(e)
   if(e.type==='caption'&&e.startMs!==a.startMs)e.evidence=manual()
   if(e.type==='text-overlay'||e.type==='sound-effect')e.origin='creator-authored'
   e.startMs=a.startMs;e.endMs=a.startMs+len
  }else if(op==='element.remove'){
   const track=p.tracks.find(t=>t.elements.includes(e))
   gate(e.type!=='video-clip'||track.elements.length>1,'Keep at least one clip on the Video track.','LAST_VIDEO')
   track.elements.splice(track.elements.indexOf(e),1)
   for(const x of p.tracks[2].elements)if(x.linkedEffectId===e.id)x.linkedEffectId=null
  }else if(op==='video.trim'){
   Object.assign(e,{startMs:a.startMs,sourceInMs:a.sourceInMs,sourceOutMs:a.sourceOutMs,endMs:a.startMs+a.sourceOutMs-a.sourceInMs})
  }else if(op==='video.split'){
   gate(Number.isSafeInteger(a.atMs)&&a.atMs>e.startMs&&a.atMs<e.endMs,'Place the playhead inside the selected clip to split it.','SPLIT_POSITION')
   const cut=timeFor(e,a.atMs)
   const next={...e,id:uid('el'),startMs:a.atMs,sourceInMs:cut}
   e.endMs=a.atMs;e.sourceOutMs=cut;p.tracks[0].elements.push(next)
  }else if(change==='add'){
   const base={id:uid('el'),startMs:a.startMs,endMs:a.endMs}
   if(kind==='caption'||kind==='overlay'){
    const cap=kind==='caption'
    p.tracks[cap?1:2].elements.push({...base,type:cap?'caption':'text-overlay',text:a.text,style:a.style===undefined?style(p.canvas.width,!cap):clone(a.style),...cap?{evidence:manual()}:{origin:'creator-authored',linkedEffectId:null}})
   }else if(kind==='video'){
    gate(p.media.some(m=>m.mediaRef===a.mediaRef),'Use a registered clip from this project.','MEDIA_MISSING')
    p.tracks[0].elements.push({...base,type:'video-clip',endMs:a.startMs+a.sourceOutMs-a.sourceInMs,mediaRef:a.mediaRef,sourceInMs:a.sourceInMs,sourceOutMs:a.sourceOutMs,fit:a.fit===undefined?'contain':a.fit,gainDb:a.gainDb===undefined?0:a.gainDb})
   }else{
    const art=kind==='image'
    const v=registered(a.assetRef)
    gate(v&&v.assetRef===a.assetRef&&!!v.mime===art,'Choose a registered '+(art?'image':'sound')+' in this project first.','ASSET_MISSING')
    const params=art?{x:a.x,y:a.y,scale:a.scale,opacity:a.opacity}:{assetInMs:a.assetInMs,assetOutMs:a.assetOutMs,endMs:a.startMs+a.assetOutMs-a.assetInMs,gainDb:a.gainDb}
    p.tracks[art?2:3].elements.push({...base,type:art?'image-overlay':'sound-effect',assetRef:a.assetRef,origin:'creator-authored',provenance:clone(v),...params})
   }
  }else if(change==='update'){
   const fields=may.filter(f=>Object.hasOwn(a,f))
   gate(fields.length,'Choose a field to change.')
   if(kind==='caption'&&fields.some(f=>f!=='style'&&a[f]!==e[f]))e.evidence=manual()
   if(kind==='overlay'||kind==='sfx')e.origin='creator-authored'
   for(const name of fields)e[name]=clone(a[name])
   if(kind==='sfx')e.endMs=e.startMs+e.assetOutMs-e.assetInMs
  }else if(op==='project.upgrade-image-overlays'){
   gate(p.v===V1,'Image overlays are already enabled.')
   p.v=IMAGE
  }else gate(false,'History commands must run alone.')
 }
 function stamp(prev,next){
  const fields={projectId:prev.projectId,revisionNumber:prev.revisionNumber+1,parentRevisionId:prev.revisionId,revisionId:uid('rev')}
  gate(fields.revisionNumber<=100,'The review limit is 100 revisions. Save the current draft before starting a new one.','JOURNAL_LIMIT')
  return {...next,...fields}
 }
 function stable(v){
  return isObj(v)?'{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+stable(v[k])).join(',')+'}':Array.isArray(v)?'['+v.map(stable).join(',')+']':JSON.stringify(v)
 }
 // A local history is intentionally scoped to one review session. An accepted
 // service can replace this object. It must never trust these IDs as credentials.
 function journal(root,schemas,registered=()=>null,reopen=null){
  const valid=x=>lock(validate(clone(x),schemas))
  const origin=valid(root)
  let data=[origin],past=[],future=[],eventLog=[]
  let requests=new Map()
  if(reopen){
   keys(reopen,['snapshots','past','future','events'])
   gate(Array.isArray(reopen.snapshots)&&reopen.snapshots.length>0&&reopen.snapshots.length<=100,'Too many revisions.')
   data=reopen.snapshots.map(valid)
   const indices=xs=>Array.isArray(xs)&&xs.length<data.length&&xs.every(n=>natural(n)&&n<data.length-1)
   gate(same(data[0],origin)&&indices(reopen.past)&&indices(reopen.future)&&Array.isArray(reopen.events)&&reopen.events.length===data.length-1,'Invalid local history.')
   past=[...reopen.past];future=[...reopen.future]
   const ids=new Set()
   for(const [i,p]of data.entries()){
    gate(!ids.has(p.revisionId)&&p.projectId===origin.projectId&&same(p.media,origin.media)&&same(p.canvas,origin.canvas),'This draft belongs to a different project.','SCOPE')
    ids.add(p.revisionId)
    if(!i)continue
    gate(p.revisionNumber===data[i-1].revisionNumber+1&&p.parentRevisionId===data[i-1].revisionId,'Draft revisions are out of order.')
    const event=reopen.events[i-1]
    eventMatches(event,p)
    gate(event.seq===i,'The stored revision event sequence is incomplete.')
   }
   eventLog=clone(reopen.events).map(lock)
  }
  const current=()=>data.at(-1)
  const command=ops=>({v:current().v,requestId:uid('req'),expectedRevisionId:current().revisionId,operations:Array.isArray(ops)?ops:[ops]})
  function submit(req){
   keys(req,['v','requestId','expectedRevisionId','operations'])
   const {v,requestId,expectedRevisionId,operations}=req,base=current()
   gate(token(requestId)&&token(expectedRevisionId),'Each change needs opaque request and revision IDs.')
   gate(Array.isArray(operations)&&operations.length>0&&operations.length<=20&&operations.every(x=>isObj(x)&&typeof x.op==='string'),'Choose between one and 20 edits.')
   const key=stable(req)
   gate(key.length<=16384,'The edit request is too large.')
   if(requests.has(requestId)){
    const old=requests.get(requestId)
    gate(old.key===key,'This request ID was already used for a different edit.','REQUEST_REUSE')
    return old.result
   }
   gate(expectedRevisionId===base.revisionId,'The clip changed while this edit was open. Recheck the latest revision.','REVISION_CONFLICT')
   gate(v===base.v,'The edit format changed. Reload the current project.','VERSION_CONFLICT')
   const op=operations[0].op
   if(operations.some(x=>x.op.startsWith('project.')))gate(operations.length===1,'Apply a history or format change separately.')
   let next,undo=[...past],redo=[...future]
   const ix=data.length-1
   if(op==='project.undo'||op==='project.redo'){
    keys(operations[0],['op'])
    const isUndo=op==='project.undo',stack=isUndo?undo:redo
    gate(stack.length,'There are no more changes to '+(isUndo?'undo.':'redo.'),'EMPTY_HISTORY')
    const record=data[stack.pop()]
    ;(isUndo?redo:undo).push(ix)
    next=stamp(base,record)
   }else{
    next=clone(base)
    for(const a of operations)apply(next,a,registered)
    for(const l of next.tracks)l.elements.sort((x,y)=>x.startMs-y.startMs)
    for(const e of catalog(next,'captions')){
     if(e.evidence.status==='verified-proposal'&&!maps(next,e))e.evidence.status='needs-review'
    }
    next.durationMs=duration(next)
    gate(!same(base,next),'There is no change to apply.','UNCHANGED')
    next=stamp(base,next)
    undo.push(ix);redo=[]
   }
   const snapshot=lock(validate(next,schemas))
   const event=lock({v:V1,eventId:uid('evt'),projectId:base.projectId,seq:eventLog.length+1,at:new Date().toISOString(),type:'project.revision.created',
    payload:{revisionId:snapshot.revisionId,parentRevisionId:base.revisionId,revisionNumber:snapshot.revisionNumber,operation:op,requestId,projectVersion:snapshot.v}})
   data.push(snapshot);past=undo;future=redo;eventLog.push(event)
   const result=lock({snapshot,event})
   requests.set(requestId,{key,result})
   return result
  }
  return {command,submit,current,change:a=>submit(command(a)),canUndo:()=>past.length>0,canRedo:()=>future.length>0,
   exportDraft:()=>clone({snapshots:data,past,future,events:eventLog})}
 }


 function eventMatches(e,p){
  gate(e?.v===V1&&e.projectId===p.projectId&&token(e.eventId)&&natural(e.seq)&&e.seq>0&&typeof e.at==='string'&&e.at.endsWith('Z')&&Number.isFinite(Date.parse(e.at)),'This event is outside the project or missing its timestamp.','SCOPE')
  const z=e.payload
  gate(z?.revisionId===p.revisionId&&e.type==='project.revision.created'&&z.revisionNumber===p.revisionNumber&&z.parentRevisionId===p.parentRevisionId&&(z.projectVersion||V1)===p.v,'The revision event and project do not agree.','REVISION_BINDING')
 }
 return lock({V1,IMAGE,fitImage,uid,gate,token,sha,style,flatten,locate,catalog,duration,versions,validate,build,plan,maps,journal,requirements})
})()


/* Local drafts. Every input is local, bounded and validated
   as a local file in this dialog. File bytes never leave the origin.
   The server must still validate and register any future upload independently. */
const ReviewAssets149=(()=>{
 'use strict'
 const {gate,uid,token,validate,journal,flatten}=EditReview149
 const MiB=1024*1024, maxProject=180*MiB, maxSaved=360*MiB
 const mediaTypes=['video/mp4','video/webm'], imageTypes=['image/png','image/jpeg'], soundTypes=['audio/wav','audio/wave','audio/x-wav','audio/vnd.wave']
 const allowed={source:mediaTypes,logo:imageTypes,cue:soundTypes},limit={source:144,logo:6,cue:8}
 const message='Choose an original file of the indicated format and size.'
 function check(blob,kind){
  gate(blob instanceof Blob&&blob.size>36&&blob.size<=limit[kind]*MiB&&allowed[kind]?.includes(blob.type),message)
 }
 const code=(arr,first,count)=>String.fromCharCode(...arr.subarray(first,first+count))
 function inspect(bytes,type){
  const h=new DataView(bytes.buffer,bytes.byteOffset,bytes.length),ok=(q,s=message)=>gate(q,s,'FILE_TYPE')
  if(type==='video/mp4'){
   const len=h.getUint32(0)
   ok(code(bytes,4,4)==='ftyp'&&len>=16&&len<=bytes.length&&/^(iso[m0-9]|mp4[12]|avc[1-3]|hvc1|M4V |dash|MSNV|F4V )$/.test(code(bytes,8,4)))
  }else if(type==='video/webm'){
   ok(h.getUint32(0)===0x1a45dfa3&&code(bytes,4,Math.min(bytes.length,128)-4).includes('webm'))
  }else if(type==='image/png'){
   ok(h.getUint32(0)===0x89504e47&&h.getUint32(4)===0x0d0a1a0a&&code(bytes,12,4)==='IHDR')
   let i=8,w=h.getUint32(16),height=h.getUint32(20),complete=false
   while(i+12<=bytes.length){
    const t=code(bytes,i+4,4),n=h.getUint32(i)
    ok(t!=='acTL'&&t!=='fcTL'&&t!=='fdAT','Use a still PNG or JPEG. Animated images are unavailable.')
    ok(i+12+n<=bytes.length)
    i+=12+n
    if(t==='IEND'){complete=i===bytes.length;break}
   }
   ok(complete&&w&&height&&w<=2048&&height<=2048,'Use a valid still image up to 2048 pixels per side.')
   return {width:w,height}
  }else if(type==='image/jpeg'){
   ok(h.getUint16(0)===0xffd8&&h.getUint16(bytes.length-2)===0xffd9)
   let i=2,dim
   while(i+4<=bytes.length){
    ok(bytes[i++]===255)
    while(bytes[i]===255)i++
    const sig=bytes[i++]
    if(sig===218)break
    ok(i+2<=bytes.length)
    const n=h.getUint16(i)
    ok(n>=2&&i+n<=bytes.length)
    if([192,193,194].includes(sig)){ok(n>=8);dim={width:h.getUint16(i+5),height:h.getUint16(i+3)}}
    i+=n
   }
   ok(dim?.width>0&&dim.height>0&&dim.width<=2048&&dim.height<=2048,'Use a valid still image up to 2048 pixels per side.')
   return dim
  }else{
   ok(soundTypes.includes(type)&&code(bytes,0,4)==='RIFF'&&h.getUint32(4,true)+8===bytes.length&&code(bytes,8,4)==='WAVE')
   let i=12,rate=0,size=0,channels=0,start=0
   while(i+8<=bytes.length){
    const n=h.getUint32(i+4,true),t=code(bytes,i,4)
    ok(i+n+8<=bytes.length)
    if(t==='fmt '){
     ok(n>=16&&h.getUint16(i+8,true)===1&&h.getUint16(i+22,true)===16,'Use 16-bit PCM WAV for this sound cue.')
     channels=h.getUint16(i+10,true);rate=h.getUint32(i+12,true)
     ok([1,2].includes(channels)&&rate>=8000&&rate<=96000&&h.getUint16(i+20,true)===channels*2&&h.getUint32(i+16,true)===channels*2*rate)
    }
    if(t==='data'){ok(!size);size=n;start=i+8}
    i+=8+n+n%2
   }
   ok(size>0&&rate&&size%(channels*2)===0&&i===bytes.length)
   const durationMs=Math.round(size*1000/(channels*2*rate))
   ok(durationMs>=34&&durationMs<=30000,'Pick a cue between 34 ms and 30 seconds long.')
   // A quiet peak envelope for display. It is not a loudness score.
   let peaks=[]
   for(let k=0;k<48;k++){
    const first=start+Math.floor(k*size/96)*2,end=start+Math.floor((k+1)*size/96)*2
    let top=0
    for(let q=first;q+1<end;q+=8)top=Math.max(top,Math.abs(h.getInt16(q,true)))
    peaks.push(Math.min(1,top/32768))
   }
   return {durationMs,peaks}
  }
 }
 async function checkVideo(url){
  const v=document.createElement('video')
  try{
   v.preload='metadata';v.playsInline=true;v.muted=true
   await new Promise((resolve,reject)=>{
    const fail=()=>{clearTimeout(t);reject(new Error('This browser can’t decode the recording. Try an H.264 MP4 or WebM with a compatible audio track, or a silent video.'))}
    const t=setTimeout(fail,18000)
    v.onloadedmetadata=()=>{clearTimeout(t);resolve()}
    v.onerror=fail;v.src=url
   })
   const durationMs=Math.round(v.duration*1000),width=v.videoWidth,height=v.videoHeight
   gate(width>=2&&height>=2&&width<=3840&&height<=3840&&width*height<=8294400&&durationMs>=34&&durationMs<=180000,'Use a video with a fixed duration from 34 ms to 3 minutes, up to 3840 × 2160 or its portrait equivalent.')
   return {width,height,durationMs}
  }finally{v.onloadedmetadata=v.onerror=null;v.removeAttribute('src');v.load()}
 }
 async function open(blob,kind,{hasAudio,assetRef,cleared=false}={}){
  check(blob,kind)
  gate(crypto.subtle&&window.isSecureContext,'Open Studio in a secure browser.')
  const buffer=await blob.arrayBuffer(),meta=inspect(new Uint8Array(buffer),blob.type)
  const fingerprint=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',buffer)),v=>v.toString(16).padStart(2,'0')).join('')
  // WebKit reports audio/vnd.wave for local WAV files. Normalize the playback type
  // only after the original bytes and the PCM layout have passed all checks.
  const playable=kind==='cue'&&blob.type!=='audio/wav'?blob.slice(0,blob.size,'audio/wav'):blob
  const url=URL.createObjectURL(playable)
  try{
   const isMedia=kind==='source',logo=kind==='logo'
   gate(!assetRef||token(assetRef),'Use a local project reference.')
   const id=assetRef||uid(isMedia?'media':logo?'image':'asset')
   let info
   if(isMedia){
    gate(typeof hasAudio==='boolean','Confirm whether the source contains sound.')
    info={mediaRef:id,sha256:fingerprint,...await checkVideo(url),hasAudio}
   }else{
    const common={assetRef:id,sha256:fingerprint,commercialCleared:cleared===true,
     license:cleared?'Creator declares rights for commercial use':'Private review only',
     provenance:'Selected locally for a private review. Rights declaration still requires the owner’s verification.'}
    if(logo){
     const img=new Image();img.src=url
     await img.decode().catch(()=>{throw new Error('This image did not decode. Choose a still PNG or JPEG.')})
     gate(img.naturalWidth&&img.naturalHeight&&img.naturalWidth<=2048&&img.naturalHeight<=2048,'Image dimensions exceed 2048 pixels.')
     info={...common,width:img.naturalWidth,height:img.naturalHeight,mime:blob.type}
    }else info={...common,durationMs:meta.durationMs}
   }
   return {kind,id,info:Object.freeze(info),url,blob,peaks:meta?.peaks}
  }catch(err){URL.revokeObjectURL(url);throw err}
 }
 const release=entry=>{if(entry?.url)URL.revokeObjectURL(entry.url)}
 function clear(bank){for(const entry of bank.values())release(entry);bank.clear()}
 function size(entries){return entries.reduce((sum,item)=>sum+item.blob.size,0)}
 function allow(bank,blob){
  gate(bank.size<24&&size(Array.from(bank.values()))+blob.size<=maxProject,'This review can hold 24 files and 180 MB. Start a new project to add more.')
 }
 function database(){
  return new Promise((resolve,reject)=>{
   let req
   try{ req=indexedDB.open('goatix-timeline-local-v1',1) }catch{reject(new Error('Local drafts require browser storage permission.'));return}
   req.onupgradeneeded=()=>{for(const s of ['directory','drafts'])req.result.createObjectStore(s,{keyPath:'id'})}
   req.onsuccess=()=>resolve(req.result)
   req.onerror=req.onblocked=()=>reject(new Error('Local storage is unavailable. Keep the current tab open.'))
  })
 }
 async function run(mode,body){
  const db=await database()
  try{return await new Promise((ok,fail)=>{
   const tx=db.transaction(['directory','drafts'],mode)
   let result=null,reason
   const cancel=m=>{reason=m;tx.abort()}
   tx.onabort=()=>fail(new Error(reason||'The browser could not finish that local storage change. Check free space and permissions.'))
   tx.oncomplete=()=>ok(result)
   const a=tx.objectStore('directory'),b=tx.objectStore('drafts')
   try{body(a,b,v=>result=v,cancel)}catch{cancel('The draft was not saved. Keep this tab open.')}
  })}finally{db.close()}
 }
 function list(){return run('readonly',(a,b,accept)=>{const q=a.getAll();q.onsuccess=()=>accept(q.result)})}
 // File/Blob persistence is unavailable in some private WebKit profiles.
 // Bounded binary records work in those profiles. A single transaction swaps
 // the directory, revision and blocks, or retains the entire previous draft.
 const bytesPerBlock=1024*1024
 const blockRange=id=>IDBKeyRange.bound([id,0],[id,511])
 async function pack(items){
  const rows=[],blocks=[]
  for(const {id,kind,info,blob} of items){
   const start=blocks.length
   for(let i=0;i<blob.size;i+=bytesPerBlock)blocks.push(await blob.slice(i,i+bytesPerBlock).arrayBuffer())
   rows.push({id,kind,info,start,bytes:blob.size,mime:blob.type})
  }
  return {rows,blocks}
 }
 function hydrate(row,blocks){
  gate(row&&Array.isArray(row.items)&&row.items.length>0&&row.items.length<=24,'The local manifest is damaged.')
  if(row.format===undefined){gate(blocks.length===0,'The local draft has unreferenced media.');return row}
  gate(row.format===2,'This local draft needs another version of Studio.')
  let cursor=0,size=0
  const items=row.items.map(item=>{
   const {id,kind,info,start,bytes,mime}=item
   gate(token(id)&&Object.hasOwn(allowed,kind)&&allowed[kind].includes(mime)&&Number.isSafeInteger(bytes)&&bytes>36&&bytes<=limit[kind]*MiB&&start===cursor,'Local media metadata changed. Choose the original again.')
   size+=bytes;gate(size<=maxProject,'This project is larger than the local review limit.')
   const data=[]
   for(let j=0;j<bytes;j+=bytesPerBlock){
    const a=blocks[cursor++]
    gate(a instanceof ArrayBuffer&&a.byteLength===Math.min(bytesPerBlock,bytes-j),'Part of this file is missing. Keep the original and reopen a complete draft.')
    data.push(a)
   }
   return {id,kind,info,blob:new Blob(data,{type:mime})}
  })
  gate(cursor===blocks.length,'The stored files do not match the saved draft.')
  return {...row,items}
 }
 function erase(id,expected){
  gate(token(id),'Choose an existing draft.')
  return run('readwrite',(a,b,accept,abort)=>{
   const q=a.get(id)
   q.onsuccess=()=>{
    if(!q.result||!expected||q.result.rev!==expected)return abort('The saved draft changed. Reopen Projects and confirm removal again.')
    a.delete(id);b.delete(id);b.delete(blockRange(id));accept(true)
   }
  })
 }

 async function save(title,history,bank,previous){
  const p=history.current(),id=p.projectId
  const log=history.exportDraft(),ids=new Set([p.media[0].mediaRef])
  for(const revision of log.snapshots)for(const item of flatten(revision))if(item.assetRef)ids.add(item.assetRef)
  const items=Array.from(bank.values()).filter(a=>ids.has(a.id)).map(({id,kind,info,blob})=>({id,kind,info,blob}))
  gate(ids.size===items.length&&size(items)<=maxProject,'A local asset is missing or the draft is too large. Reopen the original.')
  gate(typeof title==='string'&&title.trim().length>0&&title.length<=64,'Choose a short draft name.')
  const {rows,blocks}=await pack(items)
  const meta={id,title:title.trim(),bytes:size(items),updated:Date.now(),rev:p.revisionId}
  return run('readwrite',(a,b,accept,abort)=>{
   const q=a.getAll()
   q.onsuccess=()=>{
    const old=q.result.find(r=>r.id===id)
    if((old?.rev||'')!==previous)return abort('Another tab saved or removed this project. Reopen its latest draft before saving.')
    const other=q.result.filter(r=>r.id!==id)
    if(other.length>=8||other.reduce((n,x)=>n+x.bytes,0)+meta.bytes>maxSaved)return abort('This browser can store eight drafts or 360 MB. Remove an unused draft first.')
    try{
     a.put(meta)
     b.delete(blockRange(id))
     b.put({id,items:rows,format:2,log})
     blocks.forEach((bytes,n)=>b.put({id:[id,n],bytes}))
     accept(meta)
    }catch{abort('Could not store this media type locally. Your open draft is unchanged.')}
   }
  })
 }
 async function restore(id,schema){
  gate(token(id),'Choose a saved project.')
  const {document:stored,meta,blocks}=await run('readonly',(a,b,accept,abort)=>{
   const x=a.get(id),y=b.get(id),range=b.openCursor(blockRange(id))
   const parts=[]
   let size=0
   range.onsuccess=()=>{
    const c=range.result
    if(!c){accept({document:y.result,meta:x.result,blocks:parts});return}
    const bytes=c.value?.bytes
    if(c.key[1]!==parts.length||!(bytes instanceof ArrayBuffer)||!bytes.byteLength||bytes.byteLength>bytesPerBlock||(size+=bytes.byteLength)>maxProject)return abort('The stored clip is missing or damaged.')
    parts.push(bytes)
    c.continue()
   }
  })
  const data=hydrate(stored,blocks)
  blocks.length=0
  const bank=new Map()
  try{
   gate(meta?.id===id&&data?.id===id&&Array.isArray(data.items)&&data.items.length<=24&&size(data.items)===meta.bytes&&meta.bytes<=maxProject&&typeof meta.title==='string'&&meta.title.length<=64,'The draft is missing or its files have changed.')
   for(const item of data.items){
    gate(token(item.id)&&!bank.has(item.id)&&Object.hasOwn(allowed,item.kind),'Reopen a valid local draft.')
    const a=await open(item.blob,item.kind,{hasAudio:item.info?.hasAudio,assetRef:item.id,cleared:item.info?.commercialCleared})
    bank.set(item.id,a)
    gate(JSON.stringify(a.info)===JSON.stringify(item.info),'This saved file no longer matches its recorded dimensions or digest.')
   }
   const find=k=>bank.get(k)?.info
   const log=journal(data.log.snapshots[0],schema,find,data.log)
   gate(log.current().projectId===id&&log.current().revisionId===meta.rev,'The saved revision could not be verified.')
   const source=log.current().media[0]
   gate(JSON.stringify(find(source.mediaRef))===JSON.stringify(source),'Choose the matching original video.')
   for(const p of data.log.snapshots)for(const r of flatten(p))if(r.provenance)
     gate(JSON.stringify(find(r.assetRef))===JSON.stringify(r.provenance),'An edit points at a missing or changed asset.')
   return {meta,bank,log}
  }catch(err){clear(bank);throw err}
 }
 return {open,allow,clear,release,list,save,restore,erase}
})()


/* Local timeline inside the existing GIX Edit route.
   No message channels, model calls, uploads, transport or account claims. */
const Timeline149=(()=>{
 'use strict'
 const R=EditReview149,A=ReviewAssets149,schemas=R.versions
 const {gate}=R
 const $=id=>document.getElementById(id)
 const html=value=>String(value??'').replace(/[<>"'&]/g,c=>({'&':'&amp;','>':'&gt;','<':'&lt;','"':'&quot;',"'":'&#39;'}[c]))
 const icon=(p,d=19)=>`<svg width="${d}" height="${d}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`
 const glyph={
  video:'<rect x="2" y="5" width="14" height="14" rx="3"/><path d="m16 10 6-4v12l-6-4z"/>',
  captions:'<rect x="2" y="4" width="20" height="16" rx="4"/><path d="M10 10H7v5h3m7-5h-3v5h3"/>',
  overlays:'<rect x="3" y="3" width="13" height="13" rx="3"/><path d="M18 8h1a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-1M6 7h7m-3.5 0v6"/>',
  sfx:'<path d="M3 10v4m4-8v12m5-16v20m5-14v8m4-6v4"/>',
  play:'<path d="M7 4 20 12 7 20Z" fill="currentColor"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="4"/>',
  skip:'<path d="M7 6v12m12 0L9 12l10-6Z"/>',back:'<path d="m10 4-8 8 8 8M2 12h20"/>',
  undo:'<path d="m9 5-6 6 6 6m-6-6h10q8 0 8 8"/>',redo:'<path d="m15 5 6 6-6 6m6-6H11q-8 0-8 8"/>',
  split:'<circle cx="5" cy="6" r="3"/><circle cx="5" cy="18" r="3"/><path d="M8 7l13 13m-13-3L21 4"/>',
  bin:'<path d="M3 6h18M5 6l1 15h12l1-15M9 6V3h6v3M10 10v7m4-7v7"/>',
  minus:'<path d="M5 12h14"/>',plus:'<path d="M12 5v14M5 12h14"/>',
  upload:'<path d="M4 15v5h16v-5m-8 1V3m-6 6 6-6 6 6"/>',
  check:'<path d="M4 12l6 6L20 6"/>',close:'<path d="m6 6 12 12m0-12L6 18"/>',
  wide:'<path d="M8 4H4v4m12-4h4v4M8 20H4v-4m12 4h4v-4"/>',
  sound:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',silent:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>'
 }
 const svg=k=>icon(glyph[k]||'')
 const button=(op,name,key,cls='',extra='')=>`<button type="button" data-do="${op}" aria-label="${html(name)}" title="${html(name)}" class="${cls}" ${extra}>${key?svg(key):''}${cls.includes('symbol')?'':html(name)}</button>`
 const sym=(op,name,key,attrs='')=>button(op,name,key,'symbol',attrs)
 const titles={video:'Video',captions:'Captions',overlays:'Overlays',sfx:'Effects'}
 const kinds={'video-clip':'Video',caption:'Caption','text-overlay':'Title','image-overlay':'Image','sound-effect':'Sound'}
 const lane={caption:'captions','text-overlay':'overlays','image-overlay':'overlays','sound-effect':'sfx','video-clip':'video'}
 const pads=(n,l=2)=>String(n).padStart(l,'0')
 function t(ms,small=false){
  ms=Math.max(0,Math.round(ms))
  return pads(Math.floor(ms/60000))+':'+pads(Math.floor(ms/1000)%60)+(small?'':'.'+pads(ms%1000,3))
 }
 const secs=m=>+(m/1000).toFixed(3),ms=v=>Math.round(Number(v)*1000)
 const clamp=(n,a,b)=>Math.max(a,Math.min(n,b))
 let legacy=false,board=null,log=null,bank=new Map(),key='',now=0,scale=1,selected='',player=false,run=0,
     mute=true,lastStamp=0,selectedPage='clip',jump=null,session=0,stopWait=false,busy=false,observer=null,frame=0,lastAudio='',atFile=0,
     itemName='My clip',savedRev='',unsaved=false,localRows=[],pageMsg='',priority='',tickAt=0,playAt=0,openLayer=false
 const get=()=>log?.current()
 const current=()=>get()&&R.locate(get(),selected)
 const source=()=>get()?.media?.[0]
 const enrolled=()=>!!source()&&bank.has(source().mediaRef)
 const q=key=>board?.querySelector(key)
 const getBtn=action=>q('[data-do="'+action+'"]')
 const text=(k,v)=>{const el=$(k);if(el&&el.textContent!==String(v))el.textContent=String(v)}
 function note(v='',alert=false){
  pageMsg=v;priority=alert?'warn':''
  if($('etNote')){$('etNote').className='etNote '+priority;text('etNote',v)}
  if($('etMsg')?.closest('dialog[open]'))text('etMsg',v)
 }
 const err=e=>note(e instanceof DOMException?'Browser media or storage unavailable. Keep the original and try another file.':(e.message||'The edit was not applied.').slice(0,260),true)
 function page(){
  if(legacy)return `<div class="etLegacy149">${button('return','Back to timeline','back')}</div>`+cutLab.editor()
  return `<section id="et149" aria-label="GIX Edit timeline"></section>`
 }
 function heading(){
  return `<header class="etHead">
   <div class="etRole"><img alt="" src="gix-edit.webp" width="70" height="70"><div>
    <div class="etFlag">Local timeline</div><h1><img class="mark14" src="gix24.svg" alt="GIX"> Edit</h1>
   </div></div>
   <div class="etActions">${!log?button('capture','Capture',null,'outline')+button('notes','Clip notes')+button('chat','Editor chat'):button('library','Projects')+(enrolled()?button('save',unsaved?'Save draft':'Saved here','check','strong'):'')+button('review','Review',null,'outline')}</div>
  </header>`
 }
 const formSource=()=>`<div class="etLoader" id="etDrop">
  <div class="etIntro">
   <div class="etFlag">On this device</div><h2>Cut your clip.</h2>
   <p>Trim video, place captions and titles, then cue a sound effect. Play it back before you save.</p>
  </div>
  <div class="etChoose">
   <input hidden type="file" accept="video/mp4,video/webm" id="etFile">
   <label>Source audio<select id="etHas"><option value="">Choose audio status</option><option value="yes">Includes sound</option><option value="no">Silent video</option></select></label>
   <label class="etCheck"><input type="checkbox" id="etOwn"><span>I can use this local clip.</span></label>
   ${button('pick','Choose a clip','upload','strong')}
   <small>MP4 or WebM · 3 minutes · 144 MB max</small>
  </div></div>`
 function shelf(){
  return `<div class="etShelf"><h3>Saved on this device</h3><div id="etRows" class="etRows"><small>Checking local storage…</small></div>
  </div>`
 }
 function empty(){
  return formSource()+`<p class="etHint">Files stay on this device. Save draft keeps your edits and media in this browser. Keep the original. AI editing and final video export are unavailable here.</p>`+shelf()
 }
 function transport(){
  return `<div class="etPlayer"><div id="etViewport"><div id="etStage"><div id="etReference" hidden><small>Timing only</small><strong id="etMediaTime"></strong></div>
   <video id="etFilm" preload="auto" playsinline muted disablepictureinpicture disableremoteplayback></video><audio id="etSfx" preload="metadata" muted></audio>
   <div class="etVisual" id="etTitle"></div><img id="etLogo" alt=""><div class="etVisual" id="etCapt"></div>
   </div></div>
   <div class="etReadout"><strong id="etRead">${t(now)}</strong><span id="etStatus"></span><time id="etEnd">${t(get().durationMs)}</time></div>
   <label class="etScrub"><input id="etSeek" type="range" min="0" max="${get().durationMs}" step="1" value="${now}" aria-label="Timeline playhead"></label>
   <div class="etTrans">
    ${sym('previous','Previous video cut','skip')}
    ${button('play','Play','play','symbol strong',enrolled()?'':'disabled')}
    ${sym('next','Next video cut','skip')}
    ${sym('sound',mute?'Enable preview sound':'Mute preview',mute?'silent':'sound',enrolled()?'':'disabled')}
    ${button('inspect','Inspect',null,'etInspect')}
    ${sym('wide','Enlarge preview','wide','aria-expanded="false" aria-controls="etWide"')}
   </div>
  </div>`
 }
 function canvas(){
  const p=get()
  return `<div class="etFormat"><div><b>${html(itemName)}</b> · ${enrolled()?'Local playback':'Reference only'} · Revision ${p.revisionNumber}</div>
   <span>${enrolled()?p.canvas.width+' × '+p.canvas.height:'No media attached'} · ${p.v===R.IMAGE?'v1.1':'v1'}</span></div>
  <div class="etBoard"><div class="etLeft">${transport()}</div>
   <section id="etTray" aria-label="Selected item"></section>
   <section class="etTrack" aria-label="Edit timeline">
    <div class="etTools">
     ${sym('undo','Undo','undo',log.canUndo()?'':'disabled')}${sym('redo','Redo','redo',log.canRedo()?'':'disabled')}
     ${button('split','Split','split')}${sym('delete','Delete selected item','bin')}<span class="etPush"></span>
     ${sym('shrink','Zoom out','minus')}<output id="etZoom"></output>${sym('enlarge','Zoom in','plus')}
    </div>
    <div id="etMarks"><div class="etGuide"><span>Tracks</span>${Object.entries(titles).map(([k,v])=>button('add-'+k,v,k,'laneKey',`data-line="${k}"`)).join('')}</div>
     <div id="etRail" role="region" tabindex="0" aria-label="Tracks and time ruler"><div id="etTimeline">
      <div class="etRule" id="etRuler" aria-label="Seek to time"></div>
      <div id="etLanes"></div>
      <div id="etNeedle"></div>
     </div></div>
    </div>
    <div class="etAdd">${button('add-captions','Caption','plus')}${button('add-overlays','Title','plus')}${button('add-image','Image','plus') }${button('add-sfx','Sound','plus')}</div>
   </section>
  </div>
  <div class="etHint"><span class="etTimes"><kbd>Space</kbd> Play <kbd>S</kbd> Split <kbd>←</kbd><kbd>→</kbd> 0.1 s · Hold Shift for 1 s</span>Drag to move an item. Select it ${railLayout.matches?"and tap Inspect ":""}to trim or edit. ${enrolled()?'Local playback only.':'Project geometry only. Timecodes indicate missing media.'} Edits keep other tracks in place. Gaps play black. AI and video export are unavailable here.</div>`
 }
 function mount(remount=false){
  const next=$('et149')
  if(board===next&&!remount)return
  stop();session++
  observer?.disconnect()
  const old=q('#etFilm'),inPlace=log&&enrolled()&&old?.src===bank.get(source().mediaRef).url
  if(old){old.onloadedmetadata=old.onerror=old.onseeked=old.onloadeddata=null}
  const lastActive=document.activeElement?.dataset.do
  const panelWasOpen=q('#etPanel')?.open
  for(const box of board?.querySelectorAll('dialog[open]')||[])box.close()
  board=next
  if(!board)return
  const n=session
  board.innerHTML=heading()+'<div id="etNote" role="status" aria-live="polite" class="etNote"></div>'+(log?canvas():empty())+
   '<dialog id="etWide" aria-label="Large preview"></dialog><dialog id="etPanel" aria-label="Edit selected item"></dialog><dialog id="etModal" aria-labelledby="etHeading"></dialog>'
  board.onclick=act;board.oninput=listen;board.onchange=listen;board.onsubmit=commit
  board.ondragover=e=>{if(e.dataTransfer?.types?.includes('Files'))e.preventDefault()}
  board.ondrop=e=>{e.preventDefault();if(!log&&e.target.closest('#etDrop'))attempt(()=>selectSource(e.dataTransfer.files[0]))}
  note(pageMsg,!!priority)
  if(!log){showRows();return}
  if(inPlace)$('etFilm').replaceWith(old)
  const film=$('etFilm')
  if(enrolled()){
   film.onloadedmetadata=()=>{if(n===session)repaint(true)}
   film.onerror=()=>{if(n===session&&film.hasAttribute('src')){stop();note('Playback unavailable. Try a browser-compatible H.264 MP4 or WebM.',true)}}
   if(!inPlace)film.src=bank.get(source().mediaRef).url
   film.onseeked=film.onloadeddata=()=>{if(n===session)keepLocalFrame(film)}
  }
  if(!current())selected=R.catalog(get(),'video')[0]?.id||''
  atFile=0;lastAudio='';lastStamp=0
  const el=$('etRail')
  observer=new ResizeObserver(()=>{
   if(n!==session)return
   fitViewport();placeHead();renderStrip()
  })
  observer.observe(el);observer.observe($('etViewport'))
  fitViewport();drawLanes();inspector();repaint(true);fitHead()
  if(remount&&(panelWasOpen||lastActive))getBtn(panelWasOpen?'inspect':lastActive)?.focus({preventScroll:true})
 }
 function fitViewport(){
  if(!$('etViewport')||!get())return
  const {width,height}=get().canvas
  const w=$('etViewport').clientWidth,h=$('etViewport').clientHeight,ratio=Math.min(w/width,h/height)
  $('etStage').style.width=width*ratio+'px';$('etStage').style.height=height*ratio+'px'
 }
 function drawLanes(){
  const p=get()
  const timeline=$('etTimeline'),ticks=$('etRuler')
  timeline.style.width=scale*100+'%'
  text('etZoom',scale+'×')
  getBtn('enlarge').disabled=scale===16;getBtn('shrink').disabled=scale===1
  const px=timeline.clientWidth
  const step=[10,25,50,100,250,500,1000,2000,5000,10000,15000,30000,60000,90000].find(n=>n/p.durationMs*px>=54)||90000
  const pct=ms=>100*ms/p.durationMs+'%'
  let htmlTicks=''
  for(let n=0;n<p.durationMs;n+=step){
   htmlTicks+=`<span style="left:${pct(n)}">${secs(n)}s</span>`
  }
  ticks.innerHTML=htmlTicks
  function region(e){
   const selectedNow=selected===e.id,flagged=e.evidence?.status==='needs-review',wave=bank.get(e.assetRef)?.peaks
   const label=e.text||kinds[e.type],detail=t(e.startMs)+' to '+t(e.endMs)
   return `<button type="button" data-item="${e.id}" class="etBlock ${flagged?'flag':''}" aria-label="${html(label)} · ${detail}${flagged?' · Needs review':''}" aria-pressed="${selectedNow}" title="${html(label)} · ${detail}" style="left:${pct(e.startMs)};width:${pct(e.endMs-e.startMs)}">
    ${e.type==='video-clip'&&enrolled()?'<canvas class="etReel" aria-hidden="true"></canvas>':''}
    ${wave?'<i aria-hidden="true">'+wave.map(a=>'<b style="height:'+Math.max(8,a*100)+'%"></b>').join('')+'</i>':''}
    <span>${flagged?'Review · ':''}${html(label)}</span></button>`
  }
  // The backdrop is a time ruler. It never displays invented video thumbnails.
  $('etLanes').innerHTML=p.tracks.map(t=>`<div class="etLane" data-line="${t.id}">${t.elements.map(region).join('')}</div>`).join('')
  for(const item of board.querySelectorAll('[data-item]'))item.onpointerdown=beginMove
  $('etRuler').onpointerdown=beginSeek
  $('etLanes').onpointerdown=ev=>{if(ev.target.classList.contains('etLane'))beginSeek(ev)}
  placeHead();renderStrip()
 }
 function beginSeek(e){
  if(e.button!==0||!e.isPrimary)return
  stop()
  const box=$('etTimeline').getBoundingClientRect(),seek=ev=>seekTo(get().durationMs*(ev.clientX-box.left)/box.width)
  const node=e.currentTarget
  node.setPointerCapture(e.pointerId)
  node.onpointermove=ev=>{if(node.hasPointerCapture(ev.pointerId))seek(ev)}
  node.onpointerup=node.onpointercancel=()=>{node.onpointermove=null}
  seek(e)
 }
 let skipClick=0
 function beginMove(e){
  if(e.button!==0||!e.isPrimary||busy)return
  const node=e.currentTarget,p=get(),target=R.locate(p,node.dataset.item)
  if(!target)return
  const box=$('etTimeline').getBoundingClientRect(),left=e.clientX
  const start=target.startMs,width=target.endMs-start
  const rev=p.revisionId
  let moved=false,draft=start
  node.setPointerCapture(e.pointerId)
  node.onpointermove=ev=>{
   if(!node.hasPointerCapture(ev.pointerId))return
   const dx=ev.clientX-left
   if(Math.abs(dx)<5&&!moved)return
   if(!moved)stop()
   moved=true
   draft=clamp(Math.round((start+dx/box.width*p.durationMs)/10)*10,0,180000-width)
   node.style.transform='translateX('+(draft-start)*box.width/p.durationMs+'px)'
   node.classList.add('etMoving')
   text('etStatus','Move to '+t(draft))
  }
  function reset(){
   node.style.transform='';node.classList.remove('etMoving')
   node.onpointermove=node.onpointerup=node.onpointercancel=null
   if(moved)skipClick=performance.now()+300
   repaint(false)
  }
  node.onpointercancel=reset
  node.onpointerup=()=>{
   reset()
   if(moved&&draft!==start)attempt(()=>{
    gate(get().revisionId===rev,'The timeline changed. Select the clip again.')
    modify({op:'element.move',elementId:target.id,startMs:draft},target.id,draft,'Moved. Other tracks stayed in place.')
   })
  }
 }
 const secNow=()=>Math.min(now,get().durationMs-1)
 function placeHead(){
  if(!$('etNeedle'))return
  const pct=100*now/get().durationMs
  $('etNeedle').style.left=pct+'%';$('etSeek').value=String(now);$('etSeek').style.setProperty('--fill',pct+'%')
  text('etRead',t(now))
 }
 function fitHead(force=false){
  const rail=$('etRail')
  if(!rail)return
  const px=$('etTimeline').clientWidth*now/get().durationMs
  if(px<rail.scrollLeft||px>rail.scrollLeft+rail.clientWidth||force)rail.scrollLeft=Math.max(0,px-rail.clientWidth*.29)
 }
 function wideView(){
  const pane=$('etWide'),parent=q('.etLeft'),content=q('.etPlayer')
  if(!pane||!parent||!content)return
  stop()
  if(pane.open){pane.close();return}
  pane.append(content)
  const button=getBtn('wide')
  const iconSwitch=(active)=>{
   const s=active?'Return to timeline':'Enlarge preview'
   button.title=s;button.setAttribute('aria-label',s)
   button.setAttribute('aria-expanded',String(active))
   button.innerHTML=svg(active?'close':'wide')
  }
  pane.onclose=()=>{
   if(!pane.isConnected||pane.open)return
   stop()
   parent.append(content)
   iconSwitch(false)
   fitViewport();repaint(true)
   button.focus({preventScroll:true})
  }
  iconSwitch(true)
  pane.showModal()
  fitViewport();repaint(true)
  button.focus({preventScroll:true})
 }
 function setPlayer(value){
  player=value
  const b=getBtn('play')
  if(!b)return
  b.setAttribute('aria-label',value?'Pause':'Play');b.title=value?'Pause':'Play'
  b.innerHTML=svg(value?'pause':'play')
 }
 function stop(){
  run++;cancelAnimationFrame(frame);frame=0;setPlayer(false)
  for(const tag of ['etFilm','etSfx'])q('#'+tag)?.pause()
  stopWait=false
 }
 function caption(id,e){
  const node=$(id)
  if(!e){node.hidden=true;node.textContent='';delete node.dataset.itemId;return}
  if(node.dataset.itemId===e.id)return
  node.dataset.itemId=e.id;node.hidden=false
  const style=e.style
  node.textContent=e.text
  Object.assign(node.style,{left:style.x/100+'%',top:style.y/100+'%',fontFamily:style.fontFamily+', Arial, sans-serif',fontSize:(100*style.fontSizePx/get().canvas.width)+'cqw',color:style.color,
   webkitTextStroke:(100*style.outlinePx/get().canvas.width)+'cqw '+style.outlineColor,textAlign:style.align,
   transform:'translate('+(style.align==='center'?'-50%':style.align==='right'?'-100%':'0')+', -50%)'})
 }
 function volume(tag,value){try{tag.volume=Math.pow(10,(value||0)/20)}catch{}}
 function media(tag,row,pos,force,defer=false){
  if(!row||!enrolled()||!tag.hasAttribute('src')){
   if(!tag.paused)tag.pause()
   delete tag.dataset.played;delete tag.dataset.started
   return
  }
  const fresh=tag.dataset.played!==row.id,vid=tag.id==='etFilm'
  if(fresh){tag.dataset.played=row.id;volume(tag,row.gainDb)}
  tag.muted=mute||(vid&&!source().hasAudio)
  // Seeking to the same frame on Play would briefly drop video.readyState.
  // Never rewind a cue just because this tab missed an animation frame.
  const error=pos-tag.currentTime*1000
  if((force||fresh)&&Math.abs(error)>1||!vid&&player&&!defer&&error>145){
   try{tag.currentTime=pos/1000}catch{}
  }
  const grant=run+':'+row.id
  if(player&&!defer&&tag.dataset.started!==grant){
   tag.dataset.started=grant
   if(!tag.paused)return
   const ix=run
   tag.play().catch(e=>{
    if(run!==ix||!player||e.name==='AbortError'||tag.dataset.started!==grant)return
    if(vid){stop();note('Playback was blocked. Tap Play or choose a compatible clip.',true)}
    else note('Cue playback was blocked. Pause and try Play with preview sound enabled.',true)
   })
  }
 }
 function repaint(force=false){
  if(!$('etFilm')||!get())return
  const m=R.plan(get(),secNow()),v=$('etFilm'),a=$('etSfx')
  const show=!!m.video&&enrolled()
  const ref=$('etReference')
  ref.hidden=!!show||!m.video
  if(!ref.hidden)text('etMediaTime',t(m.mediaMs))
  v.style.visibility=show?'visible':'hidden'
  if(show)v.style.objectFit=m.video.fit
  if(m.sound&&m.sound.assetRef!==lastAudio){
   a.pause();lastAudio=m.sound.assetRef;const url=bank.get(lastAudio)?.url
   if(url){a.src=url;a.load()}
   else a.removeAttribute('src')
  }
  media(v,m.video,m.mediaMs,force);media(a,m.sound,m.assetMs,force,show&&(v.readyState<2||v.seeking))
  if(now===get().durationMs){v.pause();a.pause()}
  caption('etCapt',m.caption);caption('etTitle',m.overlay?.type==='text-overlay'?m.overlay:null)
  const logo=$('etLogo')
  if(m.overlay?.type==='image-overlay'&&bank.has(m.overlay.assetRef)){
   const q=m.overlay,u=bank.get(q.assetRef).url
   if(logo.getAttribute('src')!==u)logo.src=u
   logo.hidden=false
    const bounds=R.fitImage(get().canvas,q)
   Object.assign(logo.style,{left:q.x/100+'%',top:q.y/100+'%',width:(bounds.width/get().canvas.width*100)+'%',height:(bounds.height/get().canvas.height*100)+'%',opacity:q.opacity/10000})
  }else logo.hidden=true
  let msg=!m.video?'Gap · black':enrolled()?'Source '+t(m.mediaMs):'Source · no video'
  $('etStatus').classList.toggle('warn',!!m.flagged)
  if(m.flagged)msg='Caption needs review'
  if(m.overlay?.type==='image-overlay'&&!bank.has(m.overlay.assetRef))msg='Reference image only'
  text('etStatus',msg)
  placeHead()
 }
 function seekTo(value){
  stop();now=clamp(Math.round(value),0,get().durationMs);repaint(true);fitHead()
 }
 function begin(){
  if(player){stop();return}
  gate(enrolled(),'Choose a video for playback.')
  if(now>=get().durationMs)now=0
  const r=++run
  setPlayer(true);repaint(true)
  lastStamp=performance.now();tickAt=lastStamp;playAt=now
  function tick(stamp){
   if(r!==run||!player)return
   const v=$('etFilm')
   if(!v||document.hidden){stop();return}
   const inVideo=R.plan(get(),secNow()).video
   const sound=$('etSfx')
   if(inVideo&&!v.ended&&(v.readyState<2||v.seeking)){
    if(!stopWait)stopWait=stamp
    if(!sound.paused&&stamp-stopWait>95){sound.pause();delete sound.dataset.started}
    text('etStatus','Waiting for source')
    if(stamp-stopWait>12000){stop();note('The browser could not decode this part of the source.',true);return}
    lastStamp=stamp
   }else{
    // The picture is the clock during a cut. In gaps a monotonic clock runs
    // only to the next cut, so a delayed UI frame cannot skip its beginning.
    if(inVideo){
     const horizon=v.ended?inVideo.endMs:Math.round(v.currentTime*1000)-inVideo.sourceInMs+inVideo.startMs
     now=clamp(horizon,now,inVideo.endMs)
    }else{
     const target=R.catalog(get(),'video').find(clip=>clip.startMs>now)?.startMs??get().durationMs
     now=clamp(Math.round(now+Math.max(0,stamp-lastStamp)),0,target)
    }
    if(now>playAt||stopWait){playAt=now;tickAt=stamp}
    if(stamp-tickAt>12000){stop();note('Preview paused because the source stopped advancing. Seek and try Play.',true);return}
    lastStamp=stamp;stopWait=false
    repaint(false);fitHead();keepLocalFrame(v)
   }
   if(now>=get().durationMs){stop();return}
   frame=requestAnimationFrame(tick)
  }
  frame=requestAnimationFrame(tick)
 }
 function chooseItem(id,move=true){
  const e=R.locate(get(),id)
  gate(e,'Select an item on the timeline.')
  selected=e.id
  for(const n of board.querySelectorAll('[data-item]'))n.setAttribute('aria-pressed',String(n.dataset.item===id))
  if(move)seekTo(e.startMs)
  inspector()
 }
 function refresh(id,where,message){
  savedRev===get().revisionId?unsaved=false:unsaved=enrolled()
  selected=id||'';now=clamp(Math.round(where??now),0,get().durationMs)
  pageMsg=message||'';priority=''
  mount(true);fitHead()
 }
 function modify(ops,id=selected,where=now,message='Edit applied.'){
  stop()
  const old=get()
  const res=log.change(ops)
  if(id==='new')id=R.flatten(res.snapshot).find(z=>!R.locate(old,z.id))?.id
  if(where==='selected')where=R.locate(res.snapshot,id)?.startMs??now
  refresh(id,where,message)
  return res
 }
 const NUM=(name,label,value,min=0,max=180,step=.001)=>`<label>${html(label)}<input type="number" inputmode="decimal" name="${name}" min="${min}" max="${max}" step="${step}" value="${value}" required></label>`
 const selection=(id,label,opts,chosen)=>`<label>${html(label)}<select name="${id}">${opts.map(v=>'<option '+(v===chosen?'selected':'')+'>'+html(v)+'</option>').join('')}</select></label>`
 const fieldStyle=style=>`<details class="etDetails"><summary>Text and position</summary>
  <div class="etPair">${selection('font','Typeface',['Arial','Inter','sans-serif'],style.fontFamily)}
   ${NUM('size','Size · px',style.fontSizePx,12,240,1)}
   <label>Text colour<input type="color" name="color" value="${style.color.slice(0,7)}"></label>
   ${NUM('outline','Outline · px',style.outlinePx,0,20,1)}
   ${NUM('x','Horizontal %',style.x/100,0,100,.01)}${NUM('y','Vertical %',style.y/100,0,100,.01)}
   ${selection('align','Align',['left','center','right'],style.align)}
   <label>Edge colour<input type="color" name="edge" value="${style.outlineColor.slice(0,7)}"></label>
  </div></details>`
 const placement=e=>`<div class="etPair">${NUM('x','Horizontal %',e.x/100,0,100,.01)}${NUM('y','Vertical %',e.y/100,0,100,.01)}${NUM('scale','Fit inside %',e.scale/100,5,100,.01)}${NUM('opacity','Opacity %',e.opacity/100,0,100,.01)}</div>`
 function inspector(){
  const e=current();if(!$('etTray')||!e)return
  getBtn('split').disabled=e.type!=='video-clip'
  getBtn('delete').disabled=e.type==='video-clip'&&R.catalog(get(),'video').length===1
  const video=e.type==='video-clip',fx=e.type==='sound-effect',image=e.type==='image-overlay'
  const meta=video?'Original video · '+t(source().durationMs):fx?'Cue · '+t(e.provenance.durationMs):image?'Static image':e.evidence?.status==='verified-proposal'?'Source timing verified':e.evidence?.status==='needs-review'?'Timing changed. This caption is hidden. Retype, adjust the timing or remove it.':'Text on screen'
  const reference=video?source().durationMs:fx?e.provenance.durationMs:0
  const ext=video||fx?`<span class="etTime">Duration ${t(e.endMs-e.startMs)}</span>`:NUM('end','End · s',secs(e.endMs))
  const edits=video||fx?`<div class="etPair">${NUM('in','Source in · s',secs(video?e.sourceInMs:e.assetInMs),0,secs(reference))}${NUM('out','Source out · s',secs(video?e.sourceOutMs:e.assetOutMs),0,secs(reference))}
    ${NUM('gain','Level · dB',e.gainDb,-60,0,.1)}
    ${video?selection('fit','Frame',['contain','cover'],e.fit):''}</div>`:image?placement(e):
    `<label>Text<textarea name="words" rows="2" maxlength="500" required>${html(e.text)}</textarea></label>${fieldStyle(e.style)}`
  const total=R.flatten(get())
  $('etTray').innerHTML=`<form class="etInspector" id="etChange">
   <div class="etActions"><b>${kinds[e.type]}</b><span class="etPush"></span>
   ${sym('select-prev','Previous item','back')}${sym('select-next','Next item','back')}${button('dismiss','Close inspector','close','symbol etInspect')}</div>
   <label class="etSelect">Selected item<select id="etSelect">${total.map((z,i)=>`<option value="${z.id}" ${z.id===e.id?'selected':''}>${i+1} · ${kinds[z.type]} · ${t(z.startMs)}${z.text?' · '+html(z.text.slice(0,26)):''}</option>`).join('')}</select></label>
   <small class="${e.evidence?.status==='needs-review'||e.provenance&&!e.provenance.commercialCleared?'warn':''}">${html(meta)}${e.provenance&&!e.provenance.commercialCleared?' · Review only':''}</small>
   <div class="etPair">${NUM('start','Start · s',secs(e.startMs))}${ext}</div>
   ${edits}
   <div class="etActions etFooter"><button class="strong" type="submit">Apply changes</button>${button('position','Move to head')}</div>
   <small id="etEditMsg" role="status"></small>
  </form>`
 }
 function editFields(form){
  const v=new FormData(form),s=k=>String(v.get(k)),n=k=>Number(v.get(k)),sec=k=>ms(n(k))
  const e=current(),elementId=e.id,startMs=sec('start')
  let ops
  if(e.type==='video-clip'){
   ops=[{op:'video.trim',elementId,startMs,sourceInMs:sec('in'),sourceOutMs:sec('out')},{op:'video.update',elementId,gainDb:n('gain'),fit:s('fit')}]
  }else if(e.type==='sound-effect'){
   ops={op:'sfx.update',elementId,startMs,assetInMs:sec('in'),assetOutMs:sec('out'),gainDb:n('gain')}
  }else if(e.type==='image-overlay'){
   ops={op:'image.update',elementId,startMs,endMs:sec('end'),x:Math.round(100*n('x')),y:Math.round(100*n('y')),scale:Math.round(100*n('scale')),opacity:Math.round(100*n('opacity'))}
  }else{
   const text=s('words').replace(/\s+/g,' ').trim()
   gate(text,'Add a line of text or remove this item.')
   const style={fontFamily:s('font'),fontSizePx:n('size'),color:s('color').toUpperCase()+e.style.color.slice(-2),outlineColor:s('edge').toUpperCase()+e.style.outlineColor.slice(-2),outlinePx:n('outline'),x:Math.round(n('x')*100),y:Math.round(n('y')*100),align:s('align')}
   ops={op:e.type==='caption'?'caption.update':'overlay.update',elementId,startMs,endMs:sec('end'),text,style}
  }
  modify(ops,elementId,startMs,'Updated '+kinds[e.type].toLowerCase()+'.')
 }
 function modal(title,content,form='etOther',applyText='',desc=''){
  stop()
  const d=$('etModal')
  if(d.open)d.close()
  d.innerHTML=`<div class="etActions"><h2 id="etHeading">${html(title)}</h2>${sym('cancel','Close','close')}</div>
   ${desc?'<p>'+html(desc)+'</p>':''}
   <form id="${form}">${content}<small id="etMsg" role="status"></small>${applyText?'<button class="strong" type="submit">'+html(applyText)+'</button>':''}</form>`
  d.showModal()
  d.querySelector('textarea,input:not([type=file]),select,button.strong')?.focus()
 }
 // Decode once. The strip only uses real frames already available during playback
 // or scrubbing. Thumbnails are in memory for this draft, never written to storage.
 const strip=new Map()
 function keepLocalFrame(v){
  if(!v||!v.isConnected||!enrolled()||v.readyState<2||v.seeking||!v.videoWidth||document.hidden)return
  const pos=Math.floor(v.currentTime*1000),bin=Math.floor(pos/Math.max(500,Math.ceil(source().durationMs/88)))
  if(strip.has(bin)||strip.size>=90)return
  try{
   const frame=document.createElement('canvas')
   frame.width=104;frame.height=64
   const z=Math.max(frame.width/v.videoWidth,frame.height/v.videoHeight)
   const w=v.videoWidth*z,h=v.videoHeight*z
   frame.getContext('2d',{alpha:false}).drawImage(v,(104-w)/2,(64-h)/2,w,h)
   strip.set(bin,{frame,pos})
   renderStrip()
  }catch{} // The tracks remain plain on browsers that prevent canvas reads.
 }
 function renderStrip(){
  if(!strip.size||!board||!enrolled())return
  for(const c of board.querySelectorAll('.etReel')){
   const item=R.locate(get(),c.parentElement.dataset.item)
   if(!item||!c.isConnected)continue
   const samples=Array.from(strip.values()).filter(z=>z.pos>=item.sourceInMs&&z.pos<item.sourceOutMs)
   if(!samples.length)continue
   const w=Math.max(1,Math.min(3200,Math.round(c.offsetWidth))),h=56
   c.width=w;c.height=h
   const ctx=c.getContext('2d')
   if(!ctx)continue
   const width=Math.max(1,item.endMs-item.startMs)

   const used=new Set()
   for(const {frame,pos} of samples){
    const n=Math.round((pos-item.sourceInMs)/width*Math.max(0,Math.floor(w/59)-1))
    if(used.has(n))continue
    used.add(n)
    const span=w/Math.max(1,Math.floor(w/59))
    const x=n*span
    const box=Math.min(span-1,108)
    if(box<2)continue
    const sw=Math.min(104,box*h/56)
    ctx.drawImage(frame,(104-sw)/2,0,sw,64,x,0,box,h)
   }
  }
 }
 const railLayout=matchMedia('(max-width:1059px)')
 function settlePanel(){
  const el=$('etPanel')
  if(el?.open&&!railLayout.matches)drawer(false)
 }
 railLayout.addEventListener?.('change',settlePanel)
 function drawer(show=true){
  const tray=$('etTray'),d=$('etPanel'),track=q('.etTrack')
  if(!tray||!d||!track)return
  if(!show){
   if(d.open)d.close()
   tray.classList.remove('fly')
   if(tray.parentElement===d)track.before(tray)
   return
  }
  if(!railLayout.matches)return
  stop()
  d.append(tray)
  tray.classList.add('fly')
  d.onclose=()=>{if(!d.open&&d.isConnected)drawer(false)}
  if(!d.open)d.showModal()
  d.scrollTop=0
  tray.querySelector('select')?.focus({preventScroll:true})
 }
 const fieldsRange=(start,end)=>`<div class="etPair">${NUM('start','Start · s',secs(start))}${NUM('end','End · s',secs(end))}</div>`
 function add(type){
  const p=get(),image=type==='image'
  const k=image?'overlays':type,last=Math.min(p.durationMs-1,now)
  const rows=R.catalog(p,k)
  let a=last
  for(const v of rows)if(a>=v.startMs&&a<v.endMs)a=v.endMs
  const limit=rows.find(v=>v.startMs>a)?.startMs||180000
  const b=Math.min(limit,a+2000,a>=p.durationMs?p.durationMs+2000:p.durationMs)
  const why=a!==last?'The playhead is occupied. Start at the next opening or set a new time.':'Times use the output timeline. Items on the same track cannot overlap.'
  if(k==='video'){
   return modal('Use another cut',`${NUM('start','Place at · seconds',secs(a))}
    <div class="etPair">${NUM('in','Source in · s',0,0,secs(source().durationMs))}
    ${NUM('out','Source out · s',secs(Math.min(source().durationMs,limit-a)),0,secs(source().durationMs))}</div>`,
    'etVideo','Add cut',why+' This reuses the original clip.')
  }
  if(!image&&k!=='sfx'){
   return modal(k==='captions'?'Add a caption':'Add a title',`<label>Text<textarea name="words" rows="2" maxlength="500" required></textarea></label>
    ${fieldsRange(a,b)}<small>Font, colour and position are editable after adding.</small>`,k==='captions'?'etAddCaption':'etAddOverlay','Add to timeline',why)
  }
  gate(enrolled(),'Open your own local clip to register files.')
  if(image&&p.v===R.V1){
   modal('Enable image overlays','<p>This adds a separate v1.1 revision. You can undo it to return to v1. No image will be added until you choose one.</p>','etUpgrade','Use v1.1 images')
   return
  }
  const repeat=Array.from(bank.values()).filter(v=>v.kind===(image?'logo':'cue'))
  const reuse=repeat.length?`<label>Project asset<select name="existing" id="etExisting"><option value="">Choose another file</option>${repeat.map((v,i)=>`<option value="${v.id}">${image?'Image':'Effect'} ${i+1} · ${image?v.info.width+' × '+v.info.height:t(v.info.durationMs)}</option>`).join('')}</select></label>`:''
  modal(image?'Place an image':'Add a sound effect',
   `${reuse}<div id="etImport">
   <label>${image?'Still PNG or JPEG · 6 MB max':'16-bit WAV · 30 s and 8 MB max'}<input type="file" name="asset" accept="${image?'image/png,image/jpeg':'audio/wav,audio/x-wav,audio/wave,audio/vnd.wave,.wav'}"></label>
   <label class="etCheck"><input type="checkbox" name="allowed">I can use this ${image?'image':'non-musical sound effect'} for this review.</label>
   <label class="etCheck"><input type="checkbox" name="clear">I also have commercial rights to this asset.</label></div>
   ${image?fieldsRange(a,b):NUM('start','Start · seconds',secs(a))}`,image?'etAddImage':'etAddSound','Place on timeline',why)
 }
 async function addMedia(v,startMs,image){
  const id=v.get('existing')||'',chosen=bank.get(id),rev=get().revisionId
  let item=chosen
  if(!chosen){
   const f=v.get('asset')
   gate(f?.size>0,'Choose a file or select an existing item.')
   gate(v.has('allowed'),'Confirm you have permission to use this file.')
   A.allow(bank,f)
   const hold=session
   item=await A.open(f,image?'logo':'cue',{cleared:v.has('clear')})
   if(hold!==session||get()?.revisionId!==rev){A.release(item);throw Error('Your timeline changed. Try adding the file again.')}
   bank.set(item.id,item)
  }
  try{
   const op=image?{op:'image.add',assetRef:item.id,startMs,endMs:ms(v.get('end')),x:7800,y:1800,scale:2400,opacity:10000}:
    {op:'sfx.add',assetRef:item.id,startMs,assetInMs:0,assetOutMs:item.info.durationMs,gainDb:-12}
   modify(op,'new',startMs,image?'Image placed. Adjust size and position in Inspect.':'Sound placed at −12 dB. Preview sound starts muted.')
  }catch(e){
   if(!chosen){A.release(item);bank.delete(item.id)}
   throw e
  }
 }
 function review(){
  const p=get(),{blockers,advice}=R.requirements(p)
  const items=list=>list.map(q=>'<li>'+html(q)+'</li>').join('')
  modal('Review this cut',`<p>Revision ${p.revisionNumber} · ${t(p.durationMs)}</p>
    ${blockers.length?'<h3>Fix before export</h3><ul class="warn">'+items(blockers)+'</ul>':'<p>The local timing and asset checks passed.</p>'}
    ${advice.length?'<h3>Listen back</h3><ul>'+items(advice)+'</ul>':''}
    <h3>What stays here</h3>
    <p>Watch your cut here and save a draft. AI editing and final video export require a connected render service.</p>
    <button type="button" disabled>Video export unavailable</button>
    <small>Playback uses the original file. Changes stay in this browser profile.</small>`)

 }
 function clearEditor(){
  stop()
  for(const id of ['etFilm','etSfx'])if($(id)){$(id).removeAttribute('src');$(id).load()}
  strip.clear();A.clear(bank);bank=new Map();log=null;now=0;scale=1;key=selected=savedRev=''
  itemName='My clip';unsaved=false;mute=true
 }
 async function selectSource(file){
  gate(file&&$('etOwn')?.checked,'Confirm permission before choosing a local clip.')
  const a=$('etHas')?.value
  gate(['yes','no'].includes(a),'Confirm the source audio status first.')
  const rev=session
  note('Checking the selected file on this device…')
  const entry=await A.open(file,'source',{hasAudio:a==='yes'})
  try{
   gate(rev===session,'Open the file again to start this review.')
   const project=R.build(entry.info,schemas)
   clearEditor();bank.set(entry.id,entry)
   log=R.journal(project,schemas,k=>bank.get(k)?.info)
   itemName='Untitled cut'
   refresh(null,0,'Source checked. Choose a track or split at the playhead.')
  }catch(e){A.release(entry);throw e}
 }
 function openProject(data){
  clearEditor()
  log=data.log;bank=data.bank;itemName=data.meta.title;savedRev=data.meta.rev
  refresh(null,0,'Draft reopened. Media and revision history were verified.')
 }
 async function showRows(){
  const stamp=session
  try{
   const a=await A.list()
   if(session!==stamp||!$('etRows'))return
   localRows=a.filter(v=>R.token(v.id)&&typeof v.title==='string'&&Number.isSafeInteger(v.bytes)&&Number.isSafeInteger(v.updated)).sort((a,b)=>b.updated-a.updated)
   $('etRows').innerHTML=localRows.length?localRows.map(({id,title,updated,bytes})=>`<div class="etEntry">
    <button type="button" data-do="open-${id}"><b>${html(title)}</b>
     <small>${new Date(updated).toLocaleDateString()} · ${Math.max(.01,bytes/1048576).toFixed(2)} MB</small></button>
     ${sym('erase-'+id,'Remove '+title+' from local storage','bin')}</div>`).join(''):'<small>No saved drafts in this browser yet.</small>'
  }catch{if(stamp===session)text('etRows','Local drafts are unavailable here. Keep the page open while editing.')}
 }
 async function runForm(form){
  const v=new FormData(form)
  const startMs=ms(v.get('start')),endMs=ms(v.get('end'))
  const hold=session
  switch(form.getAttribute('id')){
   case 'etChange':return editFields(form)
   case 'etAddImage':case 'etAddSound':return addMedia(v,startMs,form.getAttribute('id')==='etAddImage')
   case 'etAddCaption':case 'etAddOverlay':{
    const text=String(v.get('words')).replace(/\s+/g,' ').trim()
    gate(text,'Enter visible text.')
    const op=form.getAttribute('id')==='etAddCaption'?'caption.add':'overlay.add'
    return modify({op,text,startMs,endMs},'new',startMs,'Added to the timeline. Use Inspect for style and placement.')
   }
   case 'etVideo':return modify({op:'video.add',mediaRef:source().mediaRef,startMs,sourceInMs:ms(v.get('in')),sourceOutMs:ms(v.get('out'))},'new',startMs,'Added a cut from the same source.')
   case 'etUpgrade':modify({op:'project.upgrade-image-overlays'},selected,now,'Enabled v1.1 images. Undo returns the project to v1.');add('image');return
   case 'etSave':{
    gate(enrolled()&&v.has('keep'),'Confirm saving the originals and edit history to this browser.')
    const saved=await A.save(String(v.get('name')),log,bank,savedRev)
    if(get()?.projectId!==saved.id)return
    itemName=saved.title;savedRev=saved.rev
    if(hold===session)refresh(selected,now,'Saved on this device. No files were uploaded.')
    return
   }
   case 'etForget':{
    const id=v.get('draftId')
    gate(localRows.some(x=>x.id===id),'Choose a saved draft.')
    await A.erase(id,localRows.find(v=>v.id===id)?.rev)
    if(hold===session){$('etModal').close();note('Local draft and its saved media removed. Original files are untouched.');await showRows()}
    return
   }
   case 'etLeave':clearEditor();pageMsg='';priority='';mount(true);return
   case 'etOther':return
  }
 }
 function commit(e){
  e.preventDefault()
  if(!e.target.getAttribute('id')||busy)return
  attempt(()=>runForm(e.target))
 }
 async function attempt(fn){
  if(busy)return
  busy=true
  const origin=board
  const m=$('etModal')
  origin?.setAttribute('aria-busy','true')
  try{await fn()}catch(e){
   if(origin===board){err(e);text('etEditMsg',pageMsg)}
  }finally{
   origin?.removeAttribute('aria-busy')
   busy=false
  }
 }
 function listen(e){
  const node=e.target
  if(node.id==='etSeek'&&e.type==='input'){seekTo(+node.value);return}
  if(e.type!=='change')return
  if(node.id==='etExisting')$('etImport').hidden=!!node.value
  if(node.id==='etSelect'){chooseItem(node.value);$('etSelect').focus({preventScroll:true})}
  if(node.id==='etFile'&&node.files.length){
   const f=node.files[0];node.value=''
   attempt(()=>selectSource(f))
  }
 }
 function runAction(op){
  const p=get(),e=current()
  if(op.startsWith('add-')){add(op.slice(4));return}
  if(op.startsWith('open-')){
   const trigger=session
   note('Checking saved revisions and local media…')
   return A.restore(op.slice(5),schemas).then(data=>{
    if(trigger!==session){A.clear(data.bank);return}
    openProject(data)
   })
  }
  if(op.startsWith('erase-')){
   const row=localRows.find(v=>v.id===op.slice(6))
   gate(row,'The draft no longer exists.')
   return modal('Remove draft?',`<input type="hidden" name="draftId" value="${row.id}"><p>Remove “${html(row.title)}”, its history and media from this browser? The original files stay on disk.</p>`,'etForget','Remove local draft')
  }
  switch(op){
   case 'cancel':$('etModal')?.close();break
   case 'capture':return select53(19)
   case 'chat':return dialogue140.open('editor')
   case 'notes':legacy=true;render();break
   case 'library':
    if(enrolled()&&unsaved)return modal('Discard open changes?','<p>Returning to Projects will drop edits since the last save. Cancel to save your draft first.</p>','etLeave','Discard open changes')
    clearEditor();priority=pageMsg='';mount(true);break
   case 'pick':
    gate($('etOwn').checked,'Confirm your permission to use the clip first.')
    gate($('etHas').value,'Choose whether your source includes sound.')
    $('etFile').click();break
   case 'save':
    return modal('Save here',`<label>Draft name<input type="text" name="name" value="${html(itemName)}" maxlength="64" required></label>
     <label class="etCheck"><input type="checkbox" name="keep">Save my selected media, undo history and edits in this browser profile.</label>
     <p>Anyone using this profile can open the draft. Browser storage can be cleared. Originals stay unchanged.</p>`,'etSave','Save draft')
   case 'undo':case 'redo':
    return modify({op:'project.'+op},selected,now,op==='undo'?'Restored the previous edit.':'Applied the edit again.')
   case 'delete':
    return modify({op:'element.remove',elementId:e.id},null,e.startMs,'Removed this item. Select Undo to restore it.')
   case 'position':return modify({op:'element.move',elementId:e.id,startMs:now},e.id,now,'Item moved to the playhead.')
   case 'split':{
    gate(e?.type==='video-clip','Select a video item first.')
    return modify({op:'video.split',elementId:e.id,atMs:now},'new',now,'Split at '+t(now)+'. The right cut is selected.')
   }
   case 'review':return review()
   case 'play':begin();break
   case 'sound':
    mute=!mute
    getBtn('sound').setAttribute('aria-label',mute?'Enable preview sound':'Mute preview')
    getBtn('sound').setAttribute('title',getBtn('sound').getAttribute('aria-label'))
    getBtn('sound').innerHTML=svg(mute?'silent':'sound')
    repaint(false);break
   case 'enlarge':case 'shrink':
    scale=clamp(scale*(op==='enlarge'?2:.5),1,16);drawLanes();fitHead(true);break
   case 'wide':wideView();break
   case 'inspect':drawer();break
   case 'dismiss':drawer(false);getBtn('inspect').focus();break
   case 'previous':case 'next':{
    const starts=[...new Set([0,...R.catalog(p,'video').map(x=>x.startMs),p.durationMs])].sort((a,b)=>a-b)
    seekTo(op==='previous'?starts.filter(v=>v<now-1).at(-1)??0:starts.find(v=>v>now+1)??p.durationMs)
    break
   }
   case 'select-prev':case 'select-next':{
    const all=R.flatten(p)
    chooseItem(all[(all.indexOf(e)+(op==='select-prev'?-1:1)+all.length)%all.length].id)
    getBtn(op)?.focus();break
   }
  }
 }
 function act(e){
  const btn=e.target.closest('button')
  if(!btn||!board?.contains(btn)||busy||btn.disabled)return
  if(btn.dataset.item){
   if(e.detail&&performance.now()<skipClick)return
   chooseItem(btn.dataset.item);return
  }
  if(btn.dataset.do)attempt(()=>runAction(btn.dataset.do))
 }
 function shortcut(e){
  if(!board?.isConnected||!get()||busy||document.querySelector('dialog[open]')||e.isComposing||e.defaultPrevented||e.altKey)return
  const target=e.target
  if(target.closest('input,select,textarea,[contenteditable],.etLegacy149')||(target.closest('button')&&e.code==='Space'))return
  const key=e.key.toLowerCase()
  if(key==='escape'){drawer(false);return}
  const ctrl=e.metaKey||e.ctrlKey
  if(!ctrl&&['arrowright','arrowleft'].includes(key)){
   e.preventDefault();seekTo(now+(key==='arrowleft'?-1:1)*(e.shiftKey?1000:100));return
  }
  const op=ctrl?(key==='z'?(e.shiftKey?'redo':'undo'):key==='y'?'redo':''):
   e.code==='Space'?'play':key==='s'?'split':key==='delete'?'delete':key==='+'?'enlarge':key==='-'?'shrink':''
  if(op&&getBtn(op)&&!getBtn(op).disabled){e.preventDefault();attempt(()=>runAction(op))}
 }
 window.addEventListener('gxpage',()=>mount())
 window.addEventListener('pagehide',stop)
 window.addEventListener('beforeunload',e=>{if(unsaved){e.preventDefault();e.returnValue=''}})
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 document.addEventListener('click',e=>{if(e.target.closest('.etLegacy149 [data-do="return"]')){legacy=false;render()}})
 document.addEventListener('keydown',shortcut)
 // Accept only locally validated source handles. A file cut is a reversible
 // source-range edit. The editor owns the handle after the hand-off.
 function takeCut(entry,from,to){
  gate(!busy&&!unsaved,'Save your open draft or discard its changes in GIX Edit before clipping another file.')
  gate(entry?.kind==='source'&&entry.blob instanceof Blob&&entry.url.startsWith('blob:')&&Number.isSafeInteger(from)&&from>=0&&Number.isSafeInteger(to)&&to>from&&to<=entry.info.durationMs,'Choose a valid span in this recording.')
  const draft=R.build(entry.info,schemas),clip=draft.tracks[0].elements[0].id
  const next=R.journal(draft,schemas,k=>bank.get(k)?.info)
  if(from||to!==entry.info.durationMs)next.change({op:'video.trim',elementId:clip,startMs:0,sourceInMs:from,sourceOutMs:to})
  clearEditor();legacy=false;bank.set(entry.id,entry);log=next
  itemName='Clip · '+secs(to-from)+'s'
  refresh(clip,0,'From '+t(from)+' to '+t(to)+' in your original recording. Adjust the trim or save this draft.')
  select53(6)
 }
 return {page,takeCut}
})()
