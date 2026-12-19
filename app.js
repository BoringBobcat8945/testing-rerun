fetch('data.json').then(r=>r.json()).then(data=>{
 const content=document.querySelector('#content'), search=document.querySelector('#search');
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const rich=spans=>spans.map(s=>`<span style="color:${s.color};${s.bold?'font-weight:800;':''}">${esc(s.text)}</span>`).join('');
 const indent=n=>n<24?0:n<42?1:n<60?2:3;
 let gymTotal=0;
 data.regions.forEach((region,ri)=>{
   const id='region-'+ri;
   const section=document.createElement('section');section.className='region-section';section.id=id;
   const heading=document.createElement('div');heading.className='region-heading';heading.innerHTML=`<h2>${esc(region.name)}</h2><div class="rule"></div><span class="count">${region.gyms.length} ENTRIES</span>`;section.append(heading);
   if(region.intro.length){const intro=document.createElement('div');intro.className='region-intro';intro.innerHTML=region.intro.map(l=>`<p>${rich(l.spans)}</p>`).join('');section.append(intro)}
   const grid=document.createElement('div');grid.className='gym-grid';
   region.gyms.forEach((gym,gi)=>{gymTotal++;const card=document.createElement('article');card.className='gym-card';card.dataset.search=(gym.title+' '+gym.lines.map(l=>l.text).join(' ')).toLowerCase();
     const head=document.createElement('div');head.className='gym-head';head.innerHTML=`<h3>${esc(gym.title)}</h3><span class="gym-kicker">ROUTE ${String(gi+1).padStart(2,'0')}</span>`;card.append(head);
     const body=document.createElement('div');body.className='gym-body';
     const leadLine=gym.lines.find(l=>/^Lead(?: with)?\s/i.test(l.text.trim()));
     if(leadLine){const leadNames=[...leadLine.text.matchAll(/Heatran|Blastoise|Meloetta|Weezing|Vanilluxe|Vaniluxe|Typhlosion|Typlosion/gi)].map(m=>m[0]);const ids={heatran:485,blastoise:9,meloetta:648,weezing:110,vanilluxe:584,vaniluxe:584,typhlosion:157,typlosion:157};const lead=document.createElement('div');lead.className='lead-strip';lead.innerHTML='<span class="lead-label">LEAD POKÉMON</span><div class="lead-sprites">'+leadNames.map(name=>{const id=ids[name.toLowerCase()];return `<div class="lead-mon"><img loading="lazy" src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${id}.gif" onerror="this.onerror=null;this.src='https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/${id}.png'" alt="${esc(name)} Gen 5 sprite"><span>${esc(name)}</span></div>`}).join('')+'</div>';body.append(lead)}
     gym.lines.forEach(l=>{if(l===leadLine)return;const p=document.createElement('p');let cls='route-line';const t=l.text.trim();if(/^\[.*\]$/.test(t)||/^(HEAL|Equip Choice)/i.test(t))cls+=' note-line';else if(/^●|^•/.test(t))cls+=' bullet';else if(/^○/.test(t))cls+=' subbullet';cls+=` indent-${indent(l.indent)}`;p.className=cls;p.innerHTML=rich(l.spans);body.append(p)});
     card.append(body);grid.append(card);
   });section.append(grid);content.append(section);
 });
 document.querySelector('#region-count').textContent=data.regions.length;document.querySelector('#gym-count').textContent=gymTotal;
 function filter(){const q=search.value.trim().toLowerCase();document.querySelectorAll('.gym-card').forEach(c=>c.classList.toggle('hidden',q&&!c.dataset.search.includes(q)));document.querySelectorAll('.region-section').forEach(s=>{const cards=[...s.querySelectorAll('.gym-card')];s.classList.toggle('hidden',q&&cards.every(c=>c.classList.contains('hidden')))});}
 search.addEventListener('input',filter);document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search.focus()}if(e.key==='Escape'){search.value='';filter();search.blur()}});

}).catch(err=>{document.querySelector('#content').innerHTML='<p class="empty">Could not load route data. Open this site through a local web server or GitHub Pages.</p>';console.error(err)});
