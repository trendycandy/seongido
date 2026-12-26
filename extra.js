const sets=[['제1도 · 테두리 복원',classic.slice(0,40)],['제2도 · 안쪽 복원',classic.slice(40)],['제3도 · 규칙 실험',trials],...[28,7,4,0].map(n=>['Star Gauge · '+(n?n===28?'7언 4구':n+'자 구절':'긴 경로'),refs.filter(a=>n?a.length===n:a.length>28)])]
let lookup=false,origin=null,page=0,hits=[],engine,busy=false
function toggle(v){lookup=v;$('lookup').classList.toggle('on',v);$('lookup').textContent=v?'사전 켜짐 ✓':'한자 사전';$('hint').textContent=v?'원문에서 한자를 눌러 뜻을 보세요.':free?'두 지점을 짚어 경로를 이으세요.':'시구를 누르면 글자 위치가 표시됩니다.'}
function restoreView(){document.body.classList.remove('readingArchive');origin=null;toggle(false);$('sourceNote').replaceChildren();$('lex').replaceChildren()}
function resetView(){mode(true);restoreView();if($('oneCell').getAttribute('aria-pressed')==='true')$('oneCell').click();path=[];update()}
$('lookup').onclick=()=>{toggle(!lookup);if(lookup)explain(path[0]??420);else $('lex').replaceChildren()}
function explain(i,g,offset){
 let c=C[i],row=Math.floor(i/29),col=i%29
 let a=g||groups().find(x=>x.includes(i))||[i],j=offset??a.indexOf(i)
 let f=Object.keys(phrases).sort((x,y)=>y.length-x.length).find(w=>{for(let k=Math.max(0,j-w.length+1);k<=j;k++)if(txt(a.slice(k,k+w.length))===w)return true})
 let p=poems.find(q=>txt(q[2])===txt(path)),h=p&&path.includes(i)?p[4].split('|')[(p===poems[0]?(path.indexOf(i)<3?0:path.indexOf(i)<5?1:2):Math.floor(path.indexOf(i)/p[3]))]:''
 $('lex').innerHTML='<a target=_blank href="https://hanja.dict.naver.com/#/search?query='+encodeURIComponent(c)+'">사전 검색 ↗</a><b>'+c+'</b>　'+dict[c]+'　<small style="display:inline">'+(row+1)+'행 '+(col+1)+'열</small><br>'+(f?'〈'+f+'〉 '+phrases[f]:sense[c]||'기본 뜻을 표시합니다. 이 구절에서의 뜻은 AI 해석으로 확인하세요.')+(h?'<small>이 구절의 풀이 · '+h+'</small>':'')+'<small>'+txt(a)+'　'+txt(a,K)+'</small>'
}
function tap(i){clearReadingFocus();if(timer)stop();if(lookup||origin||(!free&&idx===0)){stop();paint([i]);explain(i);return}if(window.linearMode){window.lineAt(i);return}origin=null;if(strokes){pickStroke(i);return}pick(i);if(path.includes(i))explain(i)}
function syncView(){if(timer)stop();
 $('sourceNote').replaceChildren();$('lex').replaceChildren()
 if(origin){let [s,n]=origin,a=sets[s][1][n]
 if(txt(a)===txt(path)){
 $('sourceNote').innerHTML='<p>'+sets[s][0]+' · '+(n+1)+'번</p><button id=older>‹ 이전</button><button id=newer>다음 ›</button><button id=trace>경로 재생</button>'
 $('older').onclick=()=>openEntry(s,n-1);$('newer').onclick=()=>openEntry(s,n+1)
 $('trace').onclick=()=>{if(timer)return stop();let j=0;timer=setInterval(()=>{if(j>=path.length)return stop();paint(path.slice(0,++j));},280)}
 if(s>=3){let d=a.filter(i=>C[i]!==variant[i]);$('sourceNote').insertAdjacentHTML('beforeend',d.length?'<details><summary>참고 판본과 다른 '+d.length+'칸</summary>Star Gauge　'+txt(a,variant)+'<br>아래는 《경화연》 기준입니다.</details>':'<small>두 판본의 선택 글자가 같습니다.</small>')}
 }else origin=null}
 document.body.classList.toggle('readingArchive',!!origin);
 $('interpret').disabled=!path.length
}
function openEntry(s,n){stop();let v=sets[s][1];n=(n+v.length)%v.length;mode(true);toggle(false);origin=[s,n];path=v[n].slice();$('size').value=(s===5?4:7)+'언';$('browse').close();update();if(zoom>100)resize(100);$('scroll').scrollTop=0;if(innerWidth<=840)$('sourceNote').scrollIntoView({block:'start'});else window.scrollTo(0,0)}
function search(){
 let s=+$('collection').value,q=$('query').value.replace(/\s/g,'')
 hits=sets[s][1].map((a,i)=>i).filter(i=>{let a=sets[s][1][i];return !q||String(i+1)===q||txt(a).includes(q)||txt(a,K).includes(q)||s>=3&&txt(a,variant).includes(q)})
 page=0;render()
}
function render(){
 let s=+$('collection').value;$('results').replaceChildren();$('summary').textContent=hits.length.toLocaleString()+'건 · '+(s===2?'실험 경로, 전통 목록과 미대조':s>=3?'경화연 좌표로 변환한 별도 자료':'전통 독법 복원')
 for(let i of hits.slice(page*30,page*30+30)){
 let a=sets[s][1][i],b=document.createElement('button');b.className='item';b.innerHTML='<small>'+(i+1)+'　·　'+a.length+'자　'+txt(a.slice(0,7),K)+'</small>'+txt(a.slice(0,28))+(a.length>28?'…':'');b.onclick=()=>openEntry(s,i);$('results').append(b)}
 $('page').textContent=hits.length?(page+1)+' / '+Math.ceil(hits.length/30):'검색 결과 없음';$('backPage').disabled=!page;$('morePage').disabled=(page+1)*30>=hits.length;$('results').scrollTop=0
}
sets.forEach(([k,a],i)=>$('collection').add(new Option(k+'　'+a.length.toLocaleString()+'건',i)))
$('library').onclick=$('books').onclick=()=>{stop();render();$('browse').showModal()}
$('backPage').onclick=()=>{page--;render()};$('morePage').onclick=()=>{page++;render()}
$('collection').onchange=$('query').oninput=search
$('reset').onclick=resetView
const literal=[
'거문고는 맑고 구슬프게 흘러 상음의 줄을 울린다. 진의 곡이 소리를 내니 슬퍼 창자가 꺾일 듯하다. 소리가 화하여 생각을 읊으나 빈 대청뿐이다. 마음이 근심하여 사모함이 더하고 품은 뜻이 몹시 아프다.',
'쓰라린 그리움이 근심하는 마음을 더한다. 대청은 비고 생각하며 화음을 읊는다. 애끊는 슬픈 소리에 진의 곡이 나온다. 상음의 줄이 구슬프게 울려 맑은 거문고 소리가 흐른다.',
'인과 지혜와 덕을 품은 성인 우와 당. 곧고 묘함이 빛을 드러내며 영화롭다. 신하는 어질고 성인의 배필은 여영과 아황이다. 짝은 헤어져 강과 상수에 떠돈다.',
'강과 나루가 막히고 산등성이가 갈라놓는다. 멂을 느껴 길이 긴 것을 슬퍼한다. 미천한 몸이 깊은 방에 있음을 가련히 여긴다. 여자로서 낮게 여겨져도 유함과 강함이 있다.',
'가까이 품고 생각하며 누구를 기다리나. 마음이 맑고 뜻이 깨끗해 얼음과 서리에 견줄 만하다. 새것과 옛것의 뜻이 달라 벽을 마주한다. 봄볕은 따뜻하고 무성하나 난초 향기는 시든다.',
'탄식하며 떠난 일을 품는다. 길이 멀어 속마음이 상한다. 집에 그대 없으니 방의 휘장이 쓸쓸하다. 화려하게 얼굴을 꾸미니 거울이 밝다. 꽃빛이 어지럽고 구슬이 빛난다. 생각과 감회가 많으니 누구를 위해 빛내는가.',
'탄식하며 품으니 속마음이 상한다. 집에 그대 없고 거울은 밝다. 꽃빛이 어지러운데 누구를 위해 빛내는가.',
'우러르는 봉우리와 깊은 바위가 높고 험하다. 깊은 못과 겹친 물가에 그물이 얽혔다. 숲에 볕이 숨어 꽃빛이 가려진다. 가라앉고 떠서 달리 가며 흐르는 모래에 무너진다.',
'헤어짐을 품고 한탄한다. 길이 아득해 속이 상한다. 그대 없으니 방의 휘장이 쓸쓸하다. 거울이 밝고 얼굴을 화려하게 꾸민다. 구슬이 빛을 흩뿌리니 누구를 위해 생각이 많은가.'
]
const literalByIndex=poems.map((p,i)=>i===0?'선기도, 시평 출신 소씨의 시.':literal[previousOrder.indexOf(p)])
let request='',cpu
$('interpret').onclick=()=>{
 stop();if(!path.length)return
 let lines=groups().map(g=>txt(g)).join('\n'),i=poems.findIndex(p=>txt(p[2])===txt(path))
 $('sample').innerText=lines
 $('offline').innerHTML=i<0?'':'<details open><summary>미리 작성한 풀이 · '+poems[i][0]+'</summary>'+(literalByIndex[i]?'<p><b>직역 초안</b><br>'+literalByIndex[i]+'</p>':'')+'<p><b>의역</b><br>'+poems[i][4].split('|').join('<br>')+'</p></details>'
 request='소혜의 《선기도》에서 선택한 한문이다. 한국어로만 답해 줘. 원문 순서를 지키고 각 행마다 ① 어휘와 직역 ② 시적인 의역 ③ 핵심 한자의 음훈과 문맥상 의미를 써 줘. 문장이 성립하지 않는 부분은 해석 불명으로 표시하고 원문에 없는 이야기를 덧붙이지 마. 전통 독법으로 확인된 시라고 가정하지 마.\n'+lines
 $('promptText').value=request;$('copyPrompt').textContent='요청 복사';$('answer').textContent='';$('local').disabled=path.length>112||busy
 if(path.length>112)$('answer').textContent='기기 번역은 한 번에 112자까지 지원합니다. 긴 경로는 아래 요청을 복사하세요.'
 $('ai').showModal()
}
$('copyPrompt').onclick=async()=>{try{await navigator.clipboard.writeText(request);$('copyPrompt').textContent='복사 완료'}catch{$('promptText').select()}}
let runId=0
function cancel(){runId++;engine?.interruptGenerate();$('answer').textContent='중지했습니다.'}
$('cancelAI').onclick=cancel;$('ai').onclose=()=>{if(busy)cancel()}
$('local').onclick=async()=>{
 let id=++runId,answer=$('answer'),q=request;busy=true;$('local').disabled=true
 try{
 if(!navigator.gpu||!await navigator.gpu.requestAdapter()){
 answer.textContent='그래픽 가속을 사용할 수 없어 CPU용 모델을 준비합니다. 다운로드와 생성에 수 분 이상 걸릴 수 있습니다.'
 if(!cpu){
 const {pipeline,env}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.2/dist/transformers.min.js')
 if(id!==runId)return
 env.allowLocalModels=false;env.backends.onnx.wasm.numThreads=1
 cpu=await pipeline('text-generation','onnx-community/Qwen2.5-1.5B-Instruct',{dtype:'q4',device:'wasm',progress_callback:r=>{if(id===runId&&r.status==='progress')answer.textContent='CPU 모델 준비 · '+r.file+' '+Math.round(r.progress)+'%'}})
 }
 if(id!==runId)return
 answer.textContent='CPU로 번역 중입니다. 이 창을 열어 두세요.'
 const result=await cpu([{role:'user',content:q}],{max_new_tokens:850,do_sample:false,return_full_text:false})
 const out=result[0].generated_text
 if(id===runId)answer.textContent=typeof out==='string'?out:out.at(-1).content
 return
 }
 if(!engine){
 answer.textContent='모델 준비 중…'
 const {CreateMLCEngine}=await import('https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.80/lib/index.js')
 if(id!==runId)return
 engine=await CreateMLCEngine('Qwen2.5-3B-Instruct-q4f16_1-MLC',{initProgressCallback:r=>{if(id===runId)answer.textContent='모델 준비 중 · '+r.text}})
 }
 if(id!==runId)return
 $('cancelAI').hidden=false;answer.textContent='해석 중…'
 const chunks=await engine.chat.completions.create({messages:[{role:'user',content:q}],temperature:0.25,stream:true,max_tokens:1500})
 let out=''
 for await(const part of chunks){if(id!==runId)break;out+=part.choices[0]?.delta?.content||'';answer.textContent=out}
 }catch(e){if(id===runId)answer.textContent='기기에서 모델을 실행하지 못했습니다. 네트워크, 그래픽 지원, 메모리를 확인하거나 아래 요청을 복사하세요. '+String(e.message).slice(0,110)}
 finally{busy=false;$('cancelAI').hidden=true;$('local').disabled=path.length>112}
}
fillList();search();show(0)
