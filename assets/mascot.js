/* Le petit indécis : mascotte en SVG, injectée dans chaque élément [data-mascot].
   Au repos il a la main à la barbichette ; avec la classe "think" il se gratte la tête. */
(function(){
const SVG=`<svg viewBox="0 0 120 120" role="img" aria-label="Le petit indécis, un monsieur pensif">
<defs>
  <clipPath id="li-face"><ellipse cx="60" cy="55" rx="23" ry="26"/></clipPath>
  <linearGradient id="li-suit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c4352"/><stop offset="1" stop-color="#2c313c"/></linearGradient>
</defs>
<g class="m-q" font-family="Inter Tight,Inter,sans-serif" font-weight="600">
  <text x="96" y="26" font-size="18" fill="#eba54a">?</text>
  <text x="105" y="40" font-size="12" fill="#7ea6d8">?</text>
</g>
<path d="M53 76h14v14H53z" fill="#dcae88"/>
<path d="M16 120c2-20 18-32 44-32s42 12 44 32z" fill="url(#li-suit)"/>
<path d="M47 89l13 16 13-16-4-2-9 9-9-9z" fill="#f4f5f8"/>
<path d="M57.5 97h5l2 23h-9z" fill="#d9574d"/>
<path d="M57 95h6l-1 4h-4z" fill="#b8473f"/>
<path d="M42 92l10 15-6 13H28c2-14 6-23 14-28zM78 92l-10 15 6 13h18c-2-14-6-23-14-28z" fill="#262b35" opacity=".55"/>
<g class="m-head">
  <ellipse cx="37" cy="57" rx="4" ry="5.5" fill="#e6b38e"/>
  <ellipse cx="83" cy="57" rx="4" ry="5.5" fill="#e6b38e"/>
  <ellipse cx="60" cy="55" rx="23" ry="26" fill="#f1c6a0"/>
  <ellipse cx="74" cy="60" rx="14" ry="24" fill="#e3b08b" opacity=".45" clip-path="url(#li-face)"/>
  <path d="M36.5 51c-1.5-17 8-27.5 23.5-27.5 14.5 0 24.5 9 23.5 26-2.5-6.5-7.5-10-13.5-11-7 4.5-18 6-29 5-2 2.2-3.5 4.6-4.5 7.5z" fill="#3d2f28"/>
  <path d="M60 25c7 0 13 2 17 6-5-2-10-2.5-15-1.5z" fill="#56443a"/>
  <g class="m-eyes">
    <g class="m-lid">
      <ellipse cx="51" cy="53" rx="2.6" ry="3.1" fill="#1e2024"/>
      <ellipse cx="69" cy="53" rx="2.6" ry="3.1" fill="#1e2024"/>
      <circle cx="51.9" cy="52" r=".85" fill="#fff"/><circle cx="69.9" cy="52" r=".85" fill="#fff"/>
    </g>
  </g>
  <path d="M46 46.5q5-1.8 9.5-.2" fill="none" stroke="#3d2f28" stroke-width="2.2" stroke-linecap="round"/>
  <path class="m-brow" d="M64.5 44.5q5-3.2 9.5-.6" fill="none" stroke="#3d2f28" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M59 56c-1.5 3-2.5 5-1 6.3 1 .8 3 .8 4.5.2" fill="none" stroke="#c98d6c" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M60 65.5c-3.5-2.4-9.5-2.4-12.5.8 2.6-.4 5 .3 6.8 1.6 2.4.9 4.4.1 5.7-2.4zm0 0c3.5-2.4 9.5-2.4 12.5.8-2.6-.4-5 .3-6.8 1.6-2.4.9-4.4.1-5.7-2.4z" fill="#3d2f28"/>
  <path d="M56.5 71.5q3.5 1 7-.6" fill="none" stroke="#a8644e" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M56 75.5h8l-4 7.5z" fill="#3d2f28"/>
</g>
<g class="m-chin">
  <path d="M92 120c0-13-4-22-12-28" fill="none" stroke="#343a46" stroke-width="12" stroke-linecap="round"/>
  <path d="M71 83c1-4 5-7 9-6 4 1 5 5 3 9-2 3-6 4-9 3" fill="#f1c6a0"/>
  <path d="M72.5 83.5c-2.5-1.5-4-4-4.3-7" fill="none" stroke="#f1c6a0" stroke-width="4" stroke-linecap="round"/>
</g>
<g class="m-scratch">
  <path d="M90 118c6-16 12-34 10-50-1-10-6-20-13-28" fill="none" stroke="#343a46" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
  <g class="m-fingers">
    <circle cx="84" cy="34" r="6.8" fill="#f1c6a0"/>
    <path d="M80 30l-6-2.5M82 28.5l-4.5-5M85.5 28l-2-6.5" fill="none" stroke="#f1c6a0" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M78.5 34.5q-3 1-5 .5" fill="none" stroke="#f1c6a0" stroke-width="3.6" stroke-linecap="round"/>
  </g>
</g>
</svg>`;
function mount(){document.querySelectorAll('[data-mascot]:not([data-ready])').forEach(el=>{el.innerHTML=SVG;el.dataset.ready='1'})}
window.LIMascot={mount,svg:SVG};
mount();
})();
