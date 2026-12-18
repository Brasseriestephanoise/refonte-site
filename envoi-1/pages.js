{
const b=document.getElementById('burger'),m=document.getElementById('menu');
if(b)b.addEventListener('click',()=>{const o=m.classList.toggle('open');b.setAttribute('aria-expanded',String(o))});
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const BOT=new Set(['manu','gambelle','quinarelle','machuree','pimpignole','cafi','achapeu','coissou','ratapena','tabazut','ebariole','baronte','patere','hirondelle','jarjille','ebariole_b','ratapena_b','babets','onneipa','sumar','tilleul','tabazut_b','patere_b']);
const F=document.getElementById('futs');
if(F){
 fetch('bieres.json').then(r=>r.json()).then(B=>{
  /* bières en fût toute l'année : format « fût 30 L » sans « sur commande » */
  const l=(Array.isArray(B)?B:[]).filter(x=>(x.formats||[]).some(f=>/^fût/i.test(f)&&!/commande/i.test(f))).sort((a,b)=>(a.famille===b.famille?0:a.famille==='Classiques'?-1:1)||(a.ordre||99)-(b.ordre||99));
  F.innerHTML=l.filter(x=>BOT.has(x.id)).map(x=>`<a class="carte" href="nos-bieres/${esc(x.slug)}.html#fut"><img src="../envoi-2/img/b_${esc(x.id)}.webp" alt="Bouteille ${esc(x.nom)}" width="170" height="370" loading="lazy"><span class="nom">${esc(x.nom)}</span><span class="st">${esc(x.categorie)}${x.type&&x.type!==x.categorie?' | '+esc(x.type.split(' · ')[0]):''}<br>${x.bio?'Bio — ':''}${esc(String(x.degre||'').replace('°','').trim())}% Vol.</span></a>`).join('');
  const r=F.closest('.rang'),g=r.querySelector('.g'),d=r.querySelector('.d');
  const maj=()=>{g.hidden=F.scrollLeft<10;d.hidden=F.scrollLeft+F.clientWidth>=F.scrollWidth-10};
  const pas=s=>F.scrollBy({left:s*F.clientWidth*.9,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
  g.onclick=()=>pas(-1);d.onclick=()=>pas(1);F.addEventListener('scroll',maj,{passive:true});new ResizeObserver(maj).observe(F);maj();
  if(location.hash==='#bieres-fut')document.getElementById('bieres-fut').scrollIntoView();
 }).catch(()=>{F.textContent='Liste des bières indisponible pour le moment.'});
}
const fo=document.getElementById('formulaire');
if(fo)fo.addEventListener('submit',e=>{e.preventDefault();const ok=document.getElementById('f-ok');
 const manque=[...fo.querySelectorAll('[required]')].filter(i=>!i.value.trim());
 manque.forEach(i=>i.setAttribute('aria-invalid','true'));
 ok.textContent=manque.length?'Merci de remplir les champs marqués *.':'Version test : le formulaire n’envoie rien pour l’instant.';
 if(manque.length)manque[0].focus();});
}
