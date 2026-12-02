import fs from'node:fs';
const E=process.env,I=E.MAKEFUN_INPUT_DIR??'/input',O=E.MAKEFUN_OUTPUT_DIR??'/output';
const e=c=>[c],X=v=>Array.isArray(v);
const nn=v=>typeof v=='number',ss=v=>typeof v=='string',bb=v=>typeof v=='boolean';
const TR=/\s*(\d+(?:\.\d+)?|"(?:[^"]|"")*"|[A-Za-z$][A-Za-z0-9_.$]*|<>|<=|>=|[-+*/^&=<>%(),:])/y;
const RR=/^\$?[A-Z]\$?[1-9]\d{0,2}$/;
function tk(s){s=s.trim();const o=[];let a=0;while(a<s.length){TR.lastIndex=a;const m=TR.exec(s);if(!m)throw 0;a=TR.lastIndex;const w=m[1];o.push(/^\d/.test(w)?['n',+w]:w[0]=='"'?['s',w.slice(1,-1).replaceAll('""','"')]:RR.test(w)&&!/[A-Za-z0-9_.(]/.test(s[a]||'')?['r',w.replaceAll('$','')]:/^[A-Za-z_]/.test(w)?['w',w.toUpperCase()]:['o',w]);}return o;}
function ps(s){const t=tk(s);let i=0;const o=v=>t[i]&&t[i][0]=='o'&&t[i][1]==v,et=v=>{if(!o(v))throw 0;i++;},S=[],Q=[];
const pr=()=>{const x=t[i++];if(!x)throw 0;
if(x[0]=='n'||x[0]=='s')return['l',x[1]];
if(x[0]=='r'){const p=[x[1].charCodeAt(0)-64,+x[1].slice(1)];let n=['c',p[0],p[1]];if(o(':')){i++;const b=pr();n=['g',Math.min(n[1],b[1]),Math.min(n[2],b[2]),Math.max(n[1],b[1]),Math.max(n[2],b[2])];Q.push(n);}else S.push(n);return n;}
if(x[0]=='w'){if(o('(')){i++;const A=[];if(!o(')'))do{A.push(ex(1));}while(o(',')&&i++);et(')');return['f',x[1],A];}if(x[1]=='TRUE'||x[1]=='FALSE')return['l',x[1]=='TRUE'];return['m',x[1]];}
if(x[1]=='('){const q=ex(1);et(')');return q;}throw 0;};
const un=()=>o('-')||o('+')?['u',t[i++][1],un()]:pr();
const P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const ex=p=>{let a=p>5?un():ex(p+1);if(p>5)while(o('%')){i++;a=['p',a];}while(t[i]&&t[i][0]=='o'&&P[t[i][1]]==p){const x=t[i++][1];a=['b',x,a,ex(p+1)];}return a;};
const y=ex(1);if(t[i])throw 0;return[y,S,Q];}
const DS=-2209161600000;
const df=(y,m,d)=>{const t=(Date.UTC(y,m-1,d)-DS)/864e5;return t==t?t|0:1/0;};
const cf=n=>new Date(DS+n*864e5).toISOString().slice(0,10).split('-').map(Number);
function rb(x){
const mp=new Map(),fm=[];
for(const ln of x.split('\n')){if(!ln)continue;const tb=ln.indexOf('\t'),c=ln.charCodeAt(0)-64,r=+ln.slice(1,tb),ct=ln.slice(tb+1),f=ct[0]=='=';let v;if(!f)v=ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;const d={ref:ln.slice(0,tb),c,r,f,v};mp.set(r*32+c,d);if(f){const q=ps(ct.slice(1));d.a=q[0];d.s=q[1];d.g=q[2];fm.push(d);}}
const dp=x=>{const o=[];for(const z of x.s){const g=mp.get(z[2]*32+z[1]);if(g?.f)o.push(g);}for(const a of x.g)for(const g of fm)if(g.c>=a[1]&&g.c<=a[3]&&g.r>=a[2]&&g.r<=a[4])o.push(g);return o;};
for(const f of fm){const sn=new Set(),st=dp(f);while(st.length){const z=st.pop();if(z==f){f.ci=1;break;}if(sn.has(z))continue;sn.add(z);st.push(...dp(z));}}
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const th=v=>{throw v};
const N=v=>nn(v)?v:v===null?0:X(v)?th(v):bb(v)?+v:(m=>m?m[2]=='%'?+m[1]/100:+m[1]:th(e('#VALUE!')))(NR.exec(v));
const T=v=>ss(v)?v:v===null?'':X(v)?th(v):bb(v)?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const B=v=>bb(v)?v:X(v)?th(v):v===null?false:nn(v)?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:th(e('#VALUE!')))(v.toUpperCase());
const rk=v=>nn(v)?0:ss(v)?1:2;
const kk=(v,t)=>v===null?(nn(t)?[0,0]:ss(t)?[1,'']:[2,0]):nn(v)?[0,v]:ss(v)?[1,v.toLowerCase()]:[2,v?1:0];
const or=(a,b)=>{const x=kk(a,b),y=kk(b,a);return x[0]-y[0]||(x[1]<y[1]?-1:x[1]>y[1]?1:0);};
const fn=x=>Number.isFinite(x)?x:th(e('#NUM!'));
const wh=Math.trunc;
const wn=a=>wh(N(ev(a)));
const V=(c,r)=>{const x=mp.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.ci)return e('#CIRC!');if(x.v===undefined){try{x.v=ev(x.a);if(x.v===null)x.v=0;}catch(er){x.v=er}}return x.v;};
const rc=n=>n[0]=='g'?n:n[0]=='c'?['g',n[1],n[2],n[1],n[2]]:null;
const cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o;};
const ns=a=>{const o=[];for(const g of a){const q=rc(g);if(q){for(const v of cs(q)){if(X(v))throw v;if(nn(v))o.push(v);}}else o.push(N(ev(g)));}return o;};
const sm=a=>{const x=ns(a);return[x.reduce((p,v)=>p+v,0),x.length];};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||X(x)||rk(x)!=rk(v))continue;const o=or(x,v);if(o==0&&t==0)return k;if(t!=0){if(t==1?o<=0:o>=0)f=k;else break;}}return f;};
const ac=(a,l,h)=>a.length<l||a.length>h;
const pt=(a,k)=>{if(ac(a,1,1))th(e('#VALUE!'));let n=Math.floor(N(ev(a[0])));if(n<61||n>2958465)th(e('#NUM!'));return cf(n)[k];};
const sd=(a,l)=>{if(ac(a,1,2))th(e('#VALUE!'));const t=T(ev(a[0]));const n=a.length==2?wn(a[1]):1;if(n<0)th(e('#VALUE!'));return l?t.slice(0,n):n==0?'':t.slice(-n);};
const mm=(a,f)=>{const x=ns(a);return x.length?f(...x):0;};
const F={
SUM:a=>fn(sm(a)[0]),
AVERAGE:a=>{const r=sm(a);if(!r[1])th(e('#DIV/0!'));return fn(r[0]/r[1]);},
MIN:a=>mm(a,Math.min),MAX:a=>mm(a,Math.max),
COUNT:a=>{let n=0;for(const g of a){const q=rc(g);if(q){for(const v of cs(q))if(nn(v))n++;continue;}let v=null;try{v=ev(g)}catch{}if(nn(v))n++;else if(bb(v)||ss(v)&&NR.test(v))n++;}return n;},
IF:a=>{if(ac(a,2,3))th(e('#VALUE!'));const c=B(ev(a[0]));return c?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{if(ac(a,3,4))th(e('#VALUE!'));const v=ev(a[0]);if(v===null)th(e('#N/A'));const q=rc(a[1]);if(!q)th(e('#VALUE!'));const c=wn(a[2]);const p=a.length==4?B(ev(a[3])):true;if(c<1)th(e('#VALUE!'));if(c>q[3]-q[1]+1)th(e('#REF!'));const k=lk(v,cs(['g',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)th(e('#N/A'));return V(q[1]+c-1,q[2]+k);},
INDEX:a=>{if(ac(a,2,3))th(e('#VALUE!'));const q=rc(a[0]);if(!q)th(e('#VALUE!'));let r=wn(a[1]);let c=1;if(a.length==3)c=wn(a[2]);else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)th(e('#VALUE!'));if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)th(e('#REF!'));return V(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{if(ac(a,2,3))th(e('#VALUE!'));const v=ev(a[0]);if(v===null)th(e('#N/A'));const q=rc(a[1]);if(!q)th(e('#VALUE!'));let t=1;if(a.length==3)t=Math.sign(wn(a[2]));if(q[2]!=q[4]&&q[1]!=q[3])th(e('#N/A'));const k=lk(v,cs(q),t);if(k<0)th(e('#N/A'));return k+1;},
CONCAT:a=>{let s='';for(const g of a){const q=rc(g);for(const v of q?cs(q):[ev(g)])s+=T(v);}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(ac(a,1,1))th(e('#VALUE!'));return T(ev(a[0])).length;},
DATE:a=>{if(ac(a,3,3))th(e('#VALUE!'));const p=[];for(const g of a)p.push(wn(g));const y=p[0],m=p[1],d=p[2];if(y<1900||y>9999)th(e('#NUM!'));const s=df(y,m,1)+d-1;if(s<61||s>2958465)th(e('#NUM!'));return s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function bn(op,a,b){if(op=='&')return T(a)+T(b);if('<=>'.includes(op[0])){const o=or(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}const x=N(a),y=N(b);if(op!='/'&&op!='^')return fn(op=='+'?x+y:op=='-'?x-y:x*y);if(op=='/'){if(!y)th(e('#DIV/0!'));return fn(x/y);}if(x==0&&y==0)th(e('#NUM!'));if(x==0&&y<0)th(e('#DIV/0!'));const p=x**y;if(Number.isNaN(p))th(e('#NUM!'));return fn(p);}
function ev(n){if(n[0]=='l')return n[1];if(n[0]=='c'){const v=V(n[1],n[2]);if(X(v))throw v;return v;}if(n[0]=='g')th(e('#VALUE!'));if(n[0]=='m')th(e('#NAME?'));if(n[0]=='u'){const v=ev(n[2]);if(n[1]=='+')return v;const x=N(v);return x==0?0:-x;}if(n[0]=='p')return N(ev(n[1]))/100;if(n[0]=='f'){const f=F[n[1]];const r=f?f(n[2]):e('#NAME?');if(X(r))throw r;return r;}return bn(n[1],ev(n[2]),ev(n[3]));}
const fv=v=>X(v)?v[0]:bb(v)?(v?'TRUE':'FALSE'):ss(v)?JSON.stringify(v):v===null?'0':''+v;
return fm.map(x=>x.ref+'\t'+fv(V(x.c,x.r))+'\n').join('');}
for(const id of fs.readdirSync(I).sort()){const t=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8');fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',rb(t));}
