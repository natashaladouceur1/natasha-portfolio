const assets='assets/';
const isPlanningMaterial = name => /^(gala-|content-page-|booking-page-|slc-idea-to-impact-deck|research-summary)/.test(name);
function planningMaterials(project){
 if(project.id==='leaders'||project.id==='research')return '';
 const items=project.gallery.filter(item=>isPlanningMaterial(item[0]));
 if(!items.length)return '';
 return `<section class="planning-materials" aria-label="Project materials"><h3>${project.id==='gala'?'Planning materials':'Documents & plans'}</h3><div class="material-list">${items.map(item=>`<a class="material-link" href="assets/${item[0]}" data-caption="${item[1]}" target="_blank" rel="noopener"><span>${item[1]}</span><span class="material-action">View</span></a>`).join('')}</div></section>`;
}

function workshopHighlights(p){
 const sample=x=>`<figure><a class="sample-link" href="assets/${x[0]}" target="_blank" rel="noopener" aria-label="Enlarge: ${x[1]}"><img src="assets/${x[0]}" alt="${x[1]}" loading="lazy"></a><figcaption>${x[1]}</figcaption></figure>`;
 const recruitmentLead=['image5.jpg','Natasha at the recruitment table'];
 const recruitmentFollow=['image13.jpg','Coffee at the recruitment table'];
 const inside=[['slc-getting-involved.jpg','Workshop presentation'],['slc-workshop-introduction.jpg','Workshop introduction'],['slc-goals-workshop.jpg','Guest speaker session'],['slc-workshop-discussion.jpg','Workshop discussion'],['slc-workshop-plants.jpg','Workshop activity']];
 return `<div class="slc-case"><section class="slc-chapter" aria-labelledby="slc-promo-title"><header class="slc-chapter-heading"><h3 id="slc-promo-title">Getting students involved</h3></header><div class="slc-feature-photo">${sample(recruitmentLead)}</div><div class="slc-follow-row"><div class="slc-follow-photo">${sample([p.image,p.alt])}</div><div class="slc-follow-photo">${sample(recruitmentFollow)}</div></div><a class="slc-plan-link" href="assets/slc-media-comms-plan.pdf" target="_blank" rel="noopener"><span>Media and Communications Plan &amp; Results</span><span class="material-action">Open</span></a></section><section class="slc-chapter" aria-labelledby="slc-inside-title"><header class="slc-chapter-heading"><h3 id="slc-inside-title">Inside the Workshops</h3></header><div class="slc-session-mosaic">${inside.map(sample).join('')}</div><div class="slc-example"><h4>Example Workshop: From Idea to Impact: A Comprehensive Entrepreneurship Journey</h4><a class="material-link" href="assets/slc-entrepreneurship-poster.jpg" data-caption="From Idea to Impact recruitment poster" data-no-viewer target="_blank" rel="noopener"><span>Promotion poster, 2024</span><span class="material-action">View</span></a><a class="material-link" href="assets/slc-idea-to-impact-deck.pdf" target="_blank" rel="noopener"><span>Slide Deck, 2024</span><span class="material-action">Open</span></a></div></section></div>`;
}

function projectCollage(p){
 if(p.id==='research')return `<section class="research-feature" aria-label="Honours thesis research materials"><a class="research-brief" href="assets/research-summary.pdf" target="_blank" rel="noopener"><span class="research-brief-label">Research brief · 2024</span><h3>The Power of Perception</h3><span class="research-brief-action">Read the research brief</span><span class="research-brief-format">PDF · 2 pages</span></a><figure class="research-poster"><a class="sample-link" href="assets/image23.jpg" aria-label="Enlarge survey recruitment poster"><img src="assets/image23.jpg" alt="Survey recruitment poster: Canadians’ perceptions of police" width="934" height="1320"></a></figure></section>`;
 const photoSets={gala:[['image15.jpg','Student leaders at the Winter Appreciation Gala'],['image14.jpg','Gala dinner'],['image16.jpg','Celebrating together']],masquerade:[['image4.jpeg','Halloween Masquerade at Embers'],['image24.jpg','Masquerade guests'],['image25.jpg','An evening at Embers']],leaders:[['image5.jpg','Student Leadership Circle recruitment'],['image11.jpg','Meeting student leaders'],['image12.jpg','Campus recruitment table'],['image13.jpg','Coffee at the recruitment table']]};
 photoSets.gala.push(['slc-gala-team.jpg','Student leaders celebrating at the gala'],['slc-gala-dinner.jpg','Dinner at the Winter Appreciation Gala']);
 photoSets.leaders.unshift(['slc-workshop-introduction.jpg','Student Leadership Circle workshop introduction'],['slc-workshop-plants.jpg','Conversations at a workshop activity table'],['slc-goals-workshop.jpg','Workshop presentation on goals, aspirations and purpose']);
 const photos=photoSets[p.id]||[];
 const photoNames=new Set(photos.map(x=>x[0]));
 const samples=p.gallery.filter(x=>!isPlanningMaterial(x[0])&&!photoNames.has(x[0]));
 const figure=(x,cls='')=>`<figure class="${cls}"><a class="sample-link" href="assets/${x[0]}" target="_blank" rel="noopener" aria-label="Enlarge: ${x[1]}"><img src="assets/${x[0]}" alt="${x[1]}" loading="lazy"></a><figcaption>${x[1]}</figcaption></figure>`;
 if(p.id==='orientation')return `<div class="rockviu-gallery">${p.gallery.filter(x=>x[0].startsWith('rockviu-')).map((x,i)=>figure(x,`rockviu-photo rockviu-photo-${i+1}`)).join('')}</div><div class="rockviu-programme">${[['orientation-programme-2021.jpg','2021'],['orientation-programme-2022.jpg','2022'],['image17.jpg','2023']].map(([file,year])=>`<a class="material-link" href="assets/${file}" data-caption="${year} orientation programme" target="_blank" rel="noopener"><span>${year} orientation programme</span><span class="material-action">View programme</span></a>`).join('')}</div>`;
 const collage=Array.from({length:Math.ceil(photos.length/3)},(_,group)=>`<div class="photo-collage collage-${p.id}">${photos.slice(group*3,group*3+3).map((x,i)=>figure(x,`collage-photo photo-${i+1}`)).join('')}</div>`).join('');
 const designs=samples.length?`<div class="design-spread ${samples.length===1?'single-design':''}">${samples.map(x=>figure(x)).join('')}</div>`:'';
 const videos=p.videos?`<div class="project-films"><figure><video controls playsinline preload="none" poster="assets/image7.png"><source src="assets/media1.mp4" type="video/mp4"></video><figcaption>Event footage</figcaption></figure><figure><video controls playsinline preload="none" poster="assets/image8.png"><source src="assets/media2.mp4" type="video/mp4"></video><figcaption>Inside the venue</figcaption></figure></div>`:'';
 if(p.id==='leaders')return workshopHighlights(p);
 const socialProfiles=[['embers-instagram-profile.png','Embers Instagram profile in a phone frame'],['embers-instagram-profile-2.png','More Embers Instagram content in a phone frame'],['topnotch-instagram-profile.png','Top Notch Instagram content in a phone frame'],['the-view-instagram-profile.png','The View Instagram content in a phone frame']];
 const socialProfile=p.id==='restaurants'?`<div class="social-profile-showcase">${socialProfiles.map(x=>figure(x)).join('')}</div><section class="select-posts" aria-labelledby="select-posts-title"><div class="select-posts-heading"><span class="eyebrow">Selected examples</span><h3 id="select-posts-title">Select posts</h3><p>Scroll through a few pieces of restaurant marketing.</p></div><div class="select-posts-track" tabindex="0"><article class="select-post"><img src="assets/embers-signage.jpg" alt="Embers exterior signage and entrance"><button class="select-post-caption-toggle" type="button" aria-expanded="false">View caption</button><div class="select-post-caption"><div class="select-post-metrics" aria-label="113 likes, 7 comments, 12 shares"><span>♡ 113</span><span>◯ 7</span><span>↗ 12</span></div><p>To our valued guests,</p><p>Starting today, we are now open 7 days a week.</p><p>Thank you for your continued support. We look forward to seeing you more often and hope to welcome you soon!</p><p>⏰ New Hours:<br>Monday–Thursday: 4PM–11PM<br>Friday–Saturday: 4PM–12AM<br>Sunday: 4PM–10PM</p><p>📍 91 Front Street Unit 2C, Nanaimo BC</p></div></article></div></section>`:'';
 return socialProfile+collage+designs+videos;
}

const isReadableSample = name => /^(content-page-|booking-page-|student-leadership-(workshop|pitch-activity))/.test(name);
function cover(p){if(p.documentCover)return `<div class="document-cover"><img src="${assets+p.image}" alt="${p.alt}" loading="lazy"></div>`;if(p.custom==='posters')return '<div class="poster-pair"><img src="assets/image2.jpg" alt="Monday Date Night promotion" loading="lazy"><img src="assets/image3.jpg" alt="Thursday Wine Night promotion" loading="lazy"></div>';if(p.custom==='research')return '<div class="research-cover"><div><b>1,300</b><small>survey responses</small></div><img src="assets/image23.jpg" alt="Research recruitment poster" loading="lazy"></div>';if(p.custom==='form')return '<div class="form-cover"><div class="paper"><small>EMBERS / PRIVATE EVENTS</small><b>Booking details</b><span>01 &nbsp; Date & guest count</span><span>02 &nbsp; Package & menu</span><span>03 &nbsp; Dietary requirements</span><i>FORM OVERVIEW</i></div></div>';return `<img src="${assets+p.image}" alt="${p.alt}" loading="lazy"${(p.coverPosition||p.coverFit)?` style="${p.coverPosition?`object-position:${p.coverPosition};`:''}${p.coverFit?`object-fit:${p.coverFit};background:#fff`:''}"`:''}>`}
const grid=document.querySelector('#projects');
const groupArt={"social": {"left": "<span class=\"group-floral group-floral-left\" aria-hidden=\"true\"><svg viewBox=\"0 0 200 90\"><g class=\"ln\"><path d=\"M6 76C30 62 38 30 70 36S110 72 140 46S176 10 196 22\"/><path d=\"M70 36c-8-14-4-24 6-30M140 46c6-14 16-18 26-20\"/><path d=\"M36 56c-9-4-15 0-17 8 9 2 15 0 17-8z\"/><path d=\"M104 62c3-8 10-11 18-9\"/></g><g class=\"fl\"><circle cx=\"78\" cy=\"6\" r=\"3\"/><circle cx=\"74\" cy=\"2.5\" r=\"2.4\"/><circle cx=\"82\" cy=\"2.5\" r=\"2.4\"/><circle cx=\"168\" cy=\"24\" r=\"3\"/><circle cx=\"164\" cy=\"20.5\" r=\"2.4\"/><circle cx=\"172\" cy=\"20.5\" r=\"2.4\"/><circle cx=\"120\" cy=\"52\" r=\"1.8\"/><circle cx=\"24\" cy=\"74\" r=\"1.8\"/></g></svg></span>", "right": "<span class=\"group-floral group-floral-right\" aria-hidden=\"true\"><svg viewBox=\"0 0 120 70\"><g class=\"ln\"><path d=\"M112 62C82 64 60 46 70 30S98 22 94 38S72 48 60 40\"/></g><g class=\"fl\"><circle cx=\"100\" cy=\"14\" r=\"3\"/><circle cx=\"109\" cy=\"22\" r=\"2.2\"/><circle cx=\"14\" cy=\"52\" r=\"2.4\"/><circle cx=\"26\" cy=\"58\" r=\"1.6\"/></g></svg></span>"}, "events": {"left": "<span class=\"group-floral group-floral-left\" aria-hidden=\"true\"><svg viewBox=\"0 0 200 90\"><g class=\"ln\"><path d=\"M6 52C26 20 46 84 70 52S114 20 134 50S176 84 196 44\"/><path d=\"M6 60C28 34 44 90 72 60\" opacity=\".6\"/></g><g class=\"fl\"><path d=\"M40 11L41.96 16.04L47 18L41.96 19.96L40 25L38.04 19.96L33 18L38.04 16.04Z\"/><path d=\"M122 66L123.68 70.32L128 72L123.68 73.68L122 78L120.32 73.68L116 72L120.32 70.32Z\"/><path d=\"M172 14L174.24 19.759999999999998L180 22L174.24 24.240000000000002L172 30L169.76 24.240000000000002L164 22L169.76 19.759999999999998Z\"/><circle cx=\"92\" cy=\"30\" r=\"2\"/><circle cx=\"150\" cy=\"64\" r=\"1.8\"/><circle cx=\"14\" cy=\"30\" r=\"1.8\"/></g></svg></span>", "right": "<span class=\"group-floral group-floral-right\" aria-hidden=\"true\"><svg viewBox=\"0 0 120 70\"><g class=\"ln\"><path d=\"M8 62C40 52 70 40 108 14\"/></g><g class=\"fl\"><path transform=\"translate(30 55) rotate(-32)\" d=\"M0 0C4.8 -7 11.2 -7 16 0C11.2 7 4.8 7 0 0Z\"/><path transform=\"translate(54 46) rotate(-38)\" d=\"M0 0C5.3999999999999995 -8 12.6 -8 18 0C12.6 8 5.3999999999999995 8 0 0Z\"/><path transform=\"translate(78 32) rotate(-44)\" d=\"M0 0C5.1 -7 11.899999999999999 -7 17 0C11.899999999999999 7 5.1 7 0 0Z\"/><path transform=\"translate(30 57) rotate(36)\" d=\"M0 0C4.2 -6 9.799999999999999 -6 14 0C9.799999999999999 6 4.2 6 0 0Z\"/><circle cx=\"112\" cy=\"12\" r=\"3\"/><circle cx=\"100\" cy=\"60\" r=\"2\"/></g></svg></span>"}, "communications": {"left": "<span class=\"group-floral group-floral-left\" aria-hidden=\"true\"><svg viewBox=\"0 0 200 90\"><g class=\"ln\"><path d=\"M6 72C40 68 70 54 98 38S158 20 196 18\"/><path d=\"M58 62c-2-16 6-28 18-34M118 28c2-14 12-22 24-24\"/><path d=\"M148 22c8 2 16 8 20 18\"/></g><g class=\"fl\"><circle cx=\"78.0\" cy=\"20.8\" r=\"3.2\"/><circle cx=\"82.9\" cy=\"24.4\" r=\"3.2\"/><circle cx=\"81.1\" cy=\"30.2\" r=\"3.2\"/><circle cx=\"74.9\" cy=\"30.2\" r=\"3.2\"/><circle cx=\"73.1\" cy=\"24.4\" r=\"3.2\"/><circle cx=\"78\" cy=\"26\" r=\"1.6\" class=\"eye\"/><circle cx=\"144.0\" cy=\"1.6\" r=\"2.6\"/><circle cx=\"148.2\" cy=\"4.6\" r=\"2.6\"/><circle cx=\"146.6\" cy=\"9.6\" r=\"2.6\"/><circle cx=\"141.4\" cy=\"9.6\" r=\"2.6\"/><circle cx=\"139.8\" cy=\"4.6\" r=\"2.6\"/><circle cx=\"144\" cy=\"6\" r=\"1.6\" class=\"eye\"/><circle cx=\"180.0\" cy=\"39.4\" r=\"2.8\"/><circle cx=\"184.4\" cy=\"42.6\" r=\"2.8\"/><circle cx=\"182.7\" cy=\"47.7\" r=\"2.8\"/><circle cx=\"177.3\" cy=\"47.7\" r=\"2.8\"/><circle cx=\"175.6\" cy=\"42.6\" r=\"2.8\"/><circle cx=\"180\" cy=\"44\" r=\"1.6\" class=\"eye\"/><circle cx=\"40\" cy=\"52\" r=\"3\"/><circle cx=\"36\" cy=\"48.5\" r=\"2.4\"/><circle cx=\"44\" cy=\"48.5\" r=\"2.4\"/><path transform=\"translate(90 46) rotate(40)\" d=\"M0 0C3.9 -5 9.1 -5 13 0C9.1 5 3.9 5 0 0Z\"/></g></svg></span>", "right": "<span class=\"group-floral group-floral-right\" aria-hidden=\"true\"><svg viewBox=\"0 0 120 70\"><g class=\"ln\"><path d=\"M10 60C40 8 92 8 108 50\" stroke-dasharray=\"2 7\"/></g><g class=\"fl\"><circle cx=\"108.0\" cy=\"49.4\" r=\"2.8\"/><circle cx=\"112.4\" cy=\"52.6\" r=\"2.8\"/><circle cx=\"110.7\" cy=\"57.7\" r=\"2.8\"/><circle cx=\"105.3\" cy=\"57.7\" r=\"2.8\"/><circle cx=\"103.6\" cy=\"52.6\" r=\"2.8\"/><circle cx=\"108\" cy=\"54\" r=\"1.6\" class=\"eye\"/><circle cx=\"52\" cy=\"14\" r=\"2\"/><circle cx=\"76\" cy=\"16\" r=\"1.6\"/></g></svg></span>"}};
/* Project cards (theme A): category label, title, photo, then dates and position */
const pluralIds=['restaurants','gala','leaders','orientation'];
const roleHtml=l=>String(l).replace(/^([^,]+), /,(m,a)=>a+", <br class=\"role-br\">");
const projectCard=(p,num,cat)=>`<button class="a-card" data-id="${p.id}" data-tags="${(p.tags||[p.category]).join(' ')}" aria-label="Read project: ${p.title}"><span class="a-card-cat">${cat}</span><span class="a-card-title">${p.title}</span><span class="a-card-media">${p.coverVideo&&(p.coverFit==='contain'||p.coverFit==='frame')?`${p.coverFit==='contain'?`<video class="cover-video cover-bg" src="${assets+p.coverVideo}" poster="${assets+p.image}" muted loop autoplay playsinline preload="auto" aria-hidden="true" tabindex="-1"></video>`:''}<video class="cover-video cover-fit${p.coverFit==='frame'?' cover-frame':''}" src="${assets+p.coverVideo}" poster="${assets+p.image}" muted loop autoplay playsinline preload="auto" disablepictureinpicture tabindex="-1" aria-label="${(p.alt||'').replace(/"/g,'&quot;')}"></video>`:p.coverVideo?`<video class="cover-video" src="${assets+p.coverVideo}" poster="${assets+p.image}" muted loop autoplay playsinline preload="auto" disablepictureinpicture tabindex="-1" aria-label="${(p.alt||'').replace(/"/g,'&quot;')}" style="object-position:${p.coverPosition||'50% 50%'}"></video>`:`<img src="${assets+p.image}" alt="${p.alt||''}" loading="lazy" style="object-position:${p.coverPosition||(p.id==='masquerade'?'50% 64%':'50% 50%')}">`}<span class="a-card-cta" aria-hidden="true">View project \u2192</span></span><span class="a-card-date">${p.dates||''}</span><span class="a-card-role">${roleHtml(p.label)}</span></button>`;
grid.innerHTML=sections.map((sec,i)=>projects.filter(p=>(p.tags||[p.category])[0]===sec.id).map(p=>projectCard(p,String(i+1).padStart(2,'0'),sec.title)).join('')).join('');
const revealNodes=[...document.querySelectorAll('.a-hero-copy,.a-portrait,.a-work-head,.a-card,.a-contact')];revealNodes.forEach((node,index)=>{node.classList.add('reveal');node.style.transitionDelay=`${Math.min(index*45,260)}ms`});if('IntersectionObserver' in window){const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target)}}),{threshold:.12});revealNodes.forEach(node=>revealObserver.observe(node))}else{revealNodes.forEach(node=>node.classList.add('is-visible'))}
let filterVersion=0;
let filterAnimations=[];
async function selectWorkCategory(button,animate=true){
 const version=++filterVersion;
 const oldHeight=grid.getBoundingClientRect().height;
 filterAnimations.forEach(animation=>animation.cancel());
 filterAnimations=[];
 grid.style.height='';
 grid.style.overflow='';
 document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});
 document.documentElement.dataset.view=button.dataset.filter;
 const motion=animate&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(motion){
  grid.style.overflow='hidden';
  grid.style.height=`${oldHeight}px`;
  const fade=grid.animate([{opacity:1},{opacity:0}],{duration:180,fill:'forwards',easing:'ease-out'});
  filterAnimations.push(fade);
  await fade.finished.catch(()=>{});
  if(version!==filterVersion)return;
 }
 let count=0;
 grid.querySelectorAll('.a-card').forEach(p=>{
  p.hidden=button.dataset.filter!=='all'&&!p.dataset.tags.split(' ').includes(button.dataset.filter);
  if(!p.hidden){count++;p.classList.add('is-visible');}
 });
 let firstGroup=true;grid.querySelectorAll('.work-group').forEach(g=>{g.hidden=!g.querySelector('.project:not([hidden])');g.classList.toggle('is-first',!g.hidden&&firstGroup);if(!g.hidden)firstGroup=false});
 document.querySelector('#filter-status').textContent=`Showing ${count} project${count===1?'':'s'}`;
 if(!motion)return;
 grid.style.height='';
 const newHeight=grid.getBoundingClientRect().height;
 grid.style.height=`${newHeight}px`;
 filterAnimations.forEach(animation=>animation.cancel());
 filterAnimations=[
  grid.animate([{height:`${oldHeight}px`},{height:`${newHeight}px`}],{duration:440,easing:'cubic-bezier(.22,1,.36,1)'}),
  grid.animate([{opacity:0},{opacity:1}],{duration:360,easing:'ease-in-out'})
 ];
 await Promise.all(filterAnimations.map(animation=>animation.finished.catch(()=>{})));
 if(version===filterVersion){grid.style.height='';grid.style.overflow='';filterAnimations=[];}
}
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
 if(!button.classList.contains('active'))selectWorkCategory(button);
}));
selectWorkCategory(document.querySelector('[data-filter="all"]'),false);
const dialog=document.querySelector('dialog');let previousFocus;
const categoryOf=p=>{const t=(p.tags||[p.category])[0];const sec=sections.find(x=>x.id===t);return sec?sec.title:''};
function introBlock(p){
 const text=(p.context?`<p class="project-context">${p.context}</p>`:'')+(p.contribution?`<p class="project-contribution">${p.contribution}</p>`:'');
 if(p.lead){const l=p.lead;return `<div class="intro-split"><figure class="intro-photo"><a class="sample-link" href="assets/${l[0]}" target="_blank" rel="noopener" aria-label="Enlarge: ${esc(l[1])}"><img src="assets/${l[0]}" alt="${esc(l[1])}"></a></figure><div class="intro-text">${text}</div></div>`}
 if(p.leadPreview){const l=p.leadPreview;return `<div class="intro-split is-doc"><figure class="intro-photo"><a href="assets/${l[2]}" target="_blank" rel="noopener" aria-label="Open ${esc(l[1])}"><img src="assets/${l[0]}" alt="${esc(l[1])}"></a></figure><div class="intro-text">${text}</div></div>`}
 return text;
}
/* lead photo beside the introduction: the photo takes the height of the text so no empty space is left below the words */
function fitIntro(){
 document.querySelectorAll('#project-detail .intro-split:not(.is-doc)').forEach(box=>{
  const img=box.querySelector('img'),text=box.querySelector('.intro-text');
  if(!img||!text)return;
  const run=()=>{
   if(matchMedia('(max-width:760px)').matches||!img.naturalWidth){box.style.gridTemplateColumns='';img.style.height='';img.style.maxHeight='';return}
   const ar=img.naturalWidth/img.naturalHeight,total=box.clientWidth;let W=total*.42;
   img.style.maxHeight='none';
   for(let i=0;i<5;i++){box.style.gridTemplateColumns=W+'px minmax(0,1fr)';img.style.height='';const H=text.getBoundingClientRect().height;W=Math.min(total*.5,Math.max(total*.38,(H-20)*ar+20))}
   box.style.gridTemplateColumns=W+'px minmax(0,1fr)';
   const H=text.getBoundingClientRect().height;
   img.style.height=Math.max(120,H-20,(W-20)/ar*.8)+'px';img.style.objectFit='cover';
  };
  if(img.complete)run();else img.addEventListener('load',run,{once:true});
  box._fit=run;
 });
}
window.addEventListener('resize',()=>document.querySelectorAll('#project-detail .intro-split').forEach(b=>b._fit&&b._fit()));
const brandCardsHtml=brands=>`<div class="brand-cards">${brands.map(b=>`<article class="brand-card"><img src="assets/${b[0]}" alt="${esc(b[1])}" loading="lazy"><div class="brand-text"><h4>Brand personality</h4><p>${b[2]}</p><h4>Target audience</h4><p>${b[3]}</p></div></article>`).join('')}</div>`;
/* every project opens with the same two-column block: heading and description on the left, one visual on the right */
function renderProjectTop(p){
 const text=[p.context,p.contribution,p.contribution2].filter(Boolean).map(t=>`<p>${t}</p>`).join('');
 let visual='';
 if(p.topDeck)visual='';
 else if(p.topBrands){const g=p.groups.find(g=>g.brands);visual=brandCardsHtml(g.brands)}
 else if(p.lead)visual=`<figure class="honours-visual"><a class="sample-link" href="assets/${p.lead[0]}" target="_blank" rel="noopener" aria-label="Enlarge: ${esc(p.lead[1])}"><img src="assets/${p.lead[0]}" alt="${esc(p.lead[1])}"></a></figure>`;
 const docPill=p.topDoc?`<div class="top-doc"><a class="doc-link" href="assets/${p.topDoc[0]}" target="_blank" rel="noopener"><span class="doc-label">${p.topDoc[1]}</span><span class="doc-action">${p.topDoc[2]||'Open PDF'}</span></a>${p.topDoc[3]?`<p class="top-doc-note">${p.topDoc[3]}</p>`:''}</div>`:'';
 const cta=p.topCta?`<a class="honours-btn top-cta" href="assets/${p.topCta[0]}" target="_blank" rel="noopener">${p.topCta[1]} <span aria-hidden="true">\u2192</span></a>`:'';
 const inCopy=(p.topBrands?docPill:'')+cta;
 const copy=`<div class="honours-copy"><div class="honours-top">${p.topLogo?`<img class="top-logo" src="assets/${p.topLogo[0]}" alt="${esc(p.topLogo[1])}">`:''}<p class="detail-cat">${categoryOf(p)}</p><h2 id="detail-title">${p.title}</h2><p class="eyebrow">${roleHtml(p.label)}</p><div class="honours-text">${text}</div>${p.topCta?'':inCopy}</div>${p.topCta?inCopy:''}</div>`;
 /* the lobby slideshow is the main feature: it sits full width under the heading and description */
 if(p.topDeck)return `<div class="honours-pop project-top deck-top"><div class="deck-head"><p class="detail-cat">${categoryOf(p)}</p><h2 id="detail-title">${p.title}</h2><p class="eyebrow">${roleHtml(p.label)}</p></div></div><div class="deck-section">${deckHtml()}</div>`;
 return `<div class="honours-pop project-top${p.topBrands?' has-brands':''}">${copy}<div class="top-visual">${visual}${p.topBrands?'':docPill}</div></div>`;
}
/* a document link marked docsAlign:"left" sits directly under the first photo of its gallery */
function placeDocUnderFirstPhoto(){
 document.querySelectorAll('#project-detail .doc-section.doc-left').forEach(sec=>{
  const rows=sec.closest('.detail-group')&&sec.closest('.detail-group').querySelector('.photo-rows');
  const first=rows&&rows.firstElementChild;
  if(first&&first.nextElementSibling)first.after(sec);
 });
}
function nextProjectHtml(id){
 const ids=[...document.querySelectorAll('.a-card[data-id]:not([hidden])')].map(e=>e.dataset.id);
 const i=ids.indexOf(id);if(ids.length<2||i<0)return '';
 const nxt=projects.find(p=>p.id===ids[(i+1)%ids.length]);
 return `<div class="next-project"><button type="button" class="next-project-btn" data-next="${nxt.id}">Next project: ${nxt.title} <span aria-hidden="true">\u2192</span></button></div>`;
}
function openProject(id){const p=projects.find(p=>p.id===id);if(!p)return;previousFocus=document.activeElement;const pillars=p.pillars?'<div class="case-extra"><h3>Content categories</h3><div class="pillar-grid">'+[['Boards','Board photos and menu updates.','4 a month · Tuesdays'],['Sips','Cocktails and wine features.','4 a month · Thursdays'],['Vibes','Photos and videos of the venue.','1 a month · Friday or Saturday'],['Staff','Team introductions and staff picks.','1 a month · Friday or Saturday'],['Guests','Guest reviews and messages.','1 a month · Friday or Saturday'],['Promo','Weekly offers and events.','1–2 a month']].map(x=>`<div class="pillar"><b>${x[0]}</b><p>${x[1]}<br><small>${x[2]}</small></p></div>`).join('')+'</div></div>':'';
document.querySelector('#project-detail').innerHTML=p.honours?renderHonours(p):renderProjectTop(p)+(p.groups?renderGroups(p):projectCollage(p)+planningMaterials(p))+pillars;dialog.dataset.pid=p.id;dialog.dataset.group=(p.tags||[p.category])[0];dialog.showModal();fitIntro();placeDocUnderFirstPhoto();fitDocs();initDeck();initPromotionGallery();initSelectPosts();initProfileSliders();dialog.scrollTop=0;document.body.classList.add('modal-open');}
grid.addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b)openProject(b.dataset.id)});document.querySelector('#project-detail').addEventListener('click',e=>{const n=e.target.closest('[data-next]');if(n){openProject(n.dataset.next);dialog.scrollTop=0}});document.querySelector('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});dialog.addEventListener('close',()=>{dialog.querySelectorAll('video').forEach(v=>v.pause());document.body.classList.remove('modal-open');previousFocus?.focus()});

const IC={heart:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.3l7.8-7.8 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>',comment:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.8-.9L3 21l1.9-5A8.4 8.4 0 1 1 21 11.5z"/></svg>',dm:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/></svg>'};
function postHtml(x,k,n){
 const esc2=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 const m=[['heart',x.likes,'likes'],['comment',x.comments,'comments'],['dm',x.dms,'sends']];
 const label=m.filter(a=>a[1]!=null).map(a=>a[1]+' '+a[2]).join(', ');
 const cap=(x.caption||[]).map(t=>`<p>${esc2(t).replace(/\n/g,'<br>').replace(/(#[A-Za-z0-9_]+)/g,'<span class="post-tag">$1</span>')}</p>`).join('');
 return `<article class="select-post" aria-label="Post ${k+1} of ${n}"><img src="assets/${x.file}" alt="${esc2(x.alt||'')}" loading="lazy"><button class="select-post-caption-toggle" type="button" aria-expanded="false">View caption</button><div class="select-post-caption">${x.restaurant?`<p class="select-post-restaurant">${esc2(x.restaurant)}</p>`:''}<div class="select-post-metrics" aria-label="${label}">${m.map(a=>`<span>${IC[a[0]]}${a[1]==null?'':a[1]}</span>`).join('')}</div>${cap}${x.date?`<p class="select-post-date">${esc2(x.date)}</p>`:''}</div></article>`;
}
const selectPostsHtml=(typeof selectPosts==='undefined'?'':`<section class="select-posts select-posts-split"><div class="select-posts-stage"><div class="select-posts-track" tabindex="0">${selectPosts.map((x,k)=>postHtml(x,k,selectPosts.length)).join('')}</div></div>${selectPosts.length>1?`<div class="select-posts-nav"><button type="button" class="post-arrow prev" data-post-step="-1" aria-label="Previous post"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><span class="carousel-count" aria-live="polite">1 / ${selectPosts.length}</span><button type="button" class="post-arrow next" data-post-step="1" aria-label="Next post"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button><div class="select-posts-dots">${selectPosts.map((x,k)=>`<button type="button" aria-label="Show post ${k+1}" aria-selected="${k===0}"></button>`).join('')}</div></div>`:''}</section>`);
/* Pop-up content for projects that use "groups" in projects.js: aligned photo grid, document cards, videos */
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const carouselHtml=(c,ci)=>{const n=c.slides.length;const arrow=(d,path)=>`<button type="button" class="post-arrow ${d<0?'prev':'next'}" data-post-step="${d}" aria-label="${d<0?'Previous':'Next'} slide"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg></button>`;return `<div class="carousel-block"><div class="carousel-head"><span class="carousel-kicker">Carousel ${String(ci+1).padStart(2,'0')} \u00b7 ${n} slides</span><h4 class="carousel-title">${c.title}</h4><p class="carousel-hint"><span aria-hidden="true">\u2190</span> Swipe or use the arrows <span aria-hidden="true">\u2192</span></p></div><section class="select-posts"><div class="select-posts-stage">${arrow(-1,'M15 5l-7 7 7 7')}<div class="select-posts-track" tabindex="0">${c.slides.map((f,k)=>`<article class="select-post" aria-label="Slide ${k+1} of ${n}"><img src="assets/${f}" alt="${String(c.title).replace(/"/g,'&quot;')}, slide ${k+1} of ${n}" loading="lazy"></article>`).join('')}</div>${arrow(1,'M9 5l7 7-7 7')}</div><div class="select-posts-nav"><div class="select-posts-dots">${c.slides.map((f,k)=>`<button type="button" aria-label="Show slide ${k+1}" aria-selected="${k===0}"></button>`).join('')}</div><span class="carousel-count">1 / ${n}</span></div></section></div>`};
/* Instagram profiles: one phone at a time, with the matching restaurant's brand card beside it */
function profileSliderHtml(p,profiles){
 const brands=((p.groups.find(g=>g.brands)||{}).brands)||[];
 const map=[0,1,2];
 const n=profiles.length;
 const slide=(x,i)=>{const b=brands[map[i]];return `<article class="profile-slide" aria-label="Profile ${i+1} of ${n}"><figure class="profile-phone"><a class="sample-link" href="assets/${x[0]}" target="_blank" rel="noopener" aria-label="Enlarge: ${esc(x[1])}"><img src="assets/${x[0]}" alt="${esc(x[1])}" loading="lazy"></a></figure>${b?`<div class="profile-info"><img class="profile-logo" src="assets/${b[0]}" alt="${esc(b[1])}" loading="lazy"><h4 class="profile-name">${b[1]}</h4>${x[2]?`<p class="profile-desc">${x[2]}</p>`:''}</div>`:''}</article>`};
 return `<div class="profile-slider"><div class="profile-track" tabindex="0">${profiles.map(slide).join('')}</div><div class="profile-nav"><button type="button" class="post-arrow prev" data-prof-step="-1" aria-label="Previous profile"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><span class="carousel-count" aria-live="polite">1 / ${n}</span><button type="button" class="post-arrow next" data-prof-step="1" aria-label="Next profile"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div></div>`;
}
function initProfileSliders(){
 document.querySelectorAll('.profile-slider').forEach(sl=>{
  const track=sl.querySelector('.profile-track'),n=track.children.length,count=sl.querySelector('.carousel-count');
  const idx=()=>Math.max(0,Math.min(n-1,Math.round(track.scrollLeft/Math.max(1,track.clientWidth))));
  const go=i=>{i=Math.max(0,Math.min(n-1,i));track.scrollTo({left:i*track.clientWidth,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});count.textContent=(i+1)+' / '+n};
  sl.querySelectorAll('[data-prof-step]').forEach(b=>b.addEventListener('click',()=>go(idx()+Number(b.dataset.profStep))));
  track.addEventListener('scroll',()=>{count.textContent=(idx()+1)+' / '+n},{passive:true});
  track.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(idx()+1)}else if(e.key==='ArrowLeft'){e.preventDefault();go(idx()-1)}});
 });
}
function renderGroups(p){
 const photo=x=>`<figure><a class="sample-link" href="assets/${x[0]}" target="_blank" rel="noopener" aria-label="Enlarge: ${esc(x[1])}"><img src="assets/${x[0]}" alt="${esc(x[1])}" loading="lazy"></a></figure>`;
 const profile=x=>`<figure><a class="sample-link" href="assets/${x[0]}" target="_blank" rel="noopener" aria-label="Enlarge: ${esc(x[1])}"><img src="assets/${x[0]}" alt="${esc(x[1])}" loading="lazy"></a></figure>`;
 const doc=d=>{const pdf=/\.pdf$/i.test(d[0]);return `<a class="doc-link" href="assets/${d[0]}" data-caption="${esc(d[1])}" target="_blank" rel="noopener"><span class="doc-label">${d[1]}</span><span class="doc-action">${d[2]||(pdf?'Open PDF':'View')}</span></a>`};
 const video=v=>`<figure><video controls playsinline preload="none" poster="assets/${v[1]}"><source src="assets/${v[0]}" type="video/mp4"></video></figure>`;
 return p.groups.map((g,gi)=>{
  const rows=a=>{const r=[];let cur=[];a.forEach(x=>{if(x[2]==='full'){if(cur.length){r.push(cur);cur=[]}r.push([x])}else{cur.push(x);if(cur.length===2){r.push(cur);cur=[]}}});if(cur.length)r.push(cur);return r};
  const arranged=g.photos&&g.arrange?`<div class="photo-rows">${g.arrange.map(spec=>{const [kind,list]=spec.split(':');const ix=list.split(',').map(Number);const ps=ix.map(n=>g.photos[n]).filter(Boolean);
   if(kind==='full')return `<div class="photo-row photo-row-full">${ps.map(photo).join('')}</div>`;
   if(kind==='pair'||kind==='trio')return `<div class="photo-row">${ps.map(photo).join('')}</div>`;
   if(kind==='featL'||kind==='featR')return `<div class="photo-feat ${kind==='featR'?'feat-r':'feat-l'}"><div class="feat-big">${photo(ps[0])}</div><div class="feat-stack">${ps.slice(1).map(photo).join('')}</div></div>`;
   return `<div class="photo-row">${ps.map(photo).join('')}</div>`}).join('')}</div>`:'';
  const photos=arranged?arranged:g.photos?(g.photos.length===1?`<div class="photo-grid photo-single">${g.photos.map(photo).join('')}</div>`:`<div class="photo-rows">${rows(g.photos).map(r=>`<div class="photo-row${r.length===1?(r[0][2]==='full'?' photo-row-full':' photo-row-solo'):''}">${r.map(photo).join('')}</div>`).join('')}</div>`):'';
  /* "feature": true in projects.js puts the description beside the first photo group */
  const feature=p.feature&&gi===0&&g.photos&&p.context;
  return `<section class="detail-group">${g.heading?`<h3 class="group-title">${g.heading}</h3>`:''}${g.intro?`<p class="group-intro">${g.intro}</p>`:''}${g.brands&&!p.topBrands?`<div class="brand-cards">${g.brands.map(b=>`<article class="brand-card"><img src="assets/${b[0]}" alt="${esc(b[1])}" loading="lazy"><hr><h4>Brand personality</h4><p>${b[2]}</p><h4>Target audience</h4><p>${b[3]}</p></article>`).join('')}</div>`:''}${g.slideshow&&!p.topDeck?deckHtml():''}${g.profiles?profileSliderHtml(p,g.profiles):''}${g.posts?selectPostsHtml:''}${feature?`<div class="feature-row"><div class="feature-side"><div class="feature-text"><p>${p.context}</p>${p.contribution?`<p>${p.contribution}</p>`:''}${p.contribution2?`<p>${p.contribution2}</p>`:''}</div>${g.hero?`<a class="feature-btn" href="assets/${g.hero.file}" target="_blank" rel="noopener">${g.hero.button} <span aria-hidden="true">\u2197</span></a>`:''}</div>${photos}</div>`:(g.hero&&g.photos&&g.photos.length===1&&!feature?`<div class="pair-row">${photos}${heroDoc(g.hero)}</div>`:photos)}${g.carousels?`<div class="carousel-tiles">${g.carousels.map(carouselInline).join('')}</div>`:''}${g.reels?`<div class="reels-row">${g.reels.map((r,i)=>`<figure><video controls playsinline preload="metadata" poster="assets/${r.replace('.mp4','-poster.jpg')}" aria-label="Reel ${i+1}"><source src="assets/${r}#t=0.6" type="video/mp4"></video></figure>`).join('')}</div>`:''}${g.videos?`<div class="video-grid">${g.videos.map(video).join('')}</div>`:''}${g.hero&&!feature&&!(g.photos&&g.photos.length===1)?heroDoc(g.hero):''}${g.docs?`<div class="doc-section${g.docsAlign==='left'?' doc-left':''}">${g.docsTitle?`<h4 class="docs-title">${g.docsTitle}</h4>`:''}<div class="doc-row"><div class="doc-list${g.docs.length<=2?' doc-grid-few':''}">${g.docs.map(doc).join('')}</div>${g.docsAside?`<figure class="doc-aside"><img style="--aside-w:${g.docsAside[2]||200}px" src="assets/${g.docsAside[0]}" alt="${esc(g.docsAside[1])}" loading="lazy"></figure>`:''}</div></div>`:''}</section>`}).join('');
}

/* Honours Thesis style pop-up: title and facts on the left, poster on the right, one document card below */
const TILE_ICON={chat:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.8-.9L3 21l1.9-5A8.4 8.4 0 1 1 21 11.5z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/></svg>',share:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/></svg>',shield:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.4 2.4L15.5 9.5"/></svg>'};
/* Honours-style window: text, tiles and the research brief button on the left, a visual on the right */
function renderHonours(p){
 const h=p.honours,hero=(p.groups.find(g=>g.hero)||{}).hero;
 return `<div class="honours-pop"><div class="honours-copy"><div class="honours-top"><p class="detail-cat">${categoryOf(p)}</p><h2 id="detail-title">${p.title}</h2><p class="eyebrow">${roleHtml(p.label)}</p><div class="honours-text">${[p.context,p.contribution,p.contribution2].filter(Boolean).map(t=>`<p>${t}</p>`).join('')}</div></div>${h.tiles?`<div class="honours-tiles">${h.tiles.map(t=>`<div class="honours-tile"><span class="honours-icon">${TILE_ICON[t[0]]||''}</span><b>${t[1]}</b><small>${t[2]}</small></div>`).join('')}</div>`:''}${hero?`<a class="honours-btn" href="assets/${hero.file}" target="_blank" rel="noopener">${hero.button||'Open PDF'} <span aria-hidden="true">\u2192</span></a>`:''}</div><figure class="honours-visual"><a class="sample-link" href="assets/${h.visual[0]}" target="_blank" rel="noopener" aria-label="Enlarge: ${esc(h.visual[1])}"><img src="assets/${h.visual[0]}" alt="${esc(h.visual[1])}"></a></figure></div>`;
}
function renderFeature(p){
 const words=p.title.split(' '),last=words.pop();
 const poster=(p.groups[0].photos||[])[0];
 const docs=(p.groups.find(g=>g.docs)||{}).docs||[];
 const doc=d=>`<a class="feature-doc" href="assets/${d[0]}" target="_blank" rel="noopener"><span class="feature-doc-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/></svg></span><span class="feature-doc-text"><b>${d[1]}</b><small>${d[3]||''}</small></span><span class="doc-action">${d[2]||'Open PDF'} \u2197</span></a>`;
 return `<div class="feature-pop"><div class="feature-top"><div class="feature-copy"><p class="detail-cat">${categoryOf(p)}</p><h2 id="detail-title">${words.join(' ')} <em>${last}</em></h2><span class="feature-pill">${p.label}</span><p class="feature-desc">${p.context}</p>${p.facts?`<dl class="feature-facts">${p.facts.map(f=>`<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl>`:''}</div>${poster?`<figure class="feature-poster"><a class="sample-link" href="assets/${poster[0]}" target="_blank" rel="noopener" aria-label="Enlarge: ${esc(poster[1])}"><img src="assets/${poster[0]}" alt="${esc(poster[1])}"></a><figcaption>Recruitment poster</figcaption></figure>`:''}</div><div class="feature-docs"><div class="feature-docs-head"><h3>Research summary</h3><span>${docs.length} document${docs.length===1?'':'s'}</span></div>${docs.map(doc).join('')}</div></div>`;
}


/* Hotel lobby slideshow: the slides from the PowerPoint, with the same 0.7s fade and 5s timing */
function deckHtml(){
 if(typeof lobbySlides==='undefined')return '';
 const slides=lobbySlides.map((sl,i)=>`<div class="dslide" data-i="${i}" style="background:${sl.bg}">${sl.html.replace(/ src="assets\/deck\//g,' data-src="assets/deck/').replace(/ loading="lazy"/g,'')}</div>`).join('');
 return `<div class="deck-wrap"><div class="deck" id="lobby-deck" tabindex="0" aria-label="Hotel lobby slideshow. Use the arrow keys to change slides.">${slides}</div><div class="deck-bar"><i></i></div><div class="deck-controls"><button type="button" class="deck-arrow" data-deck="prev" aria-label="Previous slide"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><span class="deck-count" aria-live="off"></span><button type="button" class="deck-arrow" data-deck="next" aria-label="Next slide"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button><button type="button" class="deck-arrow deck-play" data-deck="play" aria-label="Pause slideshow"></button></div></div>`;
}
let deckTimer=null;
function stopDeck(){clearInterval(deckTimer);deckTimer=null}
dialog.addEventListener('close',stopDeck);
function initDeck(){
 stopDeck();
 const deck=document.querySelector('#lobby-deck');
 if(!deck)return;
 const slides=[...deck.querySelectorAll('.dslide')],n=slides.length,bar=deck.parentNode.querySelector('.deck-bar i'),count=deck.parentNode.querySelector('.deck-count'),playBtn=deck.parentNode.querySelector('[data-deck="play"]');
 const SLIDE_MS=6000;let cur=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,t0=Date.now();
 const load=i=>{const el=slides[(i+n)%n];el.querySelectorAll('img[data-src]').forEach(im=>{im.src=im.dataset.src;im.removeAttribute('data-src')})};
 const show=i=>{cur=(i+n)%n;slides.forEach((el,k)=>el.classList.toggle('on',k===cur));load(cur);load(cur+1);count.textContent=(cur+1)+' / '+n;t0=Date.now();bar.style.width='0'};
 const setPlay=p=>{playing=p;playBtn.innerHTML=p?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5v14M15 5v14"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg>';playBtn.setAttribute('aria-label',p?'Pause slideshow':'Play slideshow');t0=Date.now()};
 deck.parentNode.addEventListener('click',e=>{const b=e.target.closest('[data-deck]');if(!b)return;const a=b.dataset.deck;if(a==='next')show(cur+1);else if(a==='prev')show(cur-1);else setPlay(!playing)});
 deck.addEventListener('click',()=>show(cur+1));
 deck.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();show(cur+1)}else if(e.key==='ArrowLeft'){e.preventDefault();show(cur-1)}});
 deckTimer=setInterval(()=>{if(!playing){bar.style.width='0';return}const f=(Date.now()-t0)/SLIDE_MS;bar.style.width=Math.min(100,f*100)+'%';if(f>=1)show(cur+1)},100);
 setPlay(playing);show(0);
}


/* A large, inviting card for the one document you most want people to open */
function heroDoc(h){
 const stats=h.stats?`<span class="hero-doc-stats">${h.stats.map(x=>`<span><b>${x[0]}</b><small>${x[1]}</small></span>`).join('')}</span>`:'';
 return `<a class="hero-doc" href="assets/${h.file}" target="_blank" rel="noopener"><span class="hero-doc-top"><img src="assets/${h.preview}" alt="First page of ${esc(h.title)}" loading="lazy"></span><span class="hero-doc-body"><span class="hero-doc-kicker">${h.kicker}</span><b class="hero-doc-title">${h.title}</b>${stats}<span class="hero-doc-text">${h.text}</span><span class="hero-doc-btn">${h.button} <span aria-hidden="true">\u2197</span></span></span></a>`;
}



/* Carousels shown in place, side by side: the cover image is the first frame, then the original slides in order */
const carouselInline=(c,ci)=>{const frames=(c.cover?[c.cover]:[]).concat(c.slides);const n=frames.length;const arrow=(d,path)=>`<button type="button" class="post-arrow ${d<0?'prev':'next'}" data-post-step="${d}" aria-label="${d<0?'Previous':'Next'} slide"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg></button>`;
 return `<section class="select-posts carousel-inline" aria-label="${String(c.title).replace(/"/g,'&quot;')}, ${n} slides"><div class="select-posts-stage"><div class="select-posts-track" tabindex="0">${frames.map((f,k)=>`<article class="select-post" aria-label="Slide ${k+1} of ${n}"><img src="assets/${f}" alt="${String(c.title).replace(/"/g,'&quot;')}, slide ${k+1} of ${n}" loading="lazy"></article>`).join('')}</div></div><div class="select-posts-nav">${arrow(-1,'M15 5l-7 7 7 7')}<span class="carousel-count" aria-live="polite">1 / ${n}</span>${arrow(1,'M9 5l7 7-7 7')}</div></section>`};

/* Carousels: previews open the full interactive carousel in an overlay (slides stay in their original order) */
let carouselOverlay=null,carouselData=[];
function closeCarousel(){if(!carouselOverlay)return;carouselOverlay.remove();carouselOverlay=null;document.removeEventListener('keydown',carouselKeys,true)}
function carouselKeys(e){if(e.key==='Escape'&&carouselOverlay){e.preventDefault();e.stopPropagation();closeCarousel()}}
function openCarousel(ci,trigger){
 const c=carouselData[ci];if(!c)return;closeCarousel();
 const ov=document.createElement('div');ov.className='carousel-overlay';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label',c.title);
 ov.innerHTML='<button type="button" class="carousel-close" aria-label="Close carousel">Close <span aria-hidden="true">\u00d7</span></button>'+carouselHtml(c,ci);
 ov.addEventListener('click',e=>{if(e.target===ov||e.target.closest('.carousel-close'))closeCarousel()});
 dialog.appendChild(ov);carouselOverlay=ov;ov.querySelectorAll('img').forEach(i=>i.loading='eager');
 initOneGallery(ov.querySelector('.select-posts'));document.addEventListener('keydown',carouselKeys,true);
 ov.querySelector('.carousel-close').focus();
}
document.querySelector('#project-detail').addEventListener('click',e=>{const t=e.target.closest('.carousel-tile');if(!t)return;const pr=projects.find(x=>x.groups&&x.groups.some(g=>g.carousels));carouselData=pr.groups.find(g=>g.carousels).carousels;openCarousel(Number(t.dataset.carousel),t)});
dialog.addEventListener('close',closeCarousel);

/* landscape documents (slides, programs) get a wide card; portrait pages get a tall one */
function layoutFeat(el){
 const big=el.querySelector('.feat-big'),stack=el.querySelector('.feat-stack');
 if(!big||!stack)return;
 if(matchMedia('(max-width:700px)').matches){big.style.flex='';stack.style.flex='';return}
 const ratio=f=>{const i=f.querySelector('img');return i&&i.naturalWidth?i.naturalWidth/i.naturalHeight:0};
 const R1=ratio(big.querySelector('figure')),rs=[...stack.querySelectorAll('figure')].map(ratio);
 if(!R1||rs.some(r=>!r))return;
 const T=el.clientWidth,gap=28,s=rs.reduce((t,r)=>t+1/r,0),n=rs.length;
 /* the stack's total height (its photos plus the gaps between them) equals the big photo's height */
 const W2=(T-gap-R1*(n-1)*gap)/(R1*s+1),W1=T-gap-W2;
 big.style.flex='0 0 '+W1.toFixed(1)+'px';stack.style.flex='0 0 '+W2.toFixed(1)+'px';
}
function fitPhotos(){
 /* each photo keeps its own shape (no cropping); photos in a row share one height */
 document.querySelectorAll('#project-detail .photo-row figure,#project-detail .photo-feat figure').forEach(f=>{
  const img=f.querySelector('img');
  const set=()=>{const r=img.naturalWidth/img.naturalHeight;f.style.setProperty('--r',r.toFixed(3));if(r>2)f.classList.add('pano');const feat=f.closest('.photo-feat');if(feat)layoutFeat(feat)};
  if(img.complete&&img.naturalWidth)set();else img.addEventListener('load',set,{once:true});
 });
}
window.addEventListener('resize',()=>document.querySelectorAll('#project-detail .photo-feat').forEach(layoutFeat));
function fitDocs(){
 fitPhotos();
 document.querySelectorAll('#project-detail .doc-thumb img').forEach(img=>{
  const mark=()=>img.closest('.doc-card').classList.toggle('wide',img.naturalWidth>img.naturalHeight*1.15);
  if(img.complete&&img.naturalWidth)mark();else img.addEventListener('load',mark,{once:true});
 });
}

// Keep enlarged samples in the portfolio so readers can zoom without losing their place.
document.body.insertAdjacentHTML('beforeend', `<dialog id="sample-viewer" aria-labelledby="sample-title"><div class="sample-toolbar"><h2 id="sample-title">Work sample</h2><div class="sample-actions"><button id="sample-zoom" type="button" aria-pressed="false">Zoom in</button><button id="sample-close" type="button">Close image ×</button></div></div><div class="sample-scroll" tabindex="0" aria-label="Image viewing area. Scroll to read the enlarged page."><img id="sample-image" alt=""></div></dialog>`);
const sampleViewer=document.querySelector('#sample-viewer');
const sampleImage=document.querySelector('#sample-image');
const sampleZoom=document.querySelector('#sample-zoom');
const sampleScroll=document.querySelector('.sample-scroll');
let sampleTrigger;
function resetSampleZoom(){sampleViewer.classList.remove('zoomed');sampleZoom.textContent='Zoom in';sampleZoom.setAttribute('aria-pressed','false');}
document.querySelector('#project-detail').addEventListener('click',event=>{
 const link=event.target.closest('a[href^="assets/"]');
 if(link && /\.pdf(?:#|$)/i.test(link.getAttribute('href')))return;
 if(!link||link.dataset.noViewer||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
 event.preventDefault();sampleTrigger=link;
 sampleImage.src=link.getAttribute('href');
 const caption=link.dataset.caption||link.closest('figure').querySelector('img').alt;
 sampleImage.alt=caption;document.querySelector('#sample-title').textContent=caption;
 resetSampleZoom();sampleViewer.showModal();sampleScroll.scrollTop=0;sampleScroll.scrollLeft=0;
});
sampleZoom.addEventListener('click',()=>{
 const zoomed=sampleViewer.classList.toggle('zoomed');
 sampleZoom.textContent=zoomed?'Fit to width':'Zoom in';
 sampleZoom.setAttribute('aria-pressed',String(zoomed));
 if(!zoomed){sampleScroll.scrollLeft=0;}
});
sampleImage.addEventListener('click',()=>sampleZoom.click());
document.querySelector('#sample-close').addEventListener('click',()=>sampleViewer.close());
sampleViewer.addEventListener('close',()=>{resetSampleZoom();sampleTrigger?.focus();});

function initPromotionGallery(){
 const gallery=document.querySelector('.promotion-gallery');
 if(!gallery)return;
 const track=gallery.querySelector('.promotion-track');
 const thumbs=[...gallery.querySelectorAll('[data-poster-index]')];
 let current=0;
 const update=()=>{current=Math.round(track.scrollLeft/track.clientWidth);thumbs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===current)));gallery.querySelector('.promotion-position').textContent=`${current+1} / ${thumbs.length}`;gallery.querySelector('[data-poster-step="-1"]').disabled=current===0;gallery.querySelector('[data-poster-step="1"]').disabled=current===thumbs.length-1;};
 const go=index=>track.scrollTo({left:Math.max(0,Math.min(thumbs.length-1,index))*track.clientWidth,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 gallery.addEventListener('click',e=>{const thumb=e.target.closest('[data-poster-index]');const arrow=e.target.closest('[data-poster-step]');if(thumb)go(Number(thumb.dataset.posterIndex));if(arrow)go(current+Number(arrow.dataset.posterStep));});
 track.addEventListener('scroll',update,{passive:true});
 track.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(current+(e.key==='ArrowRight'?1:-1));}});
 update();
}

function initOneGallery(gallery){
 const track=gallery.querySelector('.select-posts-track');
 const posts=[...track.querySelectorAll('.select-post')];
 const dots=[...gallery.querySelectorAll('.select-posts-dots button')];
 posts.forEach(post=>{const toggle=post.querySelector('.select-post-caption-toggle'),cap=post.querySelector('.select-post-caption');if(!toggle)return;toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!open));cap.classList.toggle('is-open',!open);toggle.textContent=open?'View caption':'Hide caption'})});
 const index=()=>Math.max(0,Math.min(posts.length-1,Math.round(track.scrollLeft/Math.max(1,track.clientWidth))));
 const go=i=>{i=Math.max(0,Math.min(posts.length-1,i));const cc=gallery.querySelector('.carousel-count');if(cc)cc.textContent=(i+1)+' / '+posts.length;const target=i*track.clientWidth;const from=track.scrollLeft;const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;track.style.scrollSnapType='none';if(reduce||Math.abs(target-from)<2){track.scrollLeft=target;requestAnimationFrame(()=>{track.style.scrollSnapType='';update()});return}const t0=performance.now(),dur=420;const step=now=>{const k=Math.min(1,(now-t0)/dur);const e=1-Math.pow(1-k,3);track.scrollLeft=from+(target-from)*e;if(k<1)requestAnimationFrame(step);else{track.style.scrollSnapType='';update()}};requestAnimationFrame(step)};
 const count=gallery.querySelector('.carousel-count');const update=()=>{const i=index();dots.forEach((dot,n)=>dot.setAttribute('aria-selected',String(n===i)));if(count)count.textContent=(i+1)+' / '+posts.length};
 dots.forEach((dot,i)=>dot.addEventListener('click',()=>{go(i);dots.forEach((d,n)=>d.setAttribute('aria-selected',String(n===i)))}));
 gallery.querySelectorAll('[data-post-step]').forEach(b=>b.addEventListener('click',()=>{const n=Math.max(0,Math.min(posts.length-1,index()+Number(b.dataset.postStep)));go(n);dots.forEach((d,k)=>d.setAttribute('aria-selected',String(k===n)))}));
 track.addEventListener('scroll',update,{passive:true});
 track.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const n=Math.max(0,Math.min(posts.length-1,index()+(e.key==='ArrowRight'?1:-1)));go(n);dots.forEach((d,k)=>d.setAttribute('aria-selected',String(k===n)))}});
 update();
}
function initSelectPosts(){document.querySelectorAll('.select-posts').forEach(initOneGallery)}

/* cover videos play silently on a loop; people who prefer reduced motion see the still frame */
document.querySelectorAll('video.cover-video').forEach(v=>{v.muted=true;if(matchMedia('(prefers-reduced-motion: reduce)').matches){v.removeAttribute('autoplay');v.pause()}else{const pl=v.play();if(pl&&pl.catch)pl.catch(()=>{})}});

/* PDF links open in an in-page viewer that draws each page itself (pdf.js), so files show even where new tabs and built-in PDF viewers are blocked */
document.body.insertAdjacentHTML('beforeend','<dialog id="pdf-viewer" aria-label="Document viewer"><div class="pdf-bar"><span id="pdf-title"></span><span class="pdf-actions"><a id="pdf-newtab" target="_blank" rel="noopener">Open in new tab</a><button type="button" id="pdf-close">Close \u00d7</button></span></div><div id="pdf-pages" tabindex="0"></div></dialog>');
(function(){
 const dlg=document.querySelector('#pdf-viewer'),pages=document.querySelector('#pdf-pages');
 const PDFJS='assets/vendor/';
 let lib=null,token=0;
 const load=()=>lib||(lib=new Promise((res,rej)=>{
  const sc=document.createElement('script');sc.src=PDFJS+'pdf.min.js';
  sc.onload=()=>{try{window.pdfjsLib.GlobalWorkerOptions.workerSrc=new URL(PDFJS+'pdf.worker.min.js',document.baseURI).href;res(window.pdfjsLib)}catch(e){rej(e)}};
  sc.onerror=rej;document.head.appendChild(sc)}));
 const fail=(url)=>{pages.innerHTML='<p class="pdf-msg">This file cannot be shown here. <a href="'+url+'" target="_blank" rel="noopener">Open it in a new tab</a>.</p>'};
 async function show(url){
  const my=++token;pages.innerHTML='<p class="pdf-msg">Loading\u2026</p>';
  try{
   const lib=await load();const doc=await lib.getDocument({url}).promise;if(my!==token)return;
   pages.innerHTML='';const w=Math.min(pages.clientWidth-24,980),dpr=Math.min(window.devicePixelRatio||1,2);
   for(let n=1;n<=doc.numPages;n++){
    const pg=await doc.getPage(n);if(my!==token)return;
    const base=pg.getViewport({scale:1}),sc=w/base.width,vp=pg.getViewport({scale:sc*dpr});
    const cv=document.createElement('canvas');cv.width=vp.width;cv.height=vp.height;cv.style.width=Math.round(vp.width/dpr)+'px';cv.style.height=Math.round(vp.height/dpr)+'px';cv.className='pdf-page';
    pages.appendChild(cv);await pg.render({canvasContext:cv.getContext('2d'),viewport:vp}).promise;
   }
  }catch(e){if(my===token)fail(url)}
 }
 document.addEventListener('click',e=>{
  const a=e.target.closest('#project-detail a[href]');if(!a)return;
  const raw=a.getAttribute('href')||'';if(!/\.pdf(?:#|$)/i.test(raw)||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();e.stopImmediatePropagation();
  const url=encodeURI(decodeURI(raw));
  document.querySelector('#pdf-title').textContent=decodeURI(raw).replace(/^assets\//,'').replace(/\.pdf$/i,'');
  document.querySelector('#pdf-newtab').href=url;pages.scrollTop=0;dlg.showModal();show(url);
 },true);
 document.querySelector('#pdf-close').addEventListener('click',()=>dlg.close());
 dlg.addEventListener('close',()=>{token++;setTimeout(()=>{if(!dlg.open)pages.innerHTML=''},0)});
})();
