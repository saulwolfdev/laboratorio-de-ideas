document.addEventListener("DOMContentLoaded",()=>{
 const $=s=>document.querySelector(s)
 const all=s=>[...document.querySelectorAll(s)]
 const prefix='norte:historial:1:'
 const memory=new Map()
 let temporal=false
 function read(k){
   try{return JSON.parse(localStorage.getItem(prefix+k))||{}}catch{return memory.get(k)||{}}
 }
 function write(k,v){
   memory.set(k,v)
   try{localStorage.setItem(prefix+k,JSON.stringify(v))}catch{temporal=true}
 }
 const first=n=>n===1?1:n===2?7:11+(n-3)*3
 function tracks(n){
   if(n>27)return ['v'+n]
   return Array.from({length:first(n+1)-first(n)},(_,i)=>'s'+(first(n)+i))
 }
 const chapter=i=>i<=6?1:i<=10?2:3+Math.floor((i-11)/3)
 function stats(n){
   const parts=tracks(n).map(k=>read(k))
   const count=Math.min(...parts.map(p=>p.count||0))
   const done=parts.filter(p=>p.count>count).length
   const partial=parts.some(p=>p.ranges?.length)
   const seen=!!read('c'+n).seen
   const text=[seen?'✓ Visto':'Texto sin abrir',count===1?'1 escucha completa':count+' escuchas completas']
   if(done||partial)text.push(parts.length===1?'En curso':done+'/'+parts.length+' partes listas'+(partial?' · En curso':''))
   return {seen,count,label:text.join(' · ')}
 }
 const widgets=[],vols=[]
 function add(parent,n,k,live=false){
   const node=document.createElement('div')
   node.className='historia'
   if(live)node.setAttribute('role','status')
   parent.append(node)
   widgets.push({node,n,k})
   return node
 }
 for(const a of all('a.row[href*="#capitulo-"],.v3index a[data-abrir]')){
   const n=Number(a.hash.split('-')[1])
   add(a.querySelector('div,span')||a,n)
 }
 all('#sessions a.row').forEach((a,i)=>add(a.querySelector('strong'),chapter(i+1),'s'+(i+1)))
 all('h3.vol').forEach((h,i)=>{
   const el=document.createElement('div')
   el.className='resumen-vol'
   const meter=document.createElement('progress')
   const label=document.createTextNode('')
   el.append(label,meter)
   h.after(el)
   vols.push({label,meter,start:[1,13,28][i],end:[12,27,70][i]})
 })
 const heads=all('main h1[id^="c"]').filter(h=>/^c\d+-/.test(h.id))
 const num=h=>Number(h.id.match(/^c(\d+)/)[1])
 heads.forEach(h=>{const box=document.createElement('div');h.after(box);add(box,num(h))})
 const player=$('#narracion')||$('#voz3')
 const live=player?document.createElement('div'):null
 if(player){live.className='historia';live.setAttribute('role','status');player.before(live)}
 const sessionInfo=k=>{
   const r=read(k)
   return 'Esta pista · '+(r.count||0)+' '+(r.count===1?'vez':'veces')+(r.ranges?.length?' · En curso':'')
 }
 const current=()=>player?.id==='voz3'?Number($('#selector3').value):/^#sesion-\d+$/.test(location.hash)?chapter(Number(location.hash.slice(8))):0
 function refresh(){
   const cache=new Map()
   const stat=n=>{if(!cache.has(n))cache.set(n,stats(n));return cache.get(n)}
   for(const {node,n,k} of widgets){
     const s=stat(n)
     node.textContent=k?sessionInfo(k):s.label
     node.toggleAttribute('data-activo',!!(k?read(k).count:s.seen||s.count))
   }
   for(const {start,end,label,meter} of vols){
     let vistos=0,esc=0,total=0
     for(let i=start;i<=end;i++){const s=stat(i);vistos+=Number(s.seen);esc+=Number(s.count>0);total+=Number(s.seen||s.count>0)}
     meter.max=end-start+1;meter.value=total
     label.data='Avance · '+total+' de '+meter.max+' capítulos · Vistos '+vistos+' · Escuchados completos '+esc
     meter.setAttribute('aria-label',label.data)
   }
   if(live){
     const n=current()
     if(n>0&&n<=70){
       const extra=n<28?' · '+sessionInfo('s'+Number(location.hash.slice(8))):''
       const t='Cap. '+n+' · '+stat(n).label+extra
       if(live.textContent!==t)live.textContent=t
     }
   }
   if(temporal&&!$('#avisoLocal')){
     const aviso=document.createElement('p');aviso.id='avisoLocal'
     aviso.textContent='No se pudo guardar el historial en este navegador.'
     document.querySelector('main')?.prepend(aviso)
   }
 }
 function visto(n){
   if(n>0&&n<=70&&!read('c'+n).seen){write('c'+n,{seen:true});refresh()}
 }
 if(heads.length){
   let timeout
   function marcar(){
     const h=heads.filter(h=>h.getBoundingClientRect().top<innerHeight*.55).at(-1)
     if(h&&document.visibilityState!=='hidden')visto(num(h))
   }
   function scroll(){clearTimeout(timeout);timeout=setTimeout(marcar,650)}
   addEventListener('scroll',scroll,{passive:true})
   addEventListener('load',scroll)
   addEventListener('hashchange',scroll)
   document.addEventListener('visibilitychange',scroll)
 }
 if($('#selector3')){
   const mark=()=>visto(Number($('#selector3').value))
   addEventListener('load',()=>{if(/^#capitulo-\d+$/.test(location.hash))mark();refresh()})
   addEventListener('hashchange',()=>{if(/^#capitulo-\d+$/.test(location.hash))mark()})
   document.addEventListener('click',e=>{if(e.target.closest('[data-abrir],#ant3,#sig3'))mark()})
   $('#selector3').addEventListener('change',()=>queueMicrotask(mark))
   const watch=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting&&document.visibilityState==='visible')visto(num(e.target.parentElement))})
   all('.v3chapter > h2').forEach(h=>watch.observe(h))
 }
 function track(audio,id){
   let completed=false, last=0, start=null
   function save(final=false){
     const k=id()
     if(!k||completed||start===null||audio.seeking||!Number.isFinite(audio.duration)||audio.duration<=0||!audio.played.length)return
     const data=read(k), intervals=data.ranges||[]
     const previous=!!intervals.length
     for(let i=0;i<audio.played.length;i++){
       const from=Math.max(start,audio.played.start(i))
       const to=Math.min(audio.currentTime,audio.played.end(i))
       if(to>from)intervals.push([from,to])
     }
     start=audio.currentTime
     intervals.sort((a,b)=>a[0]-b[0])
     const merged=[]
     for(const [a,b] of intervals){
       const tail=merged.at(-1)
       if(tail&&a<=tail[1]+.05)tail[1]=Math.max(tail[1],b)
       else merged.push([a,b])
     }
     const seconds=merged.reduce((s,[a,b])=>s+b-a,0)
     if(final&&seconds>=audio.duration*.95){
       data.count=(data.count||0)+1
       data.ranges=[]
     }else data.ranges=merged
     completed=final
     write(k,data)
     if(!previous||final)refresh()
   }
   audio.addEventListener('loadstart',()=>{completed=false;start=null;last=0;refresh()})
   audio.addEventListener('play',()=>{completed=false;start=audio.currentTime;refresh()})
   audio.addEventListener('seeking',()=>{start=null})
   audio.addEventListener('seeked',()=>{start=audio.currentTime})
   audio.addEventListener('playing',()=>{if(start===null)start=audio.currentTime})
   audio.addEventListener('timeupdate',()=>{if(Date.now()-last>1500){last=Date.now();save()}})
   audio.addEventListener('pause',()=>save())
   audio.addEventListener('ended',()=>save(true),true)
   addEventListener('pagehide',()=>save())
   document.addEventListener('visibilitychange',()=>{if(document.hidden)save()})
 }
 if(player)track(player,()=>{
   const m=player.src.match(/\/(audio|audio-iii)\/(\d+)\.mp3/)
   return m?(m[1]==='audio'?'s':'v')+Number(m[2]):null
 })
 all('.profundizar section audio').forEach(a=>{
   const k=a.closest('section').id
   const h=document.createElement('div');a.before(h);add(h,0,k,true)
   track(a,()=>k)
 })
 addEventListener('storage',refresh)
 addEventListener('pageshow',refresh)
 refresh()
})
