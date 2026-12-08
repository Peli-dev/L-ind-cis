/* Comparaison instantanée à partir du catalogue (sans IA) + recherche dans le catalogue. */
(function(){
const D=window.CATALOGUE;
const fr=n=>n.toLocaleString('fr-FR');
const dec=n=>String(n).replace('.',',');
const cap=t=>t[0].toUpperCase()+t.slice(1);
const norm=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,' ').trim();

/* Tous les produits, avec leur référence "rayon:index". */
const ALL=Object.entries(D).flatMap(([c,cat])=>cat.items.map((x,i)=>({...x,ref:c+':'+i,cat:c})));
const byRef=r=>ALL.find(x=>x.ref===r)||null;

/* Retrouve un produit du catalogue à partir d'un texte tapé librement. */
function find(text){
  const t=norm(text);if(t.length<2)return null;
  return ALL.find(x=>norm(x.n)===t)||ALL.find(x=>norm(x.n).includes(t)&&t.length>=4)||ALL.find(x=>t.includes(norm(x.n)))||null;
}

/* Suggestions pour un champ : même rayon si connu, filtres, tri, exclusions. */
function suggest({text='',cat=null,brand='',facet='',sort='score',exclude=[]}){
  const t=norm(text);
  let list=ALL.filter(x=>(!cat||x.cat===cat)&&!exclude.includes(x.ref));
  if(brand)list=list.filter(x=>x.b===brand);
  if(facet&&cat){const k=D[cat].facet[0];list=list.filter(x=>x.v[k]===facet)}
  if(t)list=list.filter(x=>norm(x.n+' '+x.b+' '+D[x.cat].l).includes(t));
  const s={score:(a,b)=>b.ex+b.cl*2-(a.ex+a.cl*2),prix:(a,b)=>a.p-b.p,prixd:(a,b)=>b.p-a.p}[sort]||(()=>0);
  if(!cat&&!t&&!brand){/* sans rayon : un produit phare par rayon */
    return Object.keys(D).map(c=>ALL.filter(x=>x.cat===c&&!exclude.includes(x.ref)).sort(s)[0]).filter(Boolean).slice(0,6);
  }
  return list.sort(s).slice(0,6);
}
function brands(cat){return [...new Set(ALL.filter(x=>!cat||x.cat===cat).map(x=>x.b))].sort()}
function facetValues(cat){if(!cat)return[];const k=D[cat].facet[0];return [...new Set(D[cat].items.map(x=>x.v[k]))]}

function joke(d){return d<40?"de quoi s'offrir une bonne pizza":d<150?"de quoi s'offrir un bon restaurant":d<400?'de quoi faire un plus joli cadeau à Noël':d<800?'de quoi partir en week-end':"de quoi s'offrir des vacances, ou presque"}

/* Construit un résultat au même format que l'API à partir de produits du catalogue. */
function build(refs,crit={}){
  const items=refs.map(byRef);const cat=items[0].cat,C=D[cat];
  const products=items.map(x=>({name:x.n,price:x.p,priceNote:'prix indicatif',expert:x.ex,rating:x.cl,reviews:x.nb,pros:x.plus,cons:x.moins,quip:x.q+'.',s:x.s,q:x.q,v:x.v,b:x.b,_cat:x.cat}));
  const specs=C.specs.map(([k,lab,u='',d])=>{
    const vals=items.map(x=>x.v[k]);let best=[];
    const nums=vals.every(v=>typeof v==='number');
    if(d&&nums){const m=d>0?Math.max(...vals):Math.min(...vals);if(vals.some(v=>v!==m))best=vals.map((v,i)=>v===m?i:-1).filter(i=>i>=0)}
    else if(vals.includes('Non')&&vals.includes('Oui'))best=vals.map((v,i)=>v==='Oui'?i:-1).filter(i=>i>=0);
    return{label:lab,values:vals.map(v=>typeof v==='number'?dec(fr(v))+u:v+(u&&!nums&&u==='"'?u:'')),best,k,d,u,nums};
  });
  return{products,specs,sources:[],local:true,cat,crit,verdict:null};
}
function verdict(res,prio){
  const C=D[res.cat],l=res.products,crit=res.crit||{};
  const s=[...l].sort((a,b)=>b.sc-a.sc),w=s[0],r=s[1],gap=Math.round((w.sc-r.sc)*10)/10;
  const cheap=[...l].sort((a,b)=>a.price-b.price)[0];
  let t='';
  const fk=C.facet[0];
  if(crit.facet){
    const off=l.filter(x=>x.v[fk]!==crit.facet);
    if(off.length===l.length)t+=`Petite précision avant de commencer : vous cherchez un modèle « ${crit.facet.toLowerCase()} », et aucun de ces produits ne l'est. On les compare quand même, mais regardez aussi nos suggestions dans ce type. `;
    else if(off.length)t+=`Petite précision : vous cherchez un modèle « ${crit.facet.toLowerCase()} », or ${off.map(x=>x.s).join(' et ')} ${off.length>1?'sont':'est'} ${off.map(x=>String(x.v[fk]).toLowerCase()).filter((v,i,a)=>a.indexOf(v)===i).join(' / ')}. Ça change la donne, gardez-le en tête. `;
  }
  t+=gap<.3?`Entre ${w.s} et ${r.s}, c'est un mouchoir de poche : ${dec(gap)} point d'écart. `:`${cap(w.s)} l'emporte avec ${dec(w.sc)} sur 10. `;
  t+=`Pour résumer, ${w.s}, c'est ${w.q}. Et ${r.s} ? ${cap(r.q)}. `;
  let bs=null,ratio=1.25;
  res.specs.filter(x=>x.d&&x.nums).forEach(sp=>{const v=l.map(x=>x.v[sp.k]),hi=Math.max(...v),lo=Math.min(...v);if(lo>0&&hi/lo>ratio){ratio=hi/lo;bs=sp}});
  if(bs){const o=[...l].sort((a,b)=>(b.v[bs.k]-a.v[bs.k])*bs.d);t+=`Le détail qui compte : ${o[0].s} affiche ${dec(fr(o[0].v[bs.k]))}${bs.u} (${bs.label.toLowerCase()}), contre ${dec(fr(o.at(-1).v[bs.k]))}${bs.u} pour ${o.at(-1).s}. `}
  if(s.length>2){const last=s.at(-1);t+=`${cap(last.s)} ferme la marche, ${last.price>cheap.price*1.3?"surtout parce que la facture pique un peu pour ce qu'on obtient":'malgré un prix plutôt doux'}. `}
  t+=cheap===w?"Et en plus c'est le moins cher. Pour une fois, pas besoin d'hésiter : profitez-en, ça n'arrive pas souvent ici.":`Notre conseil : si votre budget suit, prenez ${w.s}. Si chaque euro compte, ${cheap.s} vous fait économiser ${fr(w.price-cheap.price)} €, ${joke(w.price-cheap.price)}, sans gros regret.`;
  return t;
}
window.LIC={D,ALL,byRef,find,suggest,brands,facetValues,build,verdict};
})();
