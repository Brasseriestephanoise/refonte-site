{
/* apparition des photos au défilement (ordinateur seulement, et jamais pour les textes) */
const ok=matchMedia('(min-width:901px)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches&&'IntersectionObserver' in window;
if(ok){
 const els=[...document.querySelectorAll('.collage .ph')];
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vu');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
 els.forEach(e=>{const r=e.getBoundingClientRect();if(r.top>innerHeight){e.classList.add('rv');io.observe(e)}});
 document.documentElement.classList.add('vivant');
 /* léger effet de profondeur sur les pastilles */
 const pas=[...document.querySelectorAll('.collage .pas')];
 let t=0;addEventListener('scroll',()=>{if(t)return;t=requestAnimationFrame(()=>{t=0;const y=scrollY;pas.forEach((p,i)=>p.style.transform=`translateY(${-(y*(i%2?.04:.07)).toFixed(1)}px)`)})},{passive:true});
}
}
