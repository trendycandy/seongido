const regions=[['전체 격자',0,0,29,29]]
for(const [row,y,h] of [['상단',1,6],['중앙',8,13],['하단',22,6]])
 for(const [col,x,w] of [['왼쪽',1,6],['가운데',8,13],['오른쪽',22,6]])regions.push([row+' '+col,y,x,h,w])
regions.push(['윗변',0,0,1,29],['오른쪽 변',0,28,29,1],['아랫변',28,0,1,29],['왼쪽 변',0,0,29,1])
regions.forEach(([name,y,x,h,w],i)=>$('zone').add(new Option(name+' · '+h+'×'+w,i)))
const vectors=[[0,1,'→','오른쪽'],[0,-1,'←','왼쪽'],[1,0,'↓','아래'],[-1,0,'↑','위'],[1,1,'↘','오른쪽 아래'],[-1,-1,'↖','왼쪽 위'],[1,-1,'↙','왼쪽 아래'],[-1,1,'↗','오른쪽 위']]
let direction=0,rays=[],cur=0
window.linearMode=false
function drawPath(mark=[]){
 if(!free&&idx===0)document.querySelectorAll('#mini button').forEach(b=>b.classList.toggle('lit',mark.includes(+b.dataset.cell)))
 if(strokes){drawStrokes();return}
 const linear=window.linearMode
 let p=path
 if(p.length>180)p=p.slice(-180)
 const point=i=>[i%29*100+50,Math.floor(i/29)*100+50]
 let html=''
 if(p.length){
 let curve=p.map((v,i)=>{const [x,y]=point(v);if(!i)return 'M'+x+' '+y
 const [u,w]=point(p[i-1]);return (Math.abs(u-x)>100||Math.abs(w-y)>100?'M':'L')+x+' '+y}).join(' ')
 html='<path d="'+curve+'" stroke="#ffdc8d" stroke-width="8" opacity=".20" fill="none"/>'
 const starts=free?[p[0]]:groups().map(a=>a[0])
 for(let v of new Set(starts.concat(p.at(-1),mark.slice(-1)))){
 let [x,y]=point(v);html+='<path transform="translate('+(x+36)+' '+(y-37)+')" fill="#fff1bd" stroke="#735029" stroke-width="2" d="M0 -22L5 -5 20 0 5 5 0 22 -5 5 -20 0 -5 -5Z"/>'
 }
 }
 $('threads').innerHTML=html
}
window.drawPath=drawPath
function leaveLinear(){
 window.linearMode=false;document.body.classList.remove('linear')
 $('linear').classList.add('hidden');$('straight').classList.remove('on')
 $('linHead').replaceChildren();cells.forEach(c=>c.classList.remove('zoneCell'))
}
window.leaveLinear=leaveLinear
function pos(i){return (Math.floor(i/29)+1)+'행 '+(i%29+1)+'열'}
function selectRay(i){
 stop();origin=null;cur=i;path=rays[i].slice();$('track').selectedIndex=i
 $('size').value=([7,6,5,4,3].find(n=>path.length%n===0)||7)+'언'
 update();redrawLine()
}
function redrawLine(){
 const [name,y,x,h,w]=regions[+$('zone').value],first=path[0],last=path.at(-1)
 $('coord').textContent=pos(first)+' '+vectors[direction][2]+' '+pos(last)+'　·　'+path.length+'자'
 $('hint').textContent='격자에서 읽을 줄을 짚어 보세요.'
 $('linHead').innerHTML='<img src="orbit.svg" style="width:100%;max-height:135px" alt=""><div class=tag>구역별 직선　'+vectors[direction][2]+'</div><h1>'+name+'</h1><p>문장으로 읽기 어려운 줄은 시어의 흐름으로 풀었습니다. 화살표는 읽는 순서이며, 아래 낱말은 대표 뜻입니다.</p>'
 renderStraight()
}
function changeDir(d,target){
 const [,y,x,h,w]=regions[+$('zone').value]
 if(w===1)d=d===3?3:2
 if(h===1)d=d===1?1:0
 direction=d
 const [dy,dx]=vectors[d],contains=(r,c)=>r>=y&&r<y+h&&c>=x&&c<x+w
 rays=[]
 for(let r=y;r<y+h;r++)for(let c=x;c<x+w;c++){
 if(contains(r-dy,c-dx))continue
 let a=[]
 for(let u=r,v=c;contains(u,v);u+=dy,v+=dx)a.push(29*u+v)
 if(a.length>=3)rays.push(a)
 }
 rays.sort((a,b)=>dy&&dx?Math.min(a[0],a.at(-1))-Math.min(b[0],b.at(-1)):a[0]-b[0])
 if(+$('zone').value>=10){
 const whole=rays[0]
 rays=[whole.slice(0,28),whole.slice(1),whole]
}
Array.from($('dirs').children).forEach((b,i)=>{b.classList.toggle('on',d===i);b.disabled=(w===1&&vectors[i][1]!==0)||(h===1&&vectors[i][0]!==0);b.setAttribute('aria-pressed',String(d===i))})
 $('track').replaceChildren()
 rays.forEach((a,i)=>$('track').add(new Option(+$('zone').value>=10?['첫 28자 · 7언 4구','끝 28자 · 7언 4구','전체 29자'][i]:(dy&&dx?'대각선 '+(i+1):dy?(a[0]%29+1)+'열':(Math.floor(a[0]/29)+1)+'행')+' · '+a.length+'자',i)))
 cells.forEach((e,i)=>e.classList.toggle('zoneCell',contains(Math.floor(i/29),i%29)&&+$('zone').value!==0))
 let chosen=Array.isArray(target)?rays.findIndex(a=>a.length===target.length&&a[0]===target.at(-1)&&a.at(-1)===target[0]):rays.findIndex(a=>a.includes(target))
 if(chosen<0)chosen=dy&&dx?rays.findIndex(a=>a.length===Math.min(h,w)):0
 selectRay(chosen)
}
function lineAt(i){
 let j=rays.findIndex(a=>a.includes(i))
 if(path.includes(i))return selectRay(cur);if(j>=0)return selectRay(j)
 let region=regions.findIndex(([,y,x,h,w],n)=>n&&Math.floor(i/29)>=y&&Math.floor(i/29)<y+h&&i%29>=x&&i%29<x+w)
 $('zone').value=region>0?region:0;changeDir(direction,i)
 if(!path.includes(i)){$('zone').value=0;changeDir(0,i)}
}
window.lineAt=lineAt
vectors.forEach(([dy,dx,s,label],i)=>{let b=document.createElement('button');b.textContent=s;b.title=label;b.setAttribute('aria-label',label);b.onclick=()=>changeDir(i,(direction^1)===i?path:undefined);$('dirs').append(b)})
$('zone').onchange=()=>changeDir(direction)
$('track').onchange=()=>selectRay(+$('track').value)
$('straight').onclick=()=>{
 mode(true);restoreView();window.linearMode=true;document.body.classList.add('linear')
 $('straight').classList.add('on');$('explore').classList.remove('on');$('linear').classList.remove('hidden')
 resize(100);changeDir(direction)
}
$('flip').onclick=()=>{if(strokes){strokes.reverse().forEach(a=>a.reverse());commitStrokes()}else if(window.linearMode)changeDir(direction^1,path);else{path.reverse();update()}}
$('size').onchange=()=>{update();if(window.linearMode)redrawLine()}
$('reverse').onclick=()=>{let r=rev(path),n=poems.findIndex(p=>txt(p[2])===txt(r));if(n>=0)show(n);else{mode(true);restoreView();path=r;$('size').value=Math.min(7,poems[idx][3])+'언';update()}}
window.ready=true
paint()
document.querySelectorAll('#info [data-poem]').forEach(b=>b.onclick=()=>{$('info').close();show(+b.dataset.poem);window.scrollTo(0,0)})
