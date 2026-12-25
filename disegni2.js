(function(){
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!==undefined)e.innerHTML=h;return e};
const st=el('style','',`
#cerca{position:sticky;top:0;z-index:20;height:52px;background:var(--bg);padding:7px 12px}
#cerca input{width:min(280px,75%);height:38px;border-radius:20px;border:1px solid var(--a);background:var(--c);color:var(--t);padding:0 14px;font:16px system-ui}
#ris{position:absolute;left:12px;right:12px;top:50px;max-width:460px;max-height:60vh;overflow:auto;background:var(--c);border:1px solid var(--b);border-radius:12px}
#ris:empty{display:none}
#ris button,#ris p{display:block;width:100%;margin:0;padding:8px 12px;text-align:left;background:none;border:0;border-bottom:1px solid var(--b);color:var(--t);font:14px system-ui}
#ris b{color:var(--a);display:block}
#bar{top:52px!important}
.trovato{outline:3px solid var(--o);border-radius:6px}
.quiz button,.lab button{display:block;margin:6px 0;padding:8px 14px;border-radius:18px;border:1px solid var(--b);background:var(--c);color:var(--t);font:inherit;text-align:left}
.quiz button.ok{background:#2a7d6f}.quiz button.no{background:#8a2f39}
.lab svg{width:100%;max-width:340px;touch-action:manipulation}`);
document.head.append(st);

/* id: [in parole semplici, approfondimento, domanda, risposte (la prima è giusta), spiegazione] */
const K={
grafi:['Un grafo è una mappa di «chi è collegato con chi»: punti (vertici) e linee (archi).','Con n vertici, un grafo semplice ha al massimo n(n−1)/2 archi: ognuno può unirsi agli altri n−1, ma ogni arco va contato una volta sola. Il grafo con tutti gli archi si dice <b>completo</b>. Un grafo connesso senza cicli è un <b>albero</b> e ha esattamente n−1 archi.','Quanti archi ha al massimo un grafo semplice con 5 vertici?',['10','20','25'],'5·4/2 = 10.'],
eulero:['Per passare una volta su ogni linea, da ogni punto intermedio devi poter entrare e uscire: le linee vanno a coppie.','Per trovare il percorso: con due vertici dispari parti da uno di essi. A ogni passo evita, se hai alternative, di percorrere un arco che spezzerebbe in due la parte ancora da visitare (metodo di Fleury).','Un grafo connesso ha gradi 2, 2, 3, 3. Che cosa esiste?',['Un cammino euleriano','Un circuito euleriano','Nessuno dei due'],'Ci sono esattamente due vertici dispari.'],
matrice:['È una tabella «sì o no»: 1 se due vertici sono collegati, 0 se non lo sono.','In un grafo semplice non orientato la matrice è simmetrica con zeri in diagonale: bastano le celle sopra la diagonale per ricostruirlo tutto.','Che cosa si ottiene sommando una riga?',['Il grado del vertice','Il numero di tutti gli archi','La distanza'],'Ogni 1 della riga è un vicino.'],
logica:['AND vuol dire «tutti e due», OR «almeno uno», NOT «il contrario».','In M², la cella [i][j] prova ogni possibile intermediario k e conta quelli per cui esistono sia i–k sia k–j. In M³ si contano i cammini di 3 passi, anche se ripassano sugli stessi archi.','Che cosa conta la cella [A][B] di M²?',['I cammini di lunghezza 2 da A a B','Gli amici di A','Gli archi tra A e B'],'Sono le strade con un solo vertice in mezzo.'],
python:['Il computer non vede il disegno: legge liste di numeri e segue le tue istruzioni.','La BFS con lista di adiacenza guarda ogni vertice una volta e ogni arco al massimo due: il lavoro cresce come V + E. Con la matrice controlla invece V × V celle.','In Python, qual è l’indice della prima riga?',['0','1','−1'],'Gli indici partono da 0.'],
pandemie:['Se ogni malato ne contagia in media più di uno, l’epidemia cresce; se meno di uno, tende a spegnersi.','Con R = 2 le generazioni sono circa 1, 2, 4, 8, 16: crescita esponenziale, finché restano persone suscettibili. Anche con R > 1 un focolaio può spegnersi per caso all’inizio.','Con p = 0,5 e k = 4, che cosa succede?',['R = 1,5: l’epidemia può crescere','R = 2: si ferma','R = 0,5: si spegne'],'R = p·(k−1) = 0,5·3.'],
maps:['La strada con meno incroci non è sempre la più veloce: contano i minuti.','Dijkstra tiene per ogni incrocio il miglior tempo trovato. Sceglie il più vicino non ancora chiuso e prova a migliorare i suoi vicini, finché arriva a destinazione.','Che cosa rende minimo Dijkstra?',['La somma dei pesi','Il numero di archi','Il grado dei vertici'],'Nella mappa i pesi sono i tempi.'],
distanze:['A ogni passaggio le persone raggiunte si moltiplicano: per questo bastano pochi passi.','Se ognuno porta c persone nuove, dopo k passi sono circa c<sup>k</sup>. Per raggiungerne N serve k ≈ log N / log c. È una stima: gli amici in comune rallentano la crescita.','Con 10 amici nuovi a testa, quante persone ci sono al livello 3?',['1.000','30','100'],'10·10·10 = 1.000.'],
reti:['Poche scorciatoie tra gruppi lontani rendono piccolo un mondo grande.','Il raggruppamento (clustering) è la frazione di coppie di tuoi amici che si conoscono. Una scorciatoia lo cambia poco, ma avvicina interi gruppi.','Che cosa accorcia molto le distanze?',['Pochi archi lunghi','Togliere archi','Più amici nello stesso gruppo'],'Sono i ponti del mondo piccolo.']};

Object.keys(K).forEach(id=>{
const s=document.getElementById(id);if(!s)return;
const [semp,appr,dom,risp,sp]=K[id],h=s.querySelector('h2');
h.after(el('div','box g','<p><b>In parole semplici:</b> '+semp+'</p>'));
s.append(el('details','','<summary>Approfondisci la teoria</summary><p>'+appr+'</p>'));
const q=el('div','box quiz','<p><b>Prova tu:</b> '+dom+'</p>'),out=el('p');
out.setAttribute('aria-live','polite');
risp.map((r,i)=>[r,i]).sort(()=>Math.random()-.5).forEach(([r,i])=>{
const b=el('button','',r);
b.onclick=()=>{q.querySelectorAll('button').forEach(x=>x.className='');b.className=i?'no':'ok';out.textContent=i?'Non ancora, riprova.':'Giusto! '+sp};
q.append(b)});
q.append(out);
const nx=s.querySelector('.nx');s.append(q);if(nx)s.append(nx);
if(nx)nx.before(s.querySelector(':scope>details:last-of-type'),q);
});

/* laboratorio: costruisci un grafo */
const g=document.getElementById('grafi');
if(g){
const lab=el('div','box lab','<p><b>Costruisci il tuo grafo:</b> tocca due punti per unirli o separarli.</p>'),v=el('div'),info=el('p');
const P=[[150,30],[260,110],[220,230],[80,230],[40,110]],N='ABCDE';
let E=new Set(),sel=null;
function draw(){
let h='';
E.forEach(k=>{const [a,b]=k.split('-');h+='<line class="e" x1="'+P[a][0]+'" y1="'+P[a][1]+'" x2="'+P[b][0]+'" y2="'+P[b][1]+'" stroke="var(--t)" stroke-width="3"/>'});
P.forEach(([x,y],i)=>h+='<g data-i="'+i+'"><circle cx="'+x+'" cy="'+y+'" r="24" fill="'+(sel===i?'#e9a23b':'#2a9d8f')+'"/><text class="nt" text-anchor="middle" x="'+x+'" y="'+(y+5)+'">'+N[i]+'</text></g>');
v.innerHTML='<svg viewBox="0 0 300 265">'+h+'</svg>';
const d=P.map((_,i)=>[...E].filter(k=>k.split('-').includes(''+i)).length);
const visti=new Set([0]),coda=[0];
while(coda.length){const i=coda.shift();P.forEach((_,j)=>{if(!visti.has(j)&&E.has(Math.min(i,j)+'-'+Math.max(i,j))){visti.add(j);coda.push(j)}})}
const con=visti.size===5,disp=d.filter(x=>x%2).length;
info.innerHTML='Gradi: '+d.map((x,i)=>N[i]+'='+x).join(', ')+'<br>Archi: '+E.size+' (somma dei gradi: '+2*E.size+')<br>Connesso: '+(con?'sì':'no')+'<br>Eulero: '+(!con?'prima collega tutti i punti':disp===0?'c’è un circuito':disp===2?'c’è un cammino':'nessun percorso');
}
v.onclick=e=>{const n=e.target.closest('g');if(!n)return;const i=+n.dataset.i;
if(sel===null)sel=i;else{if(sel!==i){const k=Math.min(i,sel)+'-'+Math.max(i,sel);E.has(k)?E.delete(k):E.add(k)}sel=null}draw()};
const r=el('button','','Ricomincia');r.onclick=()=>{E.clear();sel=null;draw()};
lab.append(v,info,r);
const nx=g.querySelector('.nx');nx?nx.before(lab):g.append(lab);draw();
}

/* figura delle reti (mondo piccolo) */
const s=document.getElementById('reti');
const par=s&&[...s.querySelectorAll('p')].find(x=>x.textContent.startsWith('Simulazione: 1.000'));
if(par){
const T=(x,y,t,a='')=>'<text x="'+x+'" y="'+y+'" '+a+'>'+t+'</text>';
const X=i=>45+i*300/11,Y=v=>170-v*155;
let b='<rect x="82" y="15" width="188" height="155" fill="var(--b)" opacity=".5"/>'+T(176,95,'mondo piccolo','class="m b s"');
[0,.5,1].forEach(v=>b+='<line x1="45" y1="'+Y(v)+'" x2="345" y2="'+Y(v)+'" stroke="var(--b)"/>'+T(40,Y(v)+4,v,'text-anchor="end" class="s"'));
['10⁻⁴','10⁻³','10⁻²','10⁻¹','10⁰'].forEach((t,i)=>b+=T(45+i*75,186,t,'class="m s"'));
const pl=(d,c)=>'<polyline fill="none" stroke="'+c+'" stroke-width="2.5" points="'+d.map((v,i)=>X(i)+','+Y(v)).join(' ')+'"/>';
b+=pl([1,1,1,.995,.99,.975,.95,.89,.78,.55,.19,.01],'#e9a23b')+pl([.96,.78,.66,.47,.33,.21,.145,.113,.09,.075,.065,.065],'#2a9d8f');
b+=T(195,200,'probabilità p di spostare un arco','class="m s"')+T(50,218,'verde: distanza L(p)/L(0)','class="s"')+T(200,218,'arancio: gruppi C(p)/C(0)','class="s"');
par.after(el('figure','','<svg viewBox="0 0 360 226">'+b+'</svg><figcaption>Fig. 9 – Poche scorciatoie accorciano le distanze e lasciano quasi intatti i gruppi. Curve approssimate.</figcaption>'));
}

/* barra di ricerca */
const box=el('div','','<input type="search" placeholder="🔍 Cerca nel sito" aria-label="Cerca nel sito"><div id="ris"></div>');
box.id='cerca';document.body.prepend(box);
const inp=box.firstChild,ris=box.lastChild;
const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
inp.oninput=()=>{
const q=norm(inp.value.trim());ris.innerHTML='';
if(q.length<2)return;
let n=0;
S.forEach((sec,i)=>{sec.querySelectorAll('h2,h3,p,li,tr,summary,pre').forEach(x=>{
const t=x.textContent,j=norm(t).indexOf(q);
if(j<0||n>=10)return;n++;
const b=el('button'),a=el('b'),c=el('span');
a.textContent=sec.dataset.n;c.textContent='…'+t.slice(Math.max(0,j-30),j+60)+'…';b.append(a,c);
b.onclick=()=>{ris.innerHTML='';inp.blur();go(i);
for(let d=x.closest('details');d;d=d.parentElement.closest('details'))d.open=true;
setTimeout(()=>{x.scrollIntoView({block:'center'});x.classList.add('trovato');setTimeout(()=>x.classList.remove('trovato'),2500)},60)};
ris.append(b)})});
if(!n)ris.innerHTML='<p>Nessun risultato: prova con un’altra parola.</p>';
};
})();
