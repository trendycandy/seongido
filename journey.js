;(()=>{
const chapters=['바깥 테두리','바깥 뜰','중간 지대','안쪽 사각형','중심부','시인의 서명']
const num=n=>n.toLocaleString('ko-KR')
const radius=i=>Math.max(Math.abs(i%29-14),Math.abs(Math.floor(i/29)-14))
const signature={p:sealPath,s:-1,n:0,chapter:5}
function catalogue(){
 const list=[]
 sets.forEach(([,arr],s)=>{
   arr.forEach((p,n)=>{
     const r=p.reduce((v,i)=>v+radius(i),0)/p.length
     list.push({s,n,p,r,chapter:r>=14?0:r>=11?1:r>=8?2:r>=4?3:4})
   })
 })
 list.sort((a,b)=>b.r-a.r||(a.s===6?-1:0)-(b.s===6?-1:0)||a.s-b.s||a.n-b.n)
 return list.concat(signature)
}
const j=id=>document.getElementById('j'+id)
const root=$('journey'),tab=$('journeyTab')
const board=Array.from(C,(c,i)=>{
 const e=document.createElement('span')
 e.textContent=c
 e.className=radius(i)<=1?'core':(i%29%7===0||Math.floor(i/29)%7===0)?'ridge':''
 j('Grid').append(e)
 return e
})
const read=k=>{try{return JSON.parse(localStorage.getItem('journey-v1-'+k))}catch{return null}}
const save=(k,v)=>{try{localStorage.setItem('journey-v1-'+k,JSON.stringify(v))}catch{}}
let list,at=0,step=0,running=false,timer,lines=[],current,activeLine,finished=false,ms=0
const savePlace=()=>{if(list)save('pos1',[at,step,finished])}
const point=i=>[i%29*10+5,Math.floor(i/29)*10+5]
function displayLine(l){
 activeLine=l
 j('Hanja').classList.toggle('long',l.a.length>8)
 j('Hanja').replaceChildren(...l.a.map((i,k)=>{
   const b=document.createElement('button')
   b.textContent=C[i];b.title=dict[C[i]]
   b.onclick=()=>{pause();seek(at,l.start+k)}
   return b
 }))
 j('Sound').textContent=txt(l.a,K)
 j('Type').textContent=l.kind
 j('Meaning').textContent=l.text
}
function light(){
 const p=current.p,i=p[step],last=p[step-1]
 if(step){
   board[last].classList.remove('lit')
   board[last].classList.add('passed')
   const [x,y]=point(last),[u,v]=point(i)
   if(Math.max(Math.abs(x-u),Math.abs(y-v))<=10){
     const seg=document.createElementNS('http://www.w3.org/2000/svg','line')
     Object.entries({x1:x,y1:y,x2:u,y2:v,stroke:'#ffdb86','stroke-width':'.8',opacity:'.43'}).forEach(([key,val])=>seg.setAttribute(key,val))
     j('Thread').append(seg)
   }
 }
 board[i].classList.add('lit')
 const l=lines.find(l=>step<l.start+l.a.length)
 if(activeLine!==l)displayLine(l)
 ;[...j('Hanja').children].forEach((b,k)=>b.className=k<step-l.start?'done':k===step-l.start?'now':'')
 j('Word').textContent=C[i]+'　'+dict[C[i]]+'　·　'+pos(i)
 j('Count').textContent=(step+1)+' / '+p.length+'자'
}
function seek(k,offset=0){
 if(current)current.p.forEach(i=>board[i].classList.remove('lit','passed'))
 j('Thread').replaceChildren()
 finished=false;at=k;current=list[at]
 const {s,n,p,chapter}=current
 j('Frame').classList.toggle('sealed',s===-1)
 j('Chapter').textContent='✦　'+chapters[chapter]
 j('Index').textContent=s<0?'마지막 장':num(at+1)+' / '+num(list.length-1)+' 경로'
 j('Range').value=at
 j('Range').setAttribute('aria-valuetext',j('Index').textContent)
 j('Jump').value=chapter
 j('Prev').disabled=!at
 j('Next').disabled=s<0
 j('Detail').disabled=s<0
 j('Source').textContent=s<0?'중앙 3 × 3 · 心 둘레':sets[s][0]+' · '+num(n+1)+'번'
 if(s<0){
   lines=[{a:p,kind:'서명 풀이',text:'선기도, 시평 출신 소씨의 시.'}]
 }else{
   lines=entryGuide(s,n,p).lines
   for(const l of lines){
     if(l.kind==='어휘로 읽기'&&l.text.startsWith('‘')&&!anchors(txt(l.a)).length)l.text=l.plain
   }
 }
 let start=0
 for(const l of lines){l.start=start;start+=l.a.length}
 offset=Math.min(offset,p.length-1)
 for(step=0;step<offset;step++)board[p[step]].classList.add('passed')
 light()
 savePlace()
 controls()
}
function controls(){
 j('Play').textContent=running?'Ⅱ 일시정지':finished?'↻ 다시 보기':at||step?'▶ 계속 보기':'▶ 재생'
}
function pause(){running=false;clearTimeout(timer);controls();savePlace()}
function finish(){
 finished=true
 board[sealPath.at(-1)].classList.remove('lit')
 board[sealPath.at(-1)].classList.add('passed')
 j('Type').textContent='마지막 여덟 글자'
 j('Hanja').textContent='璇璣圖 始平 蘇氏 詩'
 j('Sound').textContent='선기도　시평　소씨　시'
 j('Word').textContent='心　마음 심　·　15행 15열'
 j('Chapter').textContent='✦　여정의 끝'
 pause()
}
function schedule(){
 clearTimeout(timer)
 if(!running)return
 const end=step===activeLine.start+activeLine.a.length-1
 const duration=current.s<0?900+([2,4,6,7].includes(step)?1150:0):(460+(end?1850:0)+(step===current.p.length-1?550:0))/Number(j('Speed').value)
 timer=setTimeout(()=>{
   if(!running)return
   if(step+1<current.p.length){step++;light()}
   else if(at+1<list.length)seek(at+1)
   else return finish()
   schedule()
 },duration)
}
function play(){if(finished)seek(0);running=true;controls();schedule()}
function timeLabel(){
 const mins=Math.ceil((ms/Number(j('Speed').value)+11800)/60000)
 j('Time').textContent='전체 약 '+Math.floor(mins/60)+'시간 '+mins%60+'분 · 이 기기에서 이어보기'
}
function setup(){
 list=catalogue()
 j('Total').textContent='자료실 전체 '+num(list.length-1)+'개'
 j('Range').max=list.length-1
 j('Jump').replaceChildren(...chapters.map((name,i)=>new Option(name,i)))
 ms=0
 for(const {s,n,p} of list.slice(0,-1)){
   const w=s===5?4:s===6?[7,7,13,6,11][n]:7
   ms+=460*p.length+Math.ceil(p.length/w)*1850+550
 }
 const v=read('pos1')
 if(Array.isArray(v)&&list[v[0]]&&Number.isInteger(v[1])&&v[1]>=0){
   seek(v[0],v[1]);if(v[2]&&current.s===-1)finish()
 }else seek(0)
 timeLabel()
}
if([.5,1,2,5,10,20].includes(read('speed')))j('Speed').value=read('speed')
j('Speed').onchange=()=>{save('speed',+j('Speed').value);timeLabel();schedule()}
j('Play').onclick=()=>running?pause():play()
function move(k){seek(k);schedule()}
j('Next').onclick=()=>move(at+1)
j('Prev').onclick=()=>move(at-1)
j('Range').oninput=e=>{pause();seek(+e.target.value)}
j('Jump').onchange=e=>move(list.findIndex(x=>x.chapter===+e.target.value))
j('Home').onclick=()=>{seek(0);play()}
j('Final').onclick=()=>{seek(list.length-1);play()}
let previous
function leave(){
 if(root.hidden)return
 pause();root.hidden=true;document.body.classList.remove('inJourney')
 tab.classList.remove('on');previous?.classList.add('on')
}
j('Detail').onclick=()=>{leave();openEntry(current.s,current.n)}
tab.onclick=()=>{
 if(!root.hidden)return
 stop()
 previous=document.querySelector('nav .on')
 previous?.classList.remove('on')
 tab.classList.add('on')
 root.hidden=false;document.body.classList.add('inJourney')
 if(!list)setup()
 if(!finished)play()
}
document.querySelector('nav').addEventListener('click',e=>{
 if(e.target===tab||root.hidden)return
 if(e.target.id==='library'||!e.target.id)pause()
 else leave()
},true)
document.addEventListener('click',e=>{
 if(!root.hidden&&e.target.closest('#info [data-poem],#methodGo,#results button'))leave()
},true)
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running)pause()})
window.addEventListener('pagehide',()=>{if(list)pause()})
})()
