(()=>{
 const row=(r,c,d=1,n=7)=>line(r*29+c,d,n)
 const rays=(...ds)=>ds.map(d=>line(420+d,d,7))
 const rows=(r,c,n,m,z=false)=>Array.from({length:m},(_,j)=>row(r+j,c+(z&&j%2?0:n-1),z&&j%2?1:-1,n))
 const column=(c)=>row(12,c,29,5)
 const right=row(0,28,29,28)
 const chunk=a=>[0,7,14,21].map(j=>a.slice(j,j+7))
 const list=[
 ['정독 · 한 방향으로','상권 · 독법 1','오른쪽 위 仁에서 아래로 읽습니다. 唐에서 첫 구를 끊고 바로 아래 貞에서 다음 구를 시작합니다. 맨 아래 津은 남겨 둡니다.',chunk(right)],
 ['역독 · 끝에서 처음으로','상권 · 독법 3의 2','윗줄 오른쪽의 仁을 건너뛰고 傷부터 왼쪽으로 읽습니다. 순서를 뒤집어 보세요. 상심으로 시작하던 구절의 첫머리에 거문고 琴이 놓입니다.',chunk(rev(topline))],
 ['안쪽 테두리 · 모서리에서 꺾기','상권 · 독법 2','안쪽 사각형의 오른쪽 위 欽부터 아래로 두 구를 읽습니다. 羅 다음 칸 林에서 왼쪽으로 꺾어 두 구를 더 읽으세요.',[row(7,21,29),row(14,21,29),row(21,21,-1),row(21,14,-1)]],
 ['한 칸 밀기 · 구의 경계 바꾸기','상권 · 독법 3의 1','정독과 같은 오른쪽 변입니다. 仁을 빼고 智부터 시작하면 첫 구가 唐 대신 貞에서 끝나고, 마지막 구에 津이 들어옵니다.',chunk(row(1,28,29,28))],
 ['대각선 · 중심을 비껴 나가기','상권 · 제3도, 하권 · 부증 제3도에서 응용','두 대각선은 仁과 親, 琴과 津을 잇습니다. 여기서는 心 바로 아래 오른쪽의 圖부터 일곱 자를 읽고 반대편 平으로 건너가 보세요. 두 구를 짝지은 것은 이 전시의 연습입니다.',rays(30,-30)],
 ['방사형 · 네 방향으로 뻗기','하권 · 부증 제3도 독법 1','心은 길을 잡는 기준입니다. 바로 아래 詩에서 남쪽으로 일곱 자를 읽고, 중심 곁으로 돌아와 위 始, 왼쪽 蘇, 오른쪽 璣에서 각각 바깥으로 읽습니다.',rays(29,-29,-1,1)],
 ['회전 · 직선과 대각선 번갈아 읽기','하권 · 부증 제3도 독법 1, 좌선','아래로 뻗는 詩 구절부터 시작해 왼쪽 아래의 氏, 왼쪽의 蘇, 왼쪽 위의 平으로 출발점을 옮깁니다. 매번 중심 가까이에서 바깥으로 일곱 자씩 읽습니다.',rays(29,28,-1,-30)],
 ['왕복 · 한 줄씩 방향 바꾸기','하권 · 독법 4, 먹색','오른쪽 위 여섯 칸짜리 방에서 嗟부터 왼쪽으로 읽습니다. 經에서 한 칸 내려가 遐부터 오른쪽으로 돌아오세요. 여섯 줄을 같은 방식으로 잇습니다.',rows(1,22,6,6,true)],
 ['글자 빌리기 · 가운데 열 나누기','하권 · 독법 5, 청색','위쪽 직사각형은 가로 13칸입니다. 가운데 南을 양쪽에서 함께 쓸 수 있습니다. 여기서는 南 왼쪽의 邵까지 한 자 더 빌려 오른쪽 여덟 자를 네 자씩 둘로 나눕니다. 아래 다섯 줄에도 같은 규칙을 적용합니다.',Array.from({length:6},(_,j)=>[row(j+1,13,1,4),row(j+1,17,1,4)]).flat()],
 ['바깥에서 안으로 · 열 순서 바꾸기','하권 · 신증 독법 6, 자색','寒부터 아래로 다섯 자를 읽고 맞은편 仁으로 건너갑니다. 다음에는 안쪽 두 열을 顏, 貞 순서로 읽으세요. 네 열을 왼쪽부터 세면 4 → 1 → 2 → 3입니다.',[20,17,18,19].map(column)],
 ['네 자씩 · 작은 정사각형 읽기','하권 · 독법 7, 황색','중앙 오른쪽 위의 네 줄을 고릅니다. 思에서 왼쪽으로, 다음 줄은 오른쪽으로 읽습니다. 思와 夢이 등장하는 구절을 각기 어디서 만나는지 찾아보세요.',rows(8,17,4,4,true)],
 ['안에서 밖으로 · 두 줄씩 엮기','하권 · 신증 독법 7, 황색','같은 정사각형에서 모든 줄을 왼쪽부터 읽되, 둘째 줄과 셋째 줄을 먼저 읽습니다. 그다음 첫째 줄과 넷째 줄을 잇습니다. 왕복 독법과 첫 구를 비교해 보세요.',[9,10,8,11].map(r=>row(r,17,1,4))]
 ]
 const colors=['#e58574','#939bac','#69bfd5','#bd98ed','#e4bc65']
 function shade(i){
   const x=Math.abs(i%29-14),y=Math.abs(Math.floor(i/29)-14),a=Math.max(x,y),b=Math.min(x,y)
   if(a<=1)return '#323b51'
   if(a===14||x===7||y===7)return colors[0]
   if(a>7)return colors[b>7?1:2]
   return colors[a>2&&b<=2?3:4]
 }
 const xy=i=>[i%29*10+5,Math.floor(i/29)*10+5]
 const base=Array.from(C,(_,i)=>{const [x,y]=xy(i);return '<rect x="'+(x-4)+'" y="'+(y-4)+'" width="8" height="8" rx="1" fill="'+shade(i)+'"/>'}).join('')
 const sel=$('methodSelect')
 list.forEach(([name],i)=>sel.add(new Option(String(i+1).padStart(2,'0')+'　'+name,i)))
 let parts,focus=-1,flip=false
 function highlight(j){
   focus=j
   const all=parts.flat()
   let svg='<g opacity=".36">'+base+'</g>'
   parts.forEach((a,k)=>{
     const on=j===-1||j===k
     svg+='<polyline points="'+a.map(xy).join(' ')+'" stroke="'+(on?'#ffda88':'#8492ad')+'" stroke-width="5" stroke-linecap="round" fill="none"/>'
     let [x,y]=xy(a[0])
     svg+='<circle cx="'+x+'" cy="'+y+'" r="5" fill="'+(on?'#fff':'#828da5')+'" stroke="#0b1729"/>'
   })
   $('methodMap').innerHTML=svg
   $('methodMap').setAttribute('aria-label',sel.selectedOptions[0].text+' · '+(j<0?'전체 경로':(j+1)+'구'))
   $('methodPos').textContent=j<0?parts[0].length+'자 × '+parts.length+'구 = '+all.length+'자':(j+1)+'구 · '+pos(parts[j][0])+' → '+pos(parts[j].at(-1))
   Array.from($('methodLines').children).forEach((b,i)=>b.setAttribute('aria-pressed',i===j))
 }
 function renderMethod(){
   const [,source,desc,arr]=list[+sel.value]
   parts=flip?rev(arr).map(rev):arr
   $('methodSource').textContent=source+(flip?' · 순서를 뒤집은 연습':'')
   $('methodDesc').textContent=flip?'원래 마지막 글자부터 거슬러 올라갑니다. 처음과 끝이 바뀌면 어느 낱말이 더 눈에 들어오나요?':desc
   $('methodFlip').textContent=flip?'원래 순서로':'순서 뒤집기'
   $('methodLines').replaceChildren(...parts.map((a,j)=>{
     let b=document.createElement('button')
     b.innerHTML='<small>'+(j+1)+'</small> '+txt(a)+'<span>'+txt(a,K)+'</span>'
     b.onclick=()=>highlight(j===focus?-1:j)
     return b
   }))
   highlight(-1)
 }
 sel.onchange=()=>{flip=false;renderMethod()}
 $('methodFlip').onclick=()=>{flip=!flip;renderMethod()}
 $('methodGo').onclick=()=>{
   $('info').close()
   resetView();resize(100)
   path=parts.flat()
   $('size').value=parts[0].length+'언'
   update()
   $('hint').textContent='예시 '+path.length+'자 · 끝에서 이어 읽거나 한 칸씩 골라 보세요.'
   $('scroll').scrollIntoView({block:'center'})
 }
 $('methodJump').onclick=()=>$('methods').scrollIntoView({block:'start'})
 $('oneCell').onclick=()=>{
   const on=$('oneCell').getAttribute('aria-pressed')!=='true'
   $('oneCell').setAttribute('aria-pressed',on)
   $('oneCell').textContent=on?'한 칸씩 선택 ✓':'한 칸씩 선택'
   $('freeHelp').textContent=on?'누른 글자만 차례로 담습니다. 멀리 떨어진 다음 구의 첫 글자도 바로 고를 수 있어요.':'첫 글자와 끝 글자를 누르면 가로·세로·대각선 사이가 채워져요. 마지막 글자에서 방향을 꺾어 이어 갈 수도 있어요.'
   $('hint').textContent=on?'한 칸씩 원하는 순서로 짚어 보세요.':'두 지점을 짚어 경로를 이으세요.'
 }
 renderMethod()
})()
