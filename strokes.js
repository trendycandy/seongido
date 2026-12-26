const strokeColors=['#f6ce85','#94e4dd','#eca3a8','#b9b9ff','#badf96']
const strokeColor=k=>strokeColors[k%strokeColors.length]
function drawStrokes(){
 const xy=i=>[i%29*100+50,Math.floor(i/29)*100+50]
 $('threads').innerHTML=strokes.map((a,k)=>{
   const [x,y]=xy(a[0]),color=strokeColor(k)
   return '<polyline points="'+a.map(xy).join(' ')+'" stroke="'+color+'" stroke-width="11" opacity=".47" fill="none"/><circle cx="'+(x-34)+'" cy="'+(y-34)+'" r="16" fill="'+color+'" stroke="#16223a" stroke-width="4"/>'
 }).join('')
}
function clearStart(){
 if(startCell!==null)cells[startCell].classList.remove('strokeStart')
 startCell=null
}
function exitStrokes(){
 clearStart()
 strokes=null
 document.body.classList.remove('composing')
 $('strokeMode').setAttribute('aria-pressed','false')
 $('strokeMode').textContent='여러 획 조합'
}
window.exitStrokes=exitStrokes
function commitStrokes(){
 clearStart()
 path=strokes.flat()
 update()
}
function pickStroke(i){
 if(startCell===null){
   startCell=i
   cells[i].classList.add('strokeStart')
   $('strokeMsg').textContent=(strokes.length+1)+'획 · '+C[i]+'에서 가로·세로·대각선 끝점을 찍으세요.'
   $('strokeUndo').disabled=false
   $('strokeUndo').textContent='시작점 취소'
   $('hint').textContent='시작점 '+pos(i)
   return
 }
 const x=Math.abs(i%29-startCell%29),y=Math.abs(Math.floor(i/29)-Math.floor(startCell/29))
 if(x&&y&&x!==y){
   $('strokeMsg').textContent='시작점 '+C[startCell]+'과 같은 가로·세로·대각선 위에서 다시 골라 주세요.'
   return
 }
 const n=Math.max(x,y)
 strokes.push(n?line(startCell,(i-startCell)/n,n+1):[i])
 commitStrokes()
}
function renderStrokes(){
 const total=strokes.length
 $('strokeMsg').textContent=total?total+'획 완성 · 다음 획의 시작점을 찍으세요.':'첫 획의 시작점을 찍으세요.'
 $('hint').textContent=total+'획 · '+path.length+'자'
 $('status').textContent=total+'획 · '+path.length+'자　각 획을 한 행으로 읽습니다.'
 $('strokeUndo').disabled=!total
 $('strokeUndo').textContent='마지막 획 취소'
 strokes.forEach((a,k)=>{
   appendReading(a)
   const v=$('output').lastElementChild,bar=document.createElement('div')
   v.style.setProperty('--stroke',strokeColor(k))
   bar.className='strokeRow'
   function add(label,title,fn,disabled=false){
     const b=document.createElement('button')
     b.textContent=label
     b.setAttribute('aria-label',(k+1)+'획 '+title)
     b.disabled=disabled
     b.onclick=fn
     bar.append(b)
     return b
   }
   const focus=add((k+1)+'획 · '+a.length+'자','위치 보기',()=>{
     const on=focus.getAttribute('aria-pressed')!=='true'
     $('output').querySelectorAll('.strokeRow button[aria-pressed]').forEach(b=>b.setAttribute('aria-pressed','false'))
     focus.setAttribute('aria-pressed',on)
     paint(on?a:[])
     if(on)cells[a[0]].scrollIntoView({block:'nearest',inline:'nearest'})
   })
   focus.setAttribute('aria-pressed','false')
   function shift(d){strokes.splice(k+d,0,...strokes.splice(k,1));commitStrokes()}
   add('↑','위로',()=>shift(-1),!k)
   add('↓','아래로',()=>shift(1),k===total-1)
   add('뒤집기','방향 뒤집기',()=>{a.reverse();commitStrokes()},a.length===1)
   add('삭제','삭제',()=>{strokes.splice(k,1);commitStrokes()})
   v.prepend(bar)
 })
}
$('strokeMode').onclick=()=>{
 toggle(false)
 if(strokes){exitStrokes();update();return}
 if($('oneCell').getAttribute('aria-pressed')==='true')$('oneCell').click()
 strokes=path.length?[path.slice()]:[]
 document.body.classList.add('composing')
 $('strokeMode').setAttribute('aria-pressed','true')
 $('strokeMode').textContent='여러 획 조합 ✓'
 update()
}
$('strokeUndo').onclick=()=>{
 if(startCell===null)strokes.pop()
 commitStrokes()
}
$('reset').onclick=()=>{
 if(!strokes)return resetView()
 toggle(false);strokes=[];commitStrokes()
}
