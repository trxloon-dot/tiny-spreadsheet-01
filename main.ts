import fs from'node:fs'
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:H='/output'}=process.env
const E=c=>({e:c}),X=v=>v&&typeof v=='object'
const vE=E('#VALUE!'),dE=E('#DIV/0!'),nE=E('#NUM!'),aE=E('#N/A'),rE=E('#REF!'),mE=E('#NAME?'),cE=E('#CIRC!')
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)(%?)\s*$/
let val,ast,rf,circ,m,u,rv,rq
const J=e=>{throw e}
const N=v=>typeof v=='number'?v:v==null?0:X(v)?J(v):typeof v=='boolean'?+v:(m=NR.exec(v))?m[2]?m[1]/100:+m[1]:J(vE)
const T=v=>typeof v=='string'?v:v===null?'':X(v)?J(v):typeof v=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+''
const B=v=>typeof v=='boolean'?v:X(v)?J(v):v===null?false:typeof v=='number'?!!v:(u=v.toUpperCase())=='TRUE'||u=='FALSE'?u=='TRUE':J(vE)
const W=Math.trunc
const F=x=>isFinite(x)?x:nE
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2
const O=(a,b)=>{a??=[0,'',false][K(b)];b??=[0,'',false][K(a)];let d=K(a)-K(b);if(d)return d<0?-1:1;if(K(a)==1)return a=a.toLowerCase(),b=b.toLowerCase(),a<b?-1:a>b?1:0;return a-b}
const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?!\w)|([A-Za-z]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
const Y=s=>[s.charCodeAt()-65,+s.slice(1)]
const P=src=>{src=src.trim();let i=0,t=null
const nx=()=>{if(i>=src.length){t=null;return}TR.lastIndex=i;t=TR.exec(src);if(!t)J();i=TR.lastIndex}
nx()
const isOp=v=>t?.[5]==v
const bin=(n,...ops)=>()=>{let a=n();while(t&&ops.includes(t[5]))a=['b',t[5],a,(nx(),n())];return a}
const prim=()=>{let x=t;nx();if(!x)J()
if(x[1])return['v',+x[1]]
if(x[2])return['v',x[2].slice(1,-1).replaceAll('""','"')]
if(x[3]){let p=x[3].replaceAll('$','').split(':'),a=Y(p[0]);if(!p[1])return['r',a[0],a[1],a[0],a[1]];let b=Y(p[1]);return['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(x[4]){let w=x[4].toUpperCase();if(isOp('(')){nx();let a=[];while(!isOp(')')){a.push(cmp());if(!isOp(','))break;nx()}nx();return['c',w,a]}return['v',w=='TRUE'?true:w=='FALSE'?false:mE]}
if(x[5]=='(')return(u=cmp(),nx(),u)
J()}
const sig=()=>isOp('-')||isOp('+')?['u',t[5],(nx(),sig())]:prim()
const pct=()=>{let a=sig();while(isOp('%'))a=['u','%',(nx(),a)];return a}
const cmp=bin(bin(bin(bin(bin(pct,'^'),'*','/'),'+','-'),'&'),'=','<>','<','>','<=','>=')
let e=cmp();return t?J():e}
const U=n=>'gr'.includes(n[0])?n.slice(1):null
const CV=k=>{if(!(k in ast))return val[k]??null;if(circ[k])return cE;let v=val[k];if(v!==undefined)return X(v)?J(v):v;try{v=V(ast[k])}catch(e){J(val[k]=e)}if(X(v))J(val[k]=v);return val[k]=v===null?0:v}
const L=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){try{o.push(CV(r*26+c))}catch(e){o.push(e)}}return o}
const M=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||X(x)||K(x)!==K(v))continue;let o=O(x,v);if(t===0){if(o===0)return k}else if(t*o<=0)f=k;else break}return f}
const V=n=>{let t=n[0];return t=='v'?n[1]:t=='r'?CV(n[2]*26+n[1]):t=='g'?J(vE):t=='u'?n[1]=='+'?V(n[2]):(u=N(V(n[2])),n[1]=='%'?u/100:-u):t=='b'?(u=V(n[2]),X(u)?J(u):D(n[1],u,V(n[3]))):C(n[1],n[2])}
const D=(op,a,b)=>{if(op=='&')return T(a)+T(b);if('=<>'.includes(op[0])){X(a)&&J(a);X(b)&&J(b);let o=O(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}let x=N(a),y=N(b);let r=op=='+'?x+y:op=='-'?x-y:op=='*'?x*y:op=='/'?(y===0?J(dE):x/y):x!==0?x**y:y===0?J(nE):y<0?J(dE):0;return F(r)}
const S=(a,l)=>{let e=CK(a,1,2);if(e)return e;let t=T(V(a[0]));let n=a[1]?W(N(V(a[1]))):1;if(n<0)return vE;return l?t.slice(0,n):n?t.slice(-n):''}
const A=(a,k)=>{let e=CK(a,1,1);if(e)return e;let n=W(N(V(a[0])));if(n<61||n>2958465)return nE;let d=new Date((n-25569)*864e5);return+d.toISOString().slice(0,10).split('-')[k]}
const CK=(a,l,h)=>a.length<l|a.length>h?vE:0
const R=(a,l,h)=>{let e=CK(a,l,h);if(e)return e;if((rv=V(a[0]))==null)return aE;if(X(rv))return rv;rq=U(a[1]);if(!rq)return vE}
const ag=(a,f)=>{let o=[];for(let x of a){let q=U(x);if(q)for(let v of L(q)){if(X(v))return v;if(v===+v)o.push(v)}else o.push(N(V(x)))}return f(o)}
const FN={SUM:a=>ag(a,x=>F(x.reduce((s,v)=>s+v,0))),AVERAGE:a=>ag(a,x=>x.length?F(x.reduce((s,v)=>s+v,0)/x.length):dE),MIN:a=>ag(a,x=>x.length?Math.min(...x):0),MAX:a=>ag(a,x=>x.length?Math.max(...x):0),COUNT:a=>{let n=0;for(let x of a){let q=U(x);if(q){for(let v of L(q))if(v===+v)n++;continue}try{let v=V(x);if(v===+v||typeof v=='boolean'||typeof v=='string'&&(N(v),1))n++}catch(e){}}return n},IF:a=>{let e=CK(a,2,3);if(e)return e;let c=B(V(a[0]));return c?V(a[1]):a[2]?V(a[2]):false},VLOOKUP:a=>{let e=R(a,3,4);if(e)return e;let col=W(N(V(a[2])));let ap=a[3]?B(V(a[3])):true;if(col<1)return vE;if(col>rq[2]-rq[0]+1)return rE;let k=M(rv,L([rq[0],rq[1],rq[0],rq[3]]),ap?1:0);if(k<0)return aE;return CV((rq[1]+k)*26+rq[0]+col-1)},INDEX:a=>{let e=CK(a,2,3);if(e)return e;let q=U(a[0]);if(!q)return vE;let row=W(N(V(a[1])));let col=1;if(a[2])col=W(N(V(a[2])));else if(q[1]==q[3]&&q[2]>q[0]){col=row;row=1}if(row<1||col<1)return vE;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return rE;return CV((q[1]+row-1)*26+q[0]+col-1)},MATCH:a=>{let e=R(a,2,3);if(e)return e;let t=1;if(a[2])t=W(N(V(a[2])));if(rq[1]!=rq[3]&&rq[0]!=rq[2])return aE;let k=M(rv,L(rq),t);return k<0?aE:k+1},CONCAT:a=>{let s='';for(let x of a){let q=U(x);for(let v of q?L(q):[V(x)])s+=T(v)}return s},LEFT:a=>S(a,1),RIGHT:a=>S(a,0),LEN:a=>{let e=CK(a,1,1);if(e)return e;return T(V(a[0])).length},DATE:a=>{let e=CK(a,3,3);if(e)return e;let y=W(N(V(a[0]))),m=W(N(V(a[1]))),d=W(N(V(a[2])));if(y<1900||y>9999)return nE;let s=Date.UTC(y,m-1,d)/864e5+25569;if(!(s>=61&&s<=2958465))return nE;return s},YEAR:a=>A(a,0),MONTH:a=>A(a,1),DAY:a=>A(a,2)}
const C=(n,a)=>n in FN?FN[n](a):J(mE)
const WK=(n,o)=>{let q=U(n);if(q)for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){let k=r*26+c;k in ast&&o.push(k)}else if(n[0]=='u')WK(n[2],o);else if(n[0]=='b'){WK(n[2],o);WK(n[3],o)}else if(n[0]=='c')for(let a of n[2])WK(a,o)}
const CO=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s
const FM=v=>X(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v+''
for(let id of fs.readdirSync(I).sort()){let lines=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').trim().split('\n');val=[];ast=[];rf={};circ=[];for(let line of lines){let[ref,con]=line.split('\t');let k=(+ref.slice(1))*26+ref.charCodeAt()-65;con[0]=='='?(ast[k]=P(con.slice(1)),rf[k]=ref):val[k]=CO(con)}let deps={};for(let k in ast)WK(ast[k],deps[k]=[]);for(let u in ast){let s={[u]:1},q=[...deps[u]];while(q.length){let w=q.pop();if(w==u){circ[u]=1;break}if(!s[w]){s[w]=1;q.push(...deps[w])}}}let out='';for(let k in ast){let v;try{v=CV(k)}catch(e){v=e}out+=rf[k]+'\t'+FM(v)+'\n'}fs.mkdirSync(H+'/'+id,{recursive:true});fs.writeFileSync(H+'/'+id+'/values.txt',out)}