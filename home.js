(function(){
const st=document.createElement('style');
st.textContent=`
:root{--bg:#1f2226;--c:#2a2e33;--t:#e6e8ea;--p:#a9c1dc;--a:#52b6a8;--o:#e3a84f;--b:#3b4047;color-scheme:dark}
body{background:var(--bg);color:var(--t)}
header,nav{display:none!important}
#bar{position:sticky;top:0;z-index:9;display:flex;align-items:center;gap:12px;padding:10px 16px;background:rgba(31,34,38,.93);backdrop-filter:blur(8px);border-bottom:1px solid var(--b)}
#bar button{flex:none;border:1px solid var(--b);background:var(--c);color:var(--t);padding:7px 14px;border-radius:20px;font:inherit;font-size:.9rem}
#bar span{font-weight:600;color:var(--p);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
section{background:var(--c);border:1px solid var(--b);border-radius:14px;padding:4px 16px 16px;margin-top:14px}
h2{border-bottom:2px solid var(--a);padding-bottom:6px}
.box,details{background:#33373d;border-color:var(--b)}
th{background:#3a4048;color:var(--p)}
td,th{border-color:var(--b)}
pre{background:#16181b;border:1px solid var(--b)}
#home{display:none}#home.on{display:block}
.hero h1{font-size:2rem;color:var(--p);margin:26px 0 4px}
.hero p{opacity:.8;margin:0 0 18px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.card{display:flex;flex-direction:column;gap:4px;text-align:left;background:var(--c);border:1px solid var(--b);border-left:4px solid var(--a);color:var(--t);border-radius:12px;padding:12px;font:inherit}
.card i{font-style:normal;color:var(--a);font-weight:700}
.card b{color:var(--p);font-size:1.05rem}
.card small{opacity:.75;font-size:.8rem;line-height:1.35}
`;
document.head.append(st);

const D={
grafi:'Vertici, archi, tipi di grafo e vocabolario essenziale.',
eulero:'I ponti di Königsberg e il teorema di Eulero.',
matrice:'Dal disegno ai numeri: matrici e liste di adiacenza.',
logica:'0 e 1 come vero e falso: amici in comune e M².',
python:'Matrici e amicizie tradotte in codice.',
distanze:'Sei gradi di separazione, BFS e crescita esponenziale.',
pandemie:'Come un virus corre su un grafo e come fermarlo.',
dimostrazione:'Che cosa si può dimostrare sul mondo piccolo.',
esercizi:'Esercizi svolti e glossario.'};

const home=document.createElement('div');home.id='home';
home.innerHTML='<div class="hero"><h1>graph-i-nsight</h1><p>La matematica delle reti e dei contatti: dai ponti di Königsberg ai social network.</p></div><div class="grid"></div>';
document.querySelector('main').prepend(home);

const bar=document.createElement('div');bar.id='bar';
bar.innerHTML='<button>⌂ Home</button><span></span>';
document.querySelector('nav').before(bar);

function showHome(){
  S.forEach(x=>x.classList.remove('on'));
  home.classList.add('on');bar.style.display='none';
  history.replaceState(null,'',location.pathname+location.search);
  scrollTo(0,0);
}
bar.firstChild.onclick=showHome;

const og=go;
go=function(i){
  if(i<0)return showHome();
  home.classList.remove('on');og(i);
  bar.style.display='flex';
  bar.lastChild.textContent=S[i].querySelector('h2').textContent;
};

const g=home.querySelector('.grid');
S.forEach((x,i)=>{
  const b=document.createElement('button');b.className='card';
  b.innerHTML='<i>'+(i+1)+'</i><b>'+x.dataset.n+'</b><small>'+(D[x.id]||'')+'</small>';
  b.onclick=()=>go(i);g.append(b);
});

let h='';
try{h=new URL(performance.getEntriesByType('navigation')[0].name).hash}catch(e){}
const k=S.findIndex(x=>'#'+x.id===h);
k>=0?go(k):showHome();
})();
