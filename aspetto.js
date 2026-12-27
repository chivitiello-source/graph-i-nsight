(function(){
/* nome, sfondo, riquadri, testo, titoli, colore 1, colore 2, bordi */
const P={
chiara:[
['Carta','#f6f7f9','#ffffff','#1f2933','#1f4e79','#0f766e','#b45309','#d8dee6'],
['Cielo','#eef6fc','#ffffff','#172b3a','#075985','#0369a1','#c2410c','#cde0ee'],
['Menta','#eefaf5','#ffffff','#173229','#065f46','#047857','#a16207','#cbe8dc'],
['Salvia','#f2f5ee','#fcfdfa','#28301f','#3f5a2a','#557a3a','#9a5b13','#d8e0cc'],
['Lavanda','#f5f2fc','#ffffff','#261f3a','#4c1d95','#6d28d9','#b83280','#ded5f2'],
['Rosa','#fdf1f5','#ffffff','#3a1d2a','#9d174d','#be185d','#a85414','#f2d3df'],
['Pesca','#fff4ed','#fffdfb','#3b2316','#9a3412','#c2410c','#0f766e','#f3dacb'],
['Sabbia','#f7f1e3','#fdfaf2','#342b1a','#6b4a0f','#8a6212','#1d6f78','#e3d7ba'],
['Ciliegia','#fdf2f2','#ffffff','#371a1a','#991b1b','#b91c1c','#1d4ed8','#f1d4d4'],
['Indaco','#eff1fd','#ffffff','#1c2040','#3730a3','#4338ca','#b45309','#d5d9f4'],
['Contrasto','#ffffff','#ffffff','#000000','#00205b','#005a9c','#8a3b00','#555555']],
scura:[
['Notte blu','#0f1b2d','#17263d','#e5edf7','#9cc3f5','#3b82c4','#e8b257','#2a3d5c'],
['Oceano','#08232a','#0f333c','#e0f4f5','#8fdbe2','#128c96','#f0b45e','#1f4d58'],
['Foresta','#111f17','#1a2e22','#e4f0e6','#a8dbac','#3a8f58','#dcae52','#2d4a37'],
['Ametista','#1c1530','#2a2045','#ece6f8','#cbb5f5','#8257d6','#f0a868','#43346a'],
['Borgogna','#261016','#381a22','#f7e6e9','#f2aab8','#b83f5a','#e0ae5c','#572b36'],
['Caffè','#1f1712','#2f241c','#f1e9e1','#dcbc98','#a8713f','#8fc0a9','#4a3a2d'],
['Ardesia','#171b22','#232a34','#e8ebf0','#b6c2d6','#5b7bb0','#e09f67','#394352'],
['Tramonto','#22141f','#331f2e','#f8e9ee','#ffb59c','#d1603d','#e8c15a','#523247'],
['Oliva','#1b1d11','#292c1a','#eeefdf','#cfd68c','#7a8a2e','#e6a15c','#424729'],
['Grafite','#121212','#1e1e1e','#eeeeee','#ffffff','#6f7680','#d9a441','#383838'],
['Contrasto','#000000','#000000','#ffffff','#ffe066','#0a6cff','#ffb000','#aaaaaa']]};
const K=['--bg','--c','--t','--p','--a','--o','--b'],r=document.documentElement;
let scelta=null;
try{scelta=JSON.parse(localStorage.getItem('aspetto'))}catch(e){}

function applica(s){
const v=s&&P[s.m]&&P[s.m][s.i];
scelta=v?s:null;
K.forEach((k,j)=>v?r.style.setProperty(k,v[j+1]):r.style.removeProperty(k));
r.style.colorScheme=v&&s.m==='chiara'?'light':'dark';
try{localStorage.setItem('aspetto',JSON.stringify(scelta))}catch(e){}
}
applica(scelta);
let modo=scelta?scelta.m:'scura';

const btn=document.createElement('button'),pan=document.createElement('div');
btn.id='asp';btn.textContent='🎨 Aspetto';btn.setAttribute('aria-expanded','false');
pan.id='pan';pan.hidden=true;
document.body.append(btn,pan);

function disegna(){
pan.innerHTML='<button class="def"'+(scelta?'':' data-on')+'>Predefinita</button>'
+'<div class="modi">'+['chiara','scura'].map(m=>'<button data-m="'+m+'" aria-pressed="'+(m===modo)+'">Modalità '+m+'</button>').join('')+'</div>'
+'<div class="pal">'+P[modo].map((p,i)=>'<button data-i="'+i+'"'+(scelta&&scelta.m===modo&&scelta.i===i?' data-on':'')+'><i style="background:linear-gradient(135deg,'+p[1]+' 50%,'+p[5]+' 50%)"></i>'+p[0]+'</button>').join('')+'</div>';
}
function apri(si){pan.hidden=!si;btn.setAttribute('aria-expanded',si);if(si)disegna()}
btn.onclick=()=>apri(pan.hidden);
pan.onclick=e=>{
e.stopPropagation();
const b=e.target.closest('button');if(!b)return;
if(b.dataset.m)modo=b.dataset.m;
else applica(b.dataset.i?{m:modo,i:+b.dataset.i}:null);
disegna();
};
document.addEventListener('click',e=>{if(e.target!==btn&&!pan.contains(e.target))apri(false)});
})();

/* Libri al posto di "Aspetto" nei capitoli: aprono il glossario.
   Nel glossario diventano "Torna al capitolo". */
(function(){
const st=document.createElement('style');
st.textContent=`
body.ask #asp,body.ask #pan{display:none}
#libri{display:none;position:fixed;top:7px;right:12px;z-index:30;width:40px;height:40px;padding:7px;border-radius:50%;border:1px solid var(--a);background:var(--c);color:var(--t)}
#libri svg{display:block;width:100%;height:100%}
body:has(section.on) #libri{display:block}
body:has(section.on) #asp,body:has(section.on) #pan{display:none}
body:has(#glossario.on) #libri{display:none}
body.ritorno:has(#glossario.on) #libri{display:block;width:auto;padding:0 12px;border-radius:20px;font:600 13px system-ui;white-space:nowrap}
body.ritorno #cerca input{width:calc(100% - 160px)!important}`;
document.head.append(st);
const icona='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true">'
+'<rect x="3" y="4" width="4.5" height="17" rx="1" stroke="var(--a)"/>'
+'<rect x="8.5" y="7" width="4.5" height="14" rx="1" stroke="var(--o)"/>'
+'<path d="M14.2 6.2l4.2-1.1 4 14.8-4.2 1.1z"/>'
+'<path d="M3 8h4.5M8.5 11h4.5"/></svg>';
const b=document.createElement('button');
b.id='libri';
let da=null; /* capitolo di partenza e punto di lettura */

function mostra(){
const torna=da!==null;
document.body.classList.toggle('ritorno',torna);
if(torna)b.textContent='← Torna al capitolo';else b.innerHTML=icona;
b.setAttribute('aria-label',torna?'Torna al capitolo':'Apri il glossario');
}
mostra();
document.body.append(b);

b.onclick=()=>{
if(da===null){
const i=S.findIndex(s=>s.classList.contains('on')),g=S.findIndex(s=>s.id==='glossario');
if(i<0||g<0)return;
const punto={i,y:scrollY};
go(g);
da=punto;mostra();
}else{
const {i,y}=da;
da=null;mostra();
go(i);
scrollTo(0,y);
}
};

/* se esci dal glossario in un altro modo, tornano i libri */
new MutationObserver(()=>{
const on=document.querySelector('section.on');
if(da!==null&&(!on||on.id!=='glossario')){da=null;mostra()}
}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['class']});
})();
