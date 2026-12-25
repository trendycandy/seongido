const trials=[]
function walk(r,c,seq=[],last=-1){
 if(seq.length===28){trials.push(seq);return}
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
 if(!i&&!j||i*j&&!(i===j&&r===c||i===-j&&r+c===4))continue
 let y=r+i,x=c+j
 if(Math.min(y,x)<0||Math.max(y,x)>4||y*5+x===last)continue
 let step=29*i+j
 walk(y,x,[...seq,...line((29*r+c)*7+step,step,7)],r*5+c)
 }}
for(let i=0;i<5;i++)for(let j=0;j<5;j++)walk(i,j)
const classic=[]
function edge(a,b){return line(a,(b-a)/7,7)}
function loopRoute(v,n=4){return Array.from({length:n},(_,j)=>edge(v[j%v.length],v[(j+1)%v.length])).flat()}
let outer=[28,231,434,637,840,833,826,819,812,609,406,203,0,7,14,21],inner=[224,427,630,623,616,413,210,217]
function rotate(a,i){return a.slice(i).concat(a.slice(0,i))}
for(let k=0;k<4;k++){
 let v=rotate(outer,4*k),corner=[v[0],v[1],inner[2*k],v[15]]
 for(let i=0;i<4;i++)classic.push(loopRoute(rotate(v,i)),i===3?loopRoute([corner[2],corner[3],v[0],v[1],v[2]]):loopRoute(rotate(corner,i)))
 classic.push(loopRoute([v[2],v[3],v[4],v[5],inner[(2*k+2)%8]]),loopRoute([v[3],v[4],v[5],inner[(2*k+2)%8],v[3]]))
}
for(let i=0;i<8;i++)classic.push(loopRoute(rotate(inner,i)))
