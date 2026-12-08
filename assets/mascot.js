/* Logo du petit indécis : esquisse au trait, monochrome (couleur = currentColor). */
(function(){
const SVG=`<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="L'indécis : un visage pensif, la main au menton">
<path d="M20.2 27c0-9 5.5-15 12.3-15S44.8 18 44.8 27c0 5-1 9-3 12.5-2.3 4-5.6 6.5-9.3 6.5s-7.1-2.5-9.4-6.4c-2-3.6-2.9-7.6-2.9-12.6z"/>
<path d="M20.4 23.5c3.8-.8 8.6-3.2 11-7.2 2.6 3.4 7 5.4 13.2 5.8"/>
<path d="M20.2 27.6c-2-.4-3.2.8-3 2.8.2 2 1.6 3.2 3.4 3M44.8 27.6c2-.4 3.2.8 3 2.8-.2 2-1.6 3.2-3.4 3"/>
<path d="M24.6 25.4q2.4-1 4.8 0M35.4 24.2q2.6-1.8 5.2-.4"/>
<path d="M27 28.8v.3M38 28.2v.3" stroke-width="2.2"/>
<path d="M32.6 28.6c-.6 2.4-1.2 4.2-.2 5.2.6.5 1.4.6 2.2.4"/>
<path d="M26.2 38.6c1.6.4 3.3-.6 4.2-1.8.6-.8 1.6-1 2.2-.2.6-.8 1.6-.6 2.2.2.9 1.2 2.6 2.2 4.2 1.8"/>
<path d="M31.2 42.4c.4 1.8 1 3 1.4 3.6.4-.6 1-1.8 1.4-3.6"/>
<path d="M27.8 45v4.6M37.2 45.4v1.8"/>
<path d="M11 62c1.5-7.5 7.5-11.6 16.8-12.4M27.8 49.6l4.7 4.4M56 62c-1-5.8-3.4-9.8-7.4-12.4"/>
<path d="M37.4 47c-.8-2.4.4-4.6 2.6-5.2l3.2-.8c2-.5 3.8.8 4 2.8.3 2.6-1.2 4.6-3.6 5.2l-2.4.6c-1.8.4-3.3-.6-3.8-2.6z" style="fill:var(--mask,#1e2024)"/>
<path d="M39 42.4c-1.6-1-2.8-2.2-3.6-3.6M39.2 45.6l3.6-.9M39.8 48l3.2-.8"/>
<path d="M50.5 15.5c.3-1.9 1.7-3 3.3-3 1.7 0 3 1.1 3 2.7 0 2.2-2.5 2.4-2.5 4.4M54.3 22.6v.2"/>
</svg>`;
function mount(){document.querySelectorAll('[data-mascot]:not([data-ready])').forEach(el=>{el.innerHTML=SVG;el.dataset.ready='1'})}
window.LIMascot={mount,svg:SVG};
mount();
})();
