(function(){
const C='#2a9d8f',N='#3b6ea8',O='#e9a23b',R='#d64550',PI=Math.PI;
document.title='graph-i-nsight';
const h1=document.querySelector('h1');if(h1)h1.textContent='graph-i-nsight';
const sub=document.querySelector('header p');
if(sub)sub.textContent='La matematica delle reti e dei contatti: guida alla teoria dei grafi';
const st=document.createElement('style');
st.textContent='figure{margin:16px 0;text-align:center}figure svg{width:100%;max-width:460px;height:auto}figcaption{font-size:.82rem;opacity:.8;font-style:italic;margin-top:4px}svg text{fill:var(--t);font:12px system-ui,sans-serif}svg .nt{fill:#fff;font-weight:700;text-anchor:middle}svg .m{text-anchor:middle}svg .b{font-weight:700}svg .e{stroke:var(--t);stroke-width:2;fill:none;opacity:.65}svg .f{fill:var(--t)}svg .s{font-size:10.5px}';
document.head.append(st);

const T=(x,y,t,a='')=>`<text x="${x}" y="${y}" ${a}>${t}</text>`;
const nd=(x,y,l,c,r=14)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`+(l?`<text class="nt" x="${x}" y="${y+4}">${l}</text>`:'');
const ln=(a,b,c,d,x='')=>`<line class="e" x1="${a}" y1="${b}" x2="${c}" y2="${d}" ${x}/>`;
const mk=id=>`<defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="f"/></marker></defs>`;
const sv=(h,b)=>`<svg viewBox="0 0 360 ${h}" role="img">${b}</svg>`;
const col=c=>`style="fill:${c}"`;
function add(id,k,svg,cap,before){
  const s=document.getElementById(id);if(!s)return;
  const e=[...s.querySelectorAll('h2,h3,p')].find(x=>x.textContent.startsWith(k));
  if(!e)return;
  const f=document.createElement('figure');
  f.innerHTML=svg+'<figcaption>'+cap+'</figcaption>';
  before?e.before(f):e.after(f);
}

/* Fig 1 - tre tipi di grafo */
(function(){
  let b=mk('a1');
  ['1) Non orientato','2) Orientato','3) Pesato'].forEach((t,i)=>b+=T(i*120+60,14,t,'class="m b"'));
  b+=ln(20,40,100,40)+ln(20,40,20,105)+ln(100,40,100,105)+ln(20,105,100,105);
  const m='marker-end="url(#a1)"';
  b+=ln(156,40,204,40,m)+ln(220,56,220,89,m)+ln(204,105,156,105,m)+ln(140,89,140,56,m);
  b+=ln(260,40,340,40)+ln(260,40,260,105)+ln(340,40,340,105)+ln(260,105,340,105);
  const w=(x,y,v)=>`<rect x="${x-9}" y="${y-9}" width="18" height="18" rx="3" fill="var(--c)" stroke="${R}"/><text class="m b" x="${x}" y="${y+4}" ${col(R)}>${v}</text>`;
  b+=w(300,40,4)+w(260,72,2)+w(340,72,7)+w(300,105,3);
  const sq=(o,c)=>nd(o+20,40,'A',c)+nd(o+100,40,'B',c)+nd(o+20,105,'C',c)+nd(o+100,105,'D',c);
  b+=sq(0,C)+sq(120,N)+sq(240,O);
  add('grafi','I tre tipi',sv(130,b),'Fig. 1 – Lo stesso insieme di vertici può essere collegato in modi diversi.');
})();

/* Fig 2 - Königsberg */
(function(){
  let b='';
  b+=`<path class="e" d="M110,100Q156,76 180,30"/><path class="e" d="M110,100Q134,54 180,30"/>`;
  b+=`<path class="e" d="M110,100Q156,124 180,170"/><path class="e" d="M110,100Q134,146 180,170"/>`;
  b+=ln(110,100,270,100);
  b+=`<path class="e" d="M180,30Q245,38 270,100"/><path class="e" d="M180,170Q245,162 270,100"/>`;
  b+=nd(110,100,'A',O)+nd(180,30,'B',N)+nd(180,170,'C',N)+nd(270,100,'D',N);
  b+=T(94,96,'isola','class="b" text-anchor="end" '+col(O))+T(94,112,'grado 5','text-anchor="end"');
  b+=T(162,34,'riva nord · grado 3','text-anchor="end"')+T(162,174,'riva sud · grado 3','text-anchor="end"');
  b+=T(288,96,'zona est')+T(288,112,'grado 3');
  b+=T(180,198,'7 ponti = 7 archi | somma dei gradi: 5+3+3+3 = 14 = 2×7','class="m s"');
  add('eulero','Il grafo di K',sv(206,b),'Fig. 2 – Il grafo di Königsberg (multigrafo: due coppie di ponti sono archi paralleli).');
})();

/* Fig 3 - esempio con diagonali */
(function(){
  let b=mk('a3');
  b+=T(80,14,'4 dispari → impossibile','class="m b s" '+col(R));
  b+=T(280,14,'2 dispari → cammino possibile','class="m b s" '+col(C));
  b+=ln(40,35,120,35)+ln(120,35,120,105)+ln(40,105,120,105)+ln(40,35,40,105)+ln(40,35,120,105)+ln(120,35,40,105);
  b+=nd(40,35,'1',R)+nd(120,35,'2',R)+nd(40,105,'4',R)+nd(120,105,'3',R);
  const m='marker-end="url(#a3)"';
  b+=ln(256,35,304,35,m)+ln(320,51,320,89,m)+ln(304,105,256,105,m)+ln(240,89,240,51,m)+ln(252,45.5,308,94.5,m);
  const g=(x,y,v)=>T(x,y,v,'class="m b" '+col(O));
  b+=g(280,27,'①')+g(334,74,'②')+g(280,122,'③')+g(226,74,'④')+g(268,80,'⑤');
  b+=nd(240,35,'1',O)+nd(320,35,'2',N)+nd(240,105,'4',N)+nd(320,105,'3',O);
  add('eulero','Quadrato con le due',sv(140,b),'Fig. 3 – Tolta una diagonale, restano due vertici dispari (1 e 3): il cammino euleriano esiste e va da 1 a 3.');
})();

/* Fig 5 - BFS */
(function(){
  const cx=180,cy=112;let l='',n='';
  l+=`<circle cx="${cx}" cy="${cy}" r="50" fill="none" stroke="${C}" stroke-dasharray="4 3"/>`;
  l+=`<circle cx="${cx}" cy="${cy}" r="96" fill="none" stroke="${O}" stroke-dasharray="4 3"/>`;
  for(let k=0;k<6;k++){
    const a=(k*60-90)*PI/180,x1=cx+50*Math.cos(a),y1=cy+50*Math.sin(a);
    l+=ln(cx,cy,x1,y1);
    n+=nd(x1,y1,'',C,7);
    [-16,16].forEach(d=>{
      const a2=a+d*PI/180,x2=cx+96*Math.cos(a2),y2=cy+96*Math.sin(a2);
      l+=ln(x1,y1,x2,y2);n+=nd(x2,y2,'',O,5);
    });
  }
  n+=nd(cx,cy,'Tu',R);
  const t=T(8,200,'livello 1: amici','class="b s" '+col(C))+T(8,214,'livello 2: amici di amici','class="b s" '+col(O));
  add('distanze','Come si calcola',sv(224,l+n+t),'Fig. 5 – Ogni livello aggiunge gli amici dei nodi del livello precedente (visita in ampiezza, BFS).');
})();

/* Fig 6 - crescita esponenziale */
(function(){
  const V=[40,1600,64000,2.56e6,1.02e8,4.1e9],L=['40','1.600','64.000','2,56 mln','102 mln','4,1 mld'];
  const y=v=>180-(Math.log10(v)-1)*16;
  let b='';
  ['10¹','10³','10⁵','10⁷','10⁹','10¹¹'].forEach((t,i)=>{
    const yy=180-i*32;
    b+=`<line x1="42" y1="${yy}" x2="350" y2="${yy}" stroke="var(--b)"/>`+T(38,yy+4,t,'text-anchor="end" class="s"');
  });
  V.forEach((v,i)=>{
    const x=52+i*48,top=y(v),c=i==5?O:C;
    b+=`<rect x="${x}" y="${top}" width="34" height="${180-top}" fill="${c}"/>`;
    if(i==5)b+=T(x+17,top+16,L[i],'class="m b s" style="fill:#fff"');
    else b+=T(x+17,top-4,L[i],'class="m b s"');
    b+=T(x+17,196,i+1,'class="m"');
  });
  const py=y(8e9);
  b+=`<line x1="42" y1="${py}" x2="350" y2="${py}" stroke="${R}" stroke-width="2" stroke-dasharray="5 4"/>`;
  b+=T(46,py-5,'popolazione mondiale ≈ 8 miliardi','class="b s" '+col(R));
  b+=T(196,212,'livello (passaggi) · persone raggiunte in scala logaritmica','class="m s"');
  add('distanze','Con 40 amici per persona',sv(220,b),'Fig. 6 – Con 40 amici per persona, al sesto livello si raggiungono oltre 4 miliardi di persone; al settimo si supera la popolazione mondiale.');
})();

/* Fig 7 - pandemia e hub */
(function(){
  const Rn=[[15,40],[45,22],[20,95],[52,92]],Gn=[[128,28],[160,48],[130,95],[165,90]],P=[90,62];
  const grp=(arr,o,c)=>{let s='';
    for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)s+=ln(o+arr[i][0],arr[i][1],o+arr[j][0],arr[j][1]);
    return s;};
  const dots=(o)=>Rn.map(p=>nd(o+p[0],p[1],'',R,7)).join('')+Gn.map(p=>nd(o+p[0],p[1],'',C,7)).join('');
  let b=T(95,12,'Prima: P collega i due gruppi','class="m b s"')+T(285,12,'Dopo: P isolato → due componenti','class="m b s"');
  const hub=[Rn[1],Rn[3],Gn[0],Gn[2]];
  b+=grp(Rn,0)+grp(Gn,0);
  hub.forEach(p=>b+=ln(P[0],P[1],p[0],p[1]));
  b+=dots(0)+nd(P[0],P[1],'P',O,13);
  b+=grp(Rn,190)+grp(Gn,190);
  hub.forEach(p=>b+=ln(190+P[0],P[1],190+p[0],p[1],'stroke-dasharray="3 3" style="opacity:.3"'));
  b+=dots(190)+nd(190+P[0],P[1],'P','#9aa5b1',13);
  b+=T(225,125,'focolaio','class="m b s" '+col(R))+T(335,125,'gruppo salvo','class="m b s" '+col(C));
  add('pandemie','Un virus si diffonde',sv(135,b),'Fig. 7 – Isolare l’hub P spezza la rete in due componenti che non comunicano più.');
})();

/* Fig 8 - palle che si sovrappongono */
(function(){
  let b=`<rect x="10" y="10" width="340" height="150" rx="10" fill="none" stroke="var(--b)" stroke-width="2"/>`;
  b+=T(20,28,'tutti gli N vertici','class="s"');
  b+=`<circle cx="140" cy="90" r="60" fill="${C}" fill-opacity=".3" stroke="${C}"/>`;
  b+=`<circle cx="220" cy="90" r="60" fill="${O}" fill-opacity=".3" stroke="${O}"/>`;
  b+=T(112,58,'Bᵣ(u)','class="m b"')+T(112,72,'più di N/2','class="m s"');
  b+=T(248,58,'Bᵣ(v)','class="m b"')+T(248,72,'più di N/2','class="m s"');
  b+=nd(120,92,'u',N,11)+nd(180,92,'w',R,11)+nd(240,92,'v',N,11);
  b+=T(180,150,'si sovrappongono','class="m b s" '+col(R));
  add('dimostrazione','Applicazione. N = 8·109 e',sv(170,b),'Fig. 8 – Le due «palle» di raggio r hanno più di metà dei vertici ciascuna: devono sovrapporsi.',true);
})();

/* Fig 9 - Watts-Strogatz */
(function(){
  const Ld=[.96,.78,.66,.47,.33,.21,.145,.113,.09,.075,.065,.065],Cd=[1,1,1,.995,.99,.975,.95,.89,.78,.55,.19,.01];
  const X=i=>45+i*300/11,Y=v=>170-v*155;
  let b=`<rect x="82" y="15" width="188" height="155" fill="var(--b)" opacity=".5"/>`;
  b+=T(176,95,'mondo piccolo','class="m b s"');
  [0,.5,1].forEach(v=>{b+=`<line x1="45" y1="${Y(v)}" x2="345" y2="${Y(v)}" stroke="var(--b)"/>`+T(40,Y(v)+4,v,'text-anchor="end" class="s"');});
  ['10⁻⁴','10⁻³','10⁻²','10⁻¹','10⁰'].forEach((t,i)=>b+=T(45+i*75,186,t,'class="m s"'));
  const pl=(d,c)=>`<polyline fill="none" stroke="${c}" stroke-width="2.5" points="${d.map((v,i)=>X(i)+','+Y(v)).join(' ')}"/>`+d.map((v,i)=>`<circle cx="${X(i)}" cy="${Y(v)}" r="3" fill="${c}"/>`).join('');
  b+=pl(Cd,O)+pl(Ld,C);
  b+=T(195,200,'probabilità p di spostare un arco (scorciatoia)','class="m s"');
  b+=`<circle cx="60" cy="214" r="4" fill="${C}"/>`+T(68,218,'distanza media L(p)/L(0)','class="s"');
  b+=`<circle cx="210" cy="214" r="4" fill="${O}"/>`+T(218,218,'raggruppamento C(p)/C(0)','class="s"');
  add('dimostrazione','Simulazione: 1.000',sv(226,b),'Fig. 9 – Con p ≈ 3,5% la distanza media passa da 50,5 a 5,7 (−89%), mentre il raggruppamento resta all’89% del valore iniziale. Curve ridisegnate in modo approssimativo.');
})();
})();
