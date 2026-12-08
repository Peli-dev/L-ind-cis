/* Illustrations produits : esquisses au trait, monochromes (currentColor), dans le même style que le logo.
   Une par type de produit. En attendant les vraies photos fournies par les flux d'affiliation. */
(function(){
const S=(body,label)=>`<svg viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${label}">${body}</svg>`;
const ART={
 tv:S(`<rect x="18" y="12" width="84" height="48" rx="2"/><path d="M22 16h76v40H22z" stroke-width="1" opacity=".45"/><path d="M30 50l14-16 10 10 8-6 16 12" stroke-width="1.2" opacity=".7"/><circle cx="84" cy="25" r="4" stroke-width="1.2" opacity=".7"/><path d="M52 60l-4 8M68 60l4 8M42 68h36"/>`,'Téléviseur'),
 casque:S(`<path d="M34 50V40c0-15 11.6-26 26-26s26 11 26 26v10"/><path d="M38 40c0-12 9.8-22 22-22s22 10 22 22" stroke-width="1" opacity=".45"/><rect x="26" y="44" width="14" height="24" rx="6"/><rect x="80" y="44" width="14" height="24" rx="6"/><path d="M30 50v12M90 50v12" stroke-width="1" opacity=".5"/>`,'Casque audio'),
 ecouteurs:S(`<rect x="40" y="40" width="40" height="28" rx="12"/><path d="M40 52h40" stroke-width="1" opacity=".5"/><circle cx="60" cy="47" r="1" stroke-width="1.6"/><path d="M36 14c-6 0-10 4-10 9s4 9 9 9c2 0 3-1 3-3V18c0-2-1-4-2-4zM38 30l-2 10" /><path d="M84 14c6 0 10 4 10 9s-4 9-9 9c-2 0-3-1-3-3V18c0-2 1-4 2-4zM82 30l2 10"/>`,'Écouteurs sans fil'),
 clavier:S(`<rect x="12" y="24" width="96" height="36" rx="4"/>${[0,1,2].map(r=>Array.from({length:12-r},(_,i)=>`<rect x="${17+r*3+i*7.5}" y="${29+r*8}" width="5.5" height="5.5" rx="1" stroke-width="1"/>`).join('')).join('')}<rect x="36" y="53" width="48" height="4" rx="1" stroke-width="1"/><path d="M60 24c0-6 4-8 8-12" stroke-width="1.2"/>`,'Clavier'),
 smartphone:S(`<rect x="30" y="8" width="30" height="64" rx="6"/><path d="M41 12h8" stroke-width="1.2"/><rect x="34" y="16" width="22" height="48" rx="1.5" stroke-width="1" opacity=".45"/><rect x="66" y="8" width="30" height="64" rx="6"/><rect x="70" y="12" width="14" height="22" rx="4" stroke-width="1.2"/><circle cx="77" cy="18" r="3" stroke-width="1.2"/><circle cx="77" cy="28" r="3" stroke-width="1.2"/>`,'Smartphone'),
 balai:S(`<path d="M74 10l-22 48"/><path d="M72 8l6 3"/><rect x="62" y="22" width="18" height="26" rx="7" transform="rotate(24 71 35)"/><path d="M66 46l-6 6" stroke-width="1.2"/><path d="M38 60h30l4 6H34z"/><path d="M40 66h30" stroke-width="1" opacity=".5"/>`,'Aspirateur balai'),
 robot:S(`<ellipse cx="60" cy="48" rx="38" ry="14"/><path d="M22 48v6c0 7.7 17 14 38 14s38-6.3 38-14v-6" /><ellipse cx="60" cy="44" rx="8" ry="3" stroke-width="1.2"/><path d="M38 52c6 2 14 3 22 3" stroke-width="1" opacity=".5"/><path d="M60 22v10" stroke-width="1" opacity=".5" stroke-dasharray="2 3"/><path d="M54 18q6-6 12 0" stroke-width="1" opacity=".6"/>`,'Robot'),
 tondeuseRobot:S(`<path d="M20 56c4-14 16-24 36-24h12c16 0 28 8 32 24z"/><path d="M48 36c4-4 10-6 18-6" stroke-width="1" opacity=".5"/><circle cx="34" cy="60" r="7"/><circle cx="88" cy="60" r="7"/><path d="M10 70c6-3 10 0 14-3s8 2 12-1 10 2 14-1 8 2 14-1 10 2 14-1 8 2 14 0 8 2 14 0" stroke-width="1" opacity=".55"/><circle cx="66" cy="44" r="3" stroke-width="1.2"/>`,'Robot tondeuse'),
 tondeuse:S(`<path d="M24 52h52l6 8H20z"/><path d="M28 46h42l6 6H24z" stroke-width="1.2"/><circle cx="28" cy="64" r="6"/><circle cx="74" cy="64" r="6"/><path d="M76 48l22-34M82 48l20-30M96 14l8 4" /><rect x="32" y="36" width="22" height="10" rx="3" stroke-width="1.2" class="eng"/><path d="M4 72c6-3 10 0 14-3s8 2 12-1 10 2 14-1 8 2 14-1 10 2 14-1 8 2 14 0" stroke-width="1" opacity=".55"/>`,'Tondeuse')
};
function key(cat,x){
  const t=x&&x.v?(x.v.type||''):'';
  if(cat==='tv')return'tv';
  if(cat==='casques')return t==='Écouteurs'?'ecouteurs':'casque';
  if(cat==='claviers')return'clavier';
  if(cat==='smartphones')return'smartphone';
  if(cat==='aspirateurs')return t==='Robot'?'robot':'balai';
  if(cat==='tondeuses')return t==='Robot'?'tondeuseRobot':'tondeuse';
  return null;
}
window.LIIllus={ART,key,svg:(cat,x)=>ART[key(cat,x)]||''};
})();
