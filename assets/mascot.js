/* Le petit indécis : mascotte dessinée en SVG, injectée dans chaque élément [data-mascot].
   Ajoute la classe "think" sur l'élément pour l'animation « je réfléchis ». */
(function(){
const SVG=`<svg viewBox="0 0 120 120" role="img" aria-label="Le petit indécis, un monsieur pensif qui se caresse la barbichette">
<defs>
  <linearGradient id="li-hat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ec6a60"/><stop offset="1" stop-color="#eba54a"/></linearGradient>
  <clipPath id="li-face"><circle cx="60" cy="54" r="25"/></clipPath>
</defs>
<g class="m-q"><text x="94" y="28" font-family="Inter Tight,Inter,sans-serif" font-weight="600" font-size="20" fill="#eba54a">?</text><text x="102" y="44" font-family="Inter Tight,Inter,sans-serif" font-weight="600" font-size="13" fill="#7ea6d8">?</text></g>
<path d="M22 120c2-20 18-32 38-32s36 12 38 32z" fill="#3b4150"/>
<path d="M50 89l10 12 10-12" fill="none" stroke="#eceef2" stroke-width="3" stroke-linejoin="round"/>
<path d="M60 101v19" stroke="#ec6a60" stroke-width="5"/>
<g class="m-head">
  <circle cx="60" cy="54" r="25" fill="#f2c9a0"/>
  <path d="M35 58a25 25 0 0 0 50 0c0 14-11 22-25 22s-25-8-25-22z" fill="#e3b089" clip-path="url(#li-face)" opacity=".7"/>
  <ellipse cx="34.5" cy="56" rx="3.5" ry="5" fill="#e8b48c"/>
  <ellipse cx="85.5" cy="56" rx="3.5" ry="5" fill="#e8b48c"/>
  <g class="m-eyes">
    <ellipse cx="51" cy="51" rx="2.8" ry="3.2" fill="#1e2024"/>
    <ellipse cx="69" cy="51" rx="2.8" ry="3.2" fill="#1e2024"/>
    <circle cx="52" cy="50" r=".9" fill="#fff"/><circle cx="70" cy="50" r=".9" fill="#fff"/>
  </g>
  <path d="M45 44.5q6-2 11 0" fill="none" stroke="#4a3a30" stroke-width="2.4" stroke-linecap="round"/>
  <path class="m-brow" d="M64 41.5q6-4 11 0" fill="none" stroke="#4a3a30" stroke-width="2.4" stroke-linecap="round"/>
  <ellipse cx="60" cy="58.5" rx="4" ry="3.4" fill="#e2a37c"/>
  <path d="M60 63c-5-3-12-2-15 2 3-1 6 0 8 2 3 1 5 0 7-4zm0 0c5-3 12-2 15 2-3-1-6 0-8 2-3 1-5 0-7-4z" fill="#4a3a30"/>
  <path d="M56 70q4 2 8 0" fill="none" stroke="#9c5f4a" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M55 74h10l-5 9z" fill="#4a3a30"/>
  <ellipse cx="60" cy="33" rx="31" ry="5.5" fill="#2b2f38"/>
  <path d="M42 33c0-14 8-21 18-21s18 7 18 21z" fill="url(#li-hat)"/>
  <path d="M42.6 28h34.8v4H42.6z" fill="#2b2f38" opacity=".55"/>
</g>
<g class="m-hand">
  <path d="M90 120c0-14-4-24-13-31" fill="none" stroke="#3b4150" stroke-width="11" stroke-linecap="round"/>
  <circle cx="75" cy="85" r="7" fill="#f2c9a0"/>
  <path d="M71 82q-4-2-6-7" fill="none" stroke="#f2c9a0" stroke-width="4.5" stroke-linecap="round"/>
</g>
</svg>`;
function mount(){document.querySelectorAll('[data-mascot]:not([data-ready])').forEach(el=>{el.innerHTML=SVG;el.dataset.ready='1'})}
window.LIMascot={mount,svg:SVG};
mount();
})();
