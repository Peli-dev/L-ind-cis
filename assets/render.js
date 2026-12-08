/* Rendu partagé : cartes produits, verdict, tableau. Les données viennent soit du catalogue, soit de l'API (texte non fiable : tout est échappé). */
(function(){
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=v=>typeof v==='number'&&isFinite(v)?v:null;
const fr=n=>n.toLocaleString('fr-FR');
const dec=n=>String(n).replace('.',',');
const safeUrl=u=>{try{const x=new URL(u);return /^https?:$/.test(x.protocol)?x.href:null}catch{return null}};
const PRIOS={equilibre:['Équilibré',.45,.35,.2],perf:['La performance',.65,.3,.05],budget:['Mon budget',.3,.25,.45]};
const SHOPS=[['Fnac','https://www.fnac.com/SearchResult/ResultList.aspx?Search='],['Darty','https://www.darty.com/nav/recherche?text='],['Boulanger','https://www.boulanger.com/resultats?tr='],['Amazon','https://www.amazon.fr/s?k=']];

/* Score sur 10 : moyenne pondérée des parts disponibles (experts, acheteurs, prix). */
function score(list,prio){
  const w=PRIOS[prio]||PRIOS.equilibre;
  const prices=list.map(x=>num(x.price)).filter(p=>p>0);
  const minP=prices.length?Math.min(...prices):null;
  list.forEach(x=>{
    const ex=num(x.expert),cl=num(x.rating),p=num(x.price);
    x.val=minP&&p>0?minP/p*10:null;
    const parts=[[ex,w[1]],[cl===null?null:cl*2,w[2]],[x.val,w[3]]].filter(([v])=>v!==null);
    const tw=parts.reduce((s,[,k])=>s+k,0);
    x.sc=tw?Math.round(parts.reduce((s,[v,k])=>s+v*k,0)/tw*10)/10:null;
  });
  return list;
}
function mini(l,v,max,col){
  if(v===null)return `<div class="mini"><span>${l}</span><div class="bar"></div><b>–</b></div>`;
  return `<div class="mini"><span>${l}</span><div class="bar"><i data-w="${Math.min(100,v/max*100)}" style="background:${col}"></i></div><b>${dec(Math.round(v*10)/10)}</b></div>`;
}
function cards(el,list){
  const top=Math.max(...list.map(x=>x.sc??-1));
  el.innerHTML=list.map((x,k)=>{
    const win=x.sc!==null&&x.sc===top;
    const price=num(x.price)?`${fr(x.price)} € <small>${esc(x.priceNote||'prix indicatif')}</small>`:'<small>prix non trouvé</small>';
    return `<article class="card${win?' win':''}" style="animation-delay:${k*70}ms">
    ${win?'<span class="crown">Recommandé</span>':''}
    ${window.LIIllus&&LIIllus.svg(x._cat,x)?`<div class="ill">${LIIllus.svg(x._cat,x)}</div>`:''}
    <h3>${esc(x.name)}</h3>
    <div class="price">${price}</div>
    <div class="ring" data-p="${(x.sc??0)*10}"><div><span><strong>${x.sc===null?'–':x.sc.toFixed(1).replace('.',',')}</strong><br>sur 10</span></div></div>
    <div class="minis">${mini('Experts',num(x.expert),10,'var(--c1)')}${mini('Acheteurs',num(x.rating),5,'var(--c2)')}${mini('Prix',x.val,10,'var(--cy)')}</div>
    <p class="quip">${num(x.reviews)?fr(x.reviews)+' avis clients · ':''}${esc(x.quip?x.quip[0].toUpperCase()+x.quip.slice(1):'')}</p>
  </article>`}).join('');
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    el.querySelectorAll('.ring').forEach(r=>r.style.setProperty('--p',r.dataset.p));
    el.querySelectorAll('.bar i').forEach(b=>b.style.width=b.dataset.w+'%');
  }));
}
function table(el,list,specs){
  const bestOf=(vals,dir)=>{const v=vals.map(num);const ok=v.filter(x=>x!==null);if(ok.length<2)return[];const m=dir>0?Math.max(...ok):Math.min(...ok);return v.map(x=>x===m&&ok.some(o=>o!==m))};
  const row=(label,cells,flags=[])=>`<tr><th scope="row">${esc(label)}</th>${cells.map((t,i)=>`<td${flags[i]?' class="best"':''}>${t}</td>`).join('')}</tr>`;
  const ul=a=>Array.isArray(a)&&a.length?'<ul>'+a.map(t=>`<li>${esc(t)}</li>`).join('')+'</ul>':'–';
  let h=`<thead><tr><th></th>${list.map(x=>`<th scope="col">${esc(x.name)}</th>`).join('')}</tr></thead><tbody>`;
  h+=row('Prix indicatif',list.map(x=>num(x.price)?fr(x.price)+' €':'–'),bestOf(list.map(x=>x.price),-1));
  (specs||[]).forEach(s=>{
    const flags=list.map((_,i)=>Array.isArray(s.best)?s.best.includes(i):s.best===i);
    h+=row(s.label,list.map((_,i)=>esc(s.values?.[i]??'–')),flags);
  });
  h+=row('Note des experts',list.map(x=>num(x.expert)!==null?dec(x.expert)+' / 10':'–'),bestOf(list.map(x=>x.expert),1));
  h+=row('Avis clients',list.map(x=>num(x.rating)!==null?`${dec(x.rating)} / 5${num(x.reviews)?` <span style="color:var(--mut)">(${fr(x.reviews)})</span>`:''}`:'–'),bestOf(list.map(x=>x.rating),1));
  h+=row('On aime',list.map(x=>ul(x.pros)));
  h+=row('On aime moins',list.map(x=>ul(x.cons)));
  h+=row("Où l'acheter",list.map(x=>'<div class="buy">'+SHOPS.map(([s,u])=>`<a href="${u+encodeURIComponent(x.name)}" target="_blank" rel="noopener">${s}</a>`).join('')+'</div>'));
  el.innerHTML=h+'</tbody>';
}
function sources(el,list){
  const ok=(list||[]).map(s=>({t:s.title||s.url,u:safeUrl(s.url)})).filter(s=>s.u);
  el.innerHTML=ok.length?ok.map(s=>`<li><a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.t)}</a></li>`).join(''):'';
  el.closest('section')?.toggleAttribute('hidden',!ok.length);
}
let fadeT;
function verdict(el,text){
  clearTimeout(fadeT);el.classList.add('fade');
  fadeT=setTimeout(()=>{el.textContent=text||'';el.classList.remove('fade')},matchMedia('(prefers-reduced-motion: reduce)').matches?0:180);
}
function prioButtons(el,cur){el.innerHTML=Object.entries(PRIOS).map(([k,p])=>`<button type="button" data-prio="${k}" aria-pressed="${k===cur}">${p[0]}</button>`).join('')}
window.LI={esc,score,cards,table,sources,verdict,prioButtons,PRIOS};
})();
