const regionPages = {Unova:[1,2,3,4],Hoenn:[5,6],Kanto:[7,8,9],Johto:[10,11,12],Sinnoh:[13,14,15,16]};
for (const [region,pages] of Object.entries(regionPages)) {
  const target=document.querySelector(`[data-region="${region}"]`);
  pages.forEach(number=>{
    const n=String(number).padStart(2,'0');
    const card=document.createElement('article'); card.className='page-card';
    const link=document.createElement('a'); link.href=`assets/page-${n}.jpg`; link.target='_blank'; link.rel='noopener'; link.setAttribute('aria-label',`Open ${region} PDF page ${number} at full size`);
    const img=document.createElement('img'); img.src=`assets/page-${n}.jpg`; img.alt=`${region} gym rerun notes, original PDF page ${number}`; img.loading='lazy';
    const label=document.createElement('div'); label.className='page-label'; label.innerHTML=`<strong>${region} · Page ${number}</strong><span>Open full size ↗</span>`;
    link.append(img); card.append(link,label); target.append(card);
  });
}
const toggle=document.getElementById('menuToggle'), sidebar=document.getElementById('sidebar');
toggle.addEventListener('click',()=>{const open=sidebar.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
document.querySelectorAll('.nav-link').forEach(link=>link.addEventListener('click',()=>{document.querySelectorAll('.nav-link').forEach(x=>x.classList.remove('active'));link.classList.add('active');sidebar.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));
const sections=[...document.querySelectorAll('.region')];
if ('IntersectionObserver' in window) {const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){const id=entry.target.id;document.querySelectorAll('.nav-link').forEach(a=>a.classList.toggle('active',a.getAttribute('href')===`#${id}`));}});},{rootMargin:'-20% 0px -65% 0px'});sections.forEach(s=>observer.observe(s));}
