const D=window.GYM_DATA;
const TEAM_COLORS={Heatran:'#f08a55',Blastoise:'#63b8f0',Typhlosion:'#f1a34b',Meloetta:'#c79af2',Vanilluxe:'#9edcf2',Weezing:'#a7c477'};
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const colorMoves=(text,lead=[])=>{
  let out=text;
  // Pokémon names and their associated moves use the same team color.
  D.team.forEach(p=>{
    const color=TEAM_COLORS[p.name]||'#fff';
    const re=new RegExp('\\b('+esc(p.name)+')\\b','gi');
    out=out.replace(re,`<span class=\"pokemon-name\" style=\"--pokemon-color:${color}\">$1</span>`);
  });
  const moveNames=[...new Set(D.team.flatMap(p=>p.moves.split(' · ')))].sort((a,b)=>b.length-a.length);
  const moveRe=new RegExp('\\b('+moveNames.map(esc).join('|')+')\\b','gi');
  let moveIndex=0;
  out=out.replace(moveRe,match=>{
    const owner=lead.length?lead[moveIndex++%lead.length]:D.team.find(p=>p.moves.split(' · ').some(m=>m.toLowerCase()===match.toLowerCase()))?.name;
    const color=TEAM_COLORS[owner]||'#d7e2ec';
    return `<span class=\"skill\" style=\"--skill:${color}\">${match}</span>`;
  });
  return out;
};
const slug=s=>s.toLowerCase().replace(/[^a-z0-9-]/g,'').replaceAll(' ','-');
const POKEMON_IDS={
  heatran:485,blastoise:9,typhlosion:157,meloetta:648,vanilluxe:584,weezing:110,
  gliscor:472,shuckle:213,volcarona:637,flygon:330,milotic:350,glaceon:471,
  sandslash:28,steelix:208,excadrill:530,torterra:389,seismitoad:537,unfezant:521,
  beartic:614,serperior:497,dragonite:149,aggron:306,druddigon:621,hydreigon:635,
  ambipom:424,arcanine:59,ariados:168,beedrill:15,articuno:144,breloom:286,carracosta:565,
  chansey:113,kecleon:352,cinccino:573,ursaring:217,crobat:169,dodrio:85,forretress:205,
  froslass:478,gengar:94,golem:76,granbull:210,machamp:68,hitmontop:237,houndoom:229,
  kabutops:141,klinklang:601,lanturn:171,leavanny:542,whimsicott:547,rotom:479,
  ledian:166,scyther:123,butterfree:12,ludicolo:272,mamoswine:473,mantine:226,gyarados:130,
  marowak:105,haunter:93,masquerain:284,metagross:376,scizor:212,slowking:199,lapras:131,
  snorlax:143,mienshao:620,misdreavus:200,mismagius:429,moltres:146,nidoqueen:31,
  ninetales:38,pelipper:279,probopass:476,pikachu:25,raichu:26,roserade:407,
  sharpedo:319,slowbro:80,spinda:327,blissey:242,stantler:234,staraptor:398,
  swampert:260,swellow:277,tauros:128,tentacruel:73,toxicroak:454,tyranitar:248,
  walrein:365,dewgong:87,poliwrath:62
};
const sprite=n=>{
  const id=POKEMON_IDS[n.toLowerCase().replace(/[^a-z]/g,'')];
  return id?`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${id}.gif`:'';
};
const fallbackSprite=n=>{
  const id=POKEMON_IDS[n.toLowerCase().replace(/[^a-z]/g,'')];
  return id?`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`:'';
};
const spriteImg=(n,cls='')=>{
  const animated=sprite(n),fallback=fallbackSprite(n);
  return `<img class="${cls}" src="${animated||fallback}" alt="${n}" loading="lazy" ${animated&&fallback?`onerror="this.onerror=null;this.src='${fallback}'"`:''}>`;
};
const list=document.getElementById('route-list'), search=document.getElementById('search');
function renderRoute(){
  const q=search.value.trim().toLowerCase();
  let html='', count=0;
  D.regions.forEach(r=>{
    const gyms=r.gyms.filter(g=>(r.name+' '+g.name+' '+g.lead.join(' ')+' '+g.plan.join(' ')+' '+(g.note||'')).toLowerCase().includes(q));
    if(gyms.length){
      html+=`<section class="region-block"><div class="region-banner">${r.name.toUpperCase()} <span style="font:500 10px 'DM Sans';color:var(--muted)">/ ${gyms.length} STOPS SHOWN</span></div>`;
      gyms.forEach((g,i)=>{
        count++;
        html+=`<details class="gym" open><summary><span class="gym-title">${String(i+1).padStart(2,'0')} / ${g.name.toUpperCase()}</span><span class="gym-tags">${g.optional?'<span class="tag optional">OPTIONAL</span>':''}${g.test?'<span class="tag test">TEST</span>':''}<span class="tag">LEAD PAIR</span></span></summary><div class="gym-body"><div class="lead-label">LEAD WITH</div><div class="lead-row">${g.lead.map(n=>`<div class="lead" style="--lead-color:${TEAM_COLORS[n]||'#d7e2ec'};color:${TEAM_COLORS[n]||'#d7e2ec'};border-color:${TEAM_COLORS[n]||'#344354'}">${spriteImg(n)}${n}</div>`).join('')}</div><ul class="moves">${g.plan.map(x=>`<li>${colorMoves(x,g.lead)}</li>`).join('')}</ul>${g.note?`<div class="note">${colorMoves(g.note,g.lead)}</div>`:''}</div></details>`;
      });
      if(r.heal) html+=`<div class="heal">✦ RESOURCE CHECK — ${r.heal}</div>`;
      html+='</section>';
    }
  });
  list.innerHTML=count?html:'<div class="empty">No matching gyms or notes. Try another search.</div>';
}
search.addEventListener('input',renderRoute);
renderRoute();
