const S=[...document.querySelectorAll('section')],nav=document.querySelector('nav');
function go(i){
  S.forEach((s,k)=>{s.classList.toggle('on',k===i);nav.children[k].classList.toggle('on',k===i)});
  nav.children[i].scrollIntoView({inline:'center',block:'nearest'});
  window.scrollTo(0,0);
  history.replaceState(null,'','#'+S[i].id);
}
S.forEach((s,i)=>{
  const b=document.createElement('button');
  b.textContent=s.dataset.n;b.onclick=()=>go(i);nav.append(b);
  const d=document.createElement('div');d.className='nx';
  const p=document.createElement('button');p.textContent='← Indietro';p.onclick=()=>go(i-1);
  const n=document.createElement('button');n.textContent='Avanti →';n.onclick=()=>go(i+1);
  d.append(i?p:document.createElement('span'));
  if(i<S.length-1)d.append(n);
  s.append(d);
});
go(Math.max(0,S.findIndex(s=>'#'+s.id===location.hash)));
