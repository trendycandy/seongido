const $=s=>document.getElementById(s),line=(a,d,n=28)=>Array.from({length:n},(_,i)=>a+d*i),rev=a=>a.slice().reverse(),txt=(a,s=C)=>a.map(i=>s[i]).join(''),topline=line(0,1),zig=Array.from({length:6},(_,i)=>line(29*(i+1)+(i%2?22:27),i%2?1:-1,6)).flat(),ring=[...line(224,29,14),...line(630,-1,14)]
const poems=[
['빈 방의 거문고','→　윗변 정독',topline,7,'맑은 거문고 소리, 상음의 줄이 구슬피 울린다.|진나라 가락이 흐르니 슬픔에 애가 끊어진다.|가락에 맞춰 그리움을 노래해도 빈 방에 나 홀로.|시름에 그리움만 더해져 마음이 쓰라리다.'],
['그리움에서 가락으로','←　윗변 역독',rev(topline),7,'사무치는 그리움이 마음에 시름을 더한다.|빈 방에서 그대 생각에 가락을 읊조린다.|애를 끊는 슬픈 소리, 진나라 곡조로 흘러나와|상음의 줄을 울리니 거문고 소리 맑고도 구슬프다.'],
['강 위의 이별','↓　오른쪽 변',line(28,29),7,'어짊과 지혜와 덕을 품은 요순의 성군이여.|곧고 아름다운 덕이 영광스레 빛나네.|성군에게 어진 신하가 있고 아황과 여영이 짝이었건만|나의 짝은 떠나 강과 상수 위를 떠도네.'],
['산과 강 너머','←　아랫변',line(840,-1),7,'나루와 강이 막아서고 산등성이가 우릴 갈라놓네.|멀리 떨어져 살며 기나긴 길을 슬퍼하네.|깊은 방에 홀로 있는 작은 내 몸이 가련해라.|여인으로 낮은 처지에 있어도 부드러움과 굳셈을 함께 지녔네.'],
['봄날의 난초','↑　왼쪽 변',line(812,-29),7,'내 그리워하며 기다리는 이 누구인가.|맑고 깨끗한 내 뜻은 얼음과 서리 같거늘|옛 마음과 지금이 달라 벽을 마주한 듯하네.|봄볕에 만물이 무성해도 향기로운 난초는 시들어 가네.'],
['누구를 위해','↔　오른쪽 위 · 교대로 읽기',zig,6,'아아, 이별한 뒤를 생각하며 한숨 짓네.|아득히 먼 길이 마음을 아프게 하네.|집에 그대 없으니 방 안 휘장도 쓸쓸해라.|곱게 얼굴을 꾸미니 거울이 환히 빛나고|꽃빛 어지러이 흩어지고 구슬도 반짝이네.|그리움만 많은데 누구를 위해 단장하리오.'],
['밝은 거울','↔　오른쪽 위 · 반쪽씩 읽기',zig.filter(i=>i%29>=25),3,'아아, 그리워 한숨 지으니|마음 깊은 곳이 아프네.|집에 그대 없는데|거울만 밝게 빛나네.|꽃빛은 어지러이 흩어지건만|누구를 위해 단장하리오.'],
['깊은 못과 모래','↓ ←　안쪽 테두리',ring,7,'우러러보는 어두운 바위산은 높고 험준하고|깊은 못과 겹겹의 벼랑에 그물이 얽혀 있네.|숲에 햇빛이 숨어 꽃의 빛깔마저 가려지고|뜨고 가라앉으며 저마다 흘러 모래에 스러지네.'],
['아득한 길','↔　오른쪽 위 · 다섯 자씩',Array.from({length:6},(_,i)=>line(29*(i+1)+26,-1,5)).flat(),5,'헤어진 날을 그리며 한숨 짓네.|길이 아득히 멀어 속마음이 아프네.|그대 없는 방 안 휘장은 쓸쓸하고|밝은 거울 속 얼굴은 곱게 꾸몄네.|구슬은 눈부신 빛을 흩뿌리는데|누구를 위해 이리도 그리워하나.']
]
let strokes=null, startCell=null
let path=[],free=false,idx=0,korean=false,zoom=100,timer
const cells=Array.from(C,(ch,i)=>{let e=document.createElement('button'),x=i%29,y=Math.floor(i/29),r=Math.max(Math.abs(x-14),Math.abs(y-14));e.className=r<=1?'green':r===2?'gold':x%7===0||y%7===0?'red':r<7?'blue':'';e.title=ch+' · '+K[i]+' ('+(y+1)+', '+(x+1)+')';e.textContent=ch;e.onclick=()=>tap(i);$('grid').append(e);return e})
function paint(a=[]){window.drawPath?.(a);let b=new Set(path),h=new Set(a);cells.forEach((e,i)=>{e.classList.toggle('first',(!free||window.linearMode)&&path[0]===i);e.classList.toggle('last',(!free||window.linearMode)&&path.at(-1)===i);e.classList.toggle('sel',b.has(i));e.classList.toggle('mark',h.has(i))})}
function stop(){clearInterval(timer);timer=null;$('play').textContent='▷ 경로 따라 읽기';document.querySelectorAll('.active').forEach(e=>e.classList.remove('active'));paint()}
function mode(f){window.exitStrokes?.();document.body.classList.remove("readingArchive","opening");window.leaveLinear?.();stop();free=f;$('chooser').classList.toggle('hidden',f);$('read').classList.toggle('hidden',f);$('free').classList.toggle('hidden',!f);$('guide').classList.toggle('on',!f);$('explore').classList.toggle('on',f);$('hint').textContent=f?'두 지점을 짚어 경로를 이으세요.':'시구를 누르면 글자 위치가 표시됩니다.'}
function groups(){if(strokes)return strokes;if(!free&&idx===0)return [path.slice(0,3),path.slice(3,5),path.slice(5)];let n=free?parseInt($('size').value):poems[idx][3];return path.reduce((a,v,i)=>{if(i%n===0)a.push([]);a.at(-1).push(v);return a},[])}
function focusLine(j){stop();let a=groups()[j];paint(a);$('verses').children[j].classList.add('active');if(zoom>100)cells[a[0]].scrollIntoView({block:'nearest',inline:'nearest'})}
const locations=['첫 줄 →','첫 줄 ←','맨 오른쪽 열 ↓','마지막 줄 ←','맨 왼쪽 열 ↑','오른쪽 위 ↔ 교차','오른쪽 위 ← 3자씩','안쪽 ↓ 이어서 ←','오른쪽 위 ← 5자씩']
function reveal(){
 const sc=$('scroll')
 resize(100);sc.scrollTop=0;sc.scrollLeft=0
 $('where').innerHTML='<b>'+locations[idx]+'</b><span style="--ink:#006253">시작 '+C[path[0]]+'</span><span style="--ink:#b43c29">경로</span><span style="--ink:#35315e">끝 '+C[path.at(-1)]+'</span>'
 if(!window.ready)return;requestAnimationFrame(()=>{
 if(free||zoom!==100)return
 let box=sc.getBoundingClientRect(),y=$('chooser').getBoundingClientRect().top
 if(y<0||box.top>innerHeight*.5)window.scrollBy(0,box.bottom-y<innerHeight?y-6:box.top-4)
 })
}
function show(i){$('interpret').disabled=false;if(window.restoreView)restoreView();mode(false);idx=(i+poems.length)%poems.length;let [name,t,a,n,tr]=poems[idx];path=a.slice();signatureView();$('title').textContent=name;$('tag').textContent=t;$('count').textContent=(idx+1)+' / '+poems.length;$('list').selectedIndex=idx;$('verses').replaceChildren();groups().forEach((g,j)=>{let e=document.createElement('div');e.className='verse';e.innerHTML='<span class=han>'+txt(g)+'</span><small>'+txt(g,K)+'</small><br>'+tr.split('|')[j];e.onclick=()=>{focusLine(j);explain(g[0],g)};$('verses').append(e)});paint();reveal()}
function update(){if(window.syncView)syncView();$('hint').textContent=path.length+'자 선택　'+txt(path.slice(-5));paint(path.slice(-1));$('status').textContent=path.length+'자 선택';$('output').replaceChildren();if(strokes){renderStrokes();return}if(!path.length)return;if(origin){renderArchive(...origin);return}let i=poems.findIndex(p=>txt(p[2])===txt(path));if(i>=0){let b=document.createElement('button');b.className='solid';b.textContent=poems[i][0]+' · 풀이 보기';b.onclick=()=>show(i);$('output').append(b)}else $('status').textContent+=' · 일치하는 추천 시 풀이가 없습니다.';for(let a of groups())appendReading(a)}
function appendReading(a){
 const verse=document.createElement('div')
 verse.className='verse'
 const chars=document.createElement('span')
 chars.className='han wordButtons'
 const sound=document.createElement('small')
 sound.textContent=txt(a,K)
 const note=document.createElement('div')
 note.className='wordHint'
 note.setAttribute('role','status')
 note.hidden=true
 a.forEach((i,j)=>{
   const button=document.createElement('button')
   button.type='button'
   button.textContent=C[i]
   button.setAttribute('aria-label',C[i]+' 한자사전 · '+(j+1)+'번째 글자')
   button.setAttribute('aria-pressed','false')
   button.onclick=()=>{
     const before=button.getBoundingClientRect().top
     clearReadingFocus()
     button.setAttribute('aria-pressed','true')
     paint([i])
     explain(i,a,j)
     note.textContent=C[i]+'　'+dict[C[i]]+'　·　'+pos(i)
     note.hidden=false
     const shift=button.getBoundingClientRect().top-before
     if(Math.abs(shift)>1)window.scrollBy({top:shift,behavior:'instant'})
     if(note.getBoundingClientRect().bottom>innerHeight)note.scrollIntoView({block:'nearest'})
   }
   chars.append(button)
 })
 verse.append(chars,sound,note)
 $('output').append(verse)
}
function clearReadingFocus(){
 $('output').querySelector('.wordButtons [aria-pressed=true]')?.setAttribute('aria-pressed','false')
 const old=$('output').querySelector('.wordHint:not([hidden])')
 if(old)old.hidden=true
}
function pick(i){if(!free){mode(true);path=[]}if(!path.length||$('oneCell').getAttribute('aria-pressed')==='true')path.push(i);else{let j=path.at(-1),x=i%29-j%29,y=Math.floor(i/29)-Math.floor(j/29),n=Math.max(Math.abs(x),Math.abs(y));if(x&&y&&Math.abs(x)!==Math.abs(y)){$('hint').textContent='가로·세로·대각선으로 이어 주세요.';return}if(n)path.push(...line(j,(i-j)/n,n+1).slice(1));else path.pop()}$('hint').textContent=path.length+'자 선택　'+txt(path.slice(-5));update()}
function fillList(){poems.forEach((p,i)=>$('list').add(new Option(String(i+1).padStart(2,'0')+'　'+p[0],i)))}
$('list').onchange=e=>show(+e.target.value);$('prev').onclick=()=>show(idx-1);$('next').onclick=()=>show(idx+1);$('guide').onclick=()=>show(idx);$('explore').onclick=()=>{resetView()}
$('reverse').onclick=()=>{if(idx<2)show(1-idx);else{mode(true);path.reverse();update()}}
$('undo').onclick=()=>{path.pop();update()};$('flip').onclick=()=>{path.reverse();update()};$('reset').onclick=()=>{path=[];update()};$('size').onchange=update
$('sound').onclick=()=>{korean=!korean;cells.forEach((e,i)=>e.textContent=(korean?K:C)[i]);$('sound').textContent=korean?'한자 보기':'한글 독음 보기'}
function resize(z){$('scroll').classList.toggle('fit',z<=100);zoom=Math.max(100,Math.min(300,z));$('plot').style.width=zoom+'%';$('scale').textContent=zoom+'%';$('minus').disabled=zoom===100;$('plus').disabled=zoom===300}
$('plus').onclick=()=>resize(zoom+50);$('minus').onclick=()=>resize(zoom-50);$('scale').onclick=()=>resize(100)
$('play').onclick=()=>{if(timer)return stop();stop();let i=0;$('play').textContent='Ⅱ 멈추기';timer=setInterval(()=>{if(i>=path.length)return stop();paint(path.slice(0,i+1));let c=cells[path[i]];if(zoom>100)c.scrollIntoView({block:'nearest',inline:'nearest'});Array.from($('verses').children).forEach((e,j)=>e.classList.toggle('active',j===(idx===0?i<3?0:i<5?1:2:Math.floor(i/poems[idx][3]))));i++},420)}
$('save').onclick=$('copy').onclick=async e=>{if(!path.length)return;let b=e.target,s=window.linearMode?copyStraight():free&&origin?copyNotes():groups().map((a,j)=>txt(a)+'　'+txt(a,K)+(free?'':'\n'+poems[idx][4].split('|')[j])).join('\n');try{await navigator.clipboard.writeText(s);b.textContent='복사 완료';setTimeout(()=>b.textContent='복사',1500)}catch{prompt('선택하여 복사하세요',s)}}
resize(100)
