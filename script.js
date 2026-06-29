const topics = [
  {name:'All Topics', desc:'Search and filter every topic, feature, update, decision and document.', status:'Open archive', updates:34, questions:6, all:true, features:['Search','Filters','Archive']},
  {name:'Public Access & Safety', desc:'Lighting, opening hours, emergency access, nuisance, construction safety and digital privacy.', status:'Open for input', updates:5, questions:3, features:['Lighting','Night access','Emergency routes','Stewardship']},
  {name:'Green & Nature', desc:'Planting, shade, biodiversity, heat, water and long-term maintenance.', status:'Being explored', updates:3, questions:2, features:['Planting','Shade','Water','Biodiversity']},
  {name:'Sport & Movement', desc:'Walking, climbing, running, urban sports and inclusive activity.', status:'Open for input', updates:4, questions:1, features:['Mountain path','Climbing','Running route']},
  {name:'Housing', desc:'Affordability, housing mix, access, governance and long-term local value.', status:'Under review', updates:2, questions:1, features:['Affordable homes','Student housing','Access model']},
  {name:'Community & Culture', desc:'Meeting space, events, local programming, youth activity and cultural use.', status:'Open for input', updates:4, questions:2, features:['Events','Community room','Youth programming']},
  {name:'Mobility & Accessibility', desc:'Walking, cycling, public transport, parking, disabled access and emergency routes.', status:'Being explored', updates:3, questions:1, features:['Cycling','Entrances','Lift access']},
  {name:'Funding & Governance', desc:'Partnerships, donations, municipality, land, permissions and decision-making.', status:'Under review', updates:2, questions:0, features:['Partners','Municipality','Decision process']}
];

const categoryLabels = {
  topics: 'Topics',
  updates: 'Latest updates',
  feedback: 'Open for feedback',
  moments: 'Upcoming moments',
  heard: 'What we heard',
  changed: 'What changed',
  documents: 'Documents & sources'
};

const cards = {
  updates: [
    ['Update','Safety questions now open for feedback','We are collecting local knowledge about lighting, night-time use and places that currently feel unsafe.','Public Access & Safety','Night access','Open for input'],
    ['Update','Topic rooms added to the participation hub','Visitors can now explore the project through issues such as green space, housing and mobility.','All Topics','Search','Published'],
    ['Update','New document library structure proposed','Sources will be labelled as Peak, municipality, press, community or expert input.','Documents','Source labels','Draft'],
    ['Update','Community programming added as a priority area','The hub will show open ideas for meetings, culture, youth activity and events.','Community & Culture','Events','Open for input']
  ],
  feedback: [
    ['Feedback','Where do people currently feel unsafe?','Share local knowledge about specific locations, routes or times around the site.','Public Access & Safety','Lighting','Open for input'],
    ['Feedback','What should shaded resting areas support?','Help prioritise shade, seating and green routes for different users.','Green & Nature','Shade','Open for input'],
    ['Feedback','Which community uses should come first?','Tell us which activities, groups or local needs should guide early programming.','Community & Culture','Community room','Open for input'],
    ['Feedback','How should evening events be managed?','Share concerns or ideas about event timing, noise, safety and stewardship.','Neighbourhood Impact','Events','Open for input']
  ],
  moments: [
    ['Event','Neighbourhood feedback summary','Recurring themes will be published and linked to active decisions.','All Topics','What we heard','Upcoming'],
    ['Event','Safety walk around the area','Walk the site and identify unclear, unsafe or important routes.','Public Access & Safety','Local knowledge','Upcoming'],
    ['Event','Design options review','Compare early options for access, routes, greenery and public use.','Design & Architecture','Mountain path','Upcoming'],
    ['Event','Partner roundtable','Explore funding, programming and long-term stewardship.','Funding & Governance','Partners','Upcoming']
  ],
  heard: [
    ['Heard','People want evening access with clear management','Residents see value in evening use but raised concerns about lighting, noise and safety.','Public Access & Safety','Night access','Theme'],
    ['Heard','Green space should provide rest, not only spectacle','Feedback emphasised shade, seating, biodiversity and calm places.','Green & Nature','Planting','Theme'],
    ['Heard','Young people need a stronger voice','The hub should actively gather input from children, teenagers and young adults.','Community & Culture','Youth','Needs input'],
    ['Heard','People want clarity on who decides what','Questions keep returning to land, permissions, partners and decision authority.','Governance','Decision process','Theme']
  ],
  changed: [
    ['Decision','Safety is now a standalone topic room','Safety feedback was recurring, so it now has a dedicated place with open questions and related decisions.','Public Access & Safety','Topic structure','Changed because of feedback'],
    ['Decision','Night-time access model not decided yet','The team is comparing open, managed and zone-based access before proposing a direction.','Public Access & Safety','Night access','Under review'],
    ['Decision','Decision records added to the product design','Each meaningful decision will show inputs considered, trade-offs, next step and date updated.','Governance','Decision trail','Changed'],
    ['Decision','Documents now need source labels','Source badges will separate Peak updates, municipal documents, press and expert input.','Documents','Source labels','Changed']
  ],
  documents: [
    ['Document','Participation summary template','A reusable format for What we heard, What changed and open questions.','Documents','Meeting recap','Template'],
    ['Document','Municipal context tracker','External council and area documents can be linked while staying separate from official Peak updates.','Governance','Municipality','Source'],
    ['Document','Topic taxonomy sheet','Definitions for categories, topics, features and item types.','All Topics','Taxonomy','Internal'],
    ['Document','Feedback moderation guide','How input is reviewed, grouped, answered and reflected in public summaries.','Feedback','Moderation','Draft']
  ]
};

const badgeClass = {Update:'update',Feedback:'feedback',Event:'event',Decision:'decision',Document:'document',Heard:'heard',Topic:'feedback'};

function cardHTML([type,title,desc,topic,feature,status]){
  return `<article class="card"><div><span class="badge ${badgeClass[type] || 'update'}">${type} · ${status}</span><h3>${title}</h3><p>${desc}</p></div><div><div class="card-footer"><span class="tag">${topic}</span><span class="tag">${feature}</span></div><button class="card-cta" data-view="${type === 'Decision' ? 'decision' : type === 'Feedback' ? 'feedback' : 'topicDetail'}" data-topic="${topic}">${type === 'Feedback' ? 'Respond' : type === 'Decision' ? 'View decision' : 'Read more'} →</button></div></article>`;
}

function renderHome(){
  const topicWrap = document.getElementById('topicCards');
  topicWrap.innerHTML = topics.map(t=>`<article class="topic-card ${t.all ? 'all' : ''}" data-topic-open="${t.name}"><div><span class="badge ${t.all ? 'decision' : 'feedback'}">${t.status}</span><h3>${t.name}</h3><p>${t.desc}</p></div><div><div class="stats"><span>${t.questions} open questions</span><span>${t.updates} updates</span></div><button class="card-cta" data-view="${t.all ? 'topics' : 'topicDetail'}" data-topic="${t.name}">${t.all ? 'Open archive' : 'Open topic'} →</button></div></article>`).join('');
  document.getElementById('updatesCards').innerHTML = cards.updates.map(cardHTML).join('');
  document.getElementById('feedbackCards').innerHTML = cards.feedback.map(cardHTML).join('');
  document.getElementById('momentCards').innerHTML = cards.moments.map(cardHTML).join('');
  document.getElementById('heardCards').innerHTML = cards.heard.map(cardHTML).join('');
  document.getElementById('changedCards').innerHTML = cards.changed.map(cardHTML).join('');
  document.getElementById('documentCards').innerHTML = cards.documents.map(cardHTML).join('');
}

function allItems(){
  const topicItems = topics.map(t=>({
    category:'Topics',
    type:'Topic',
    title:t.name,
    desc:t.desc,
    topic:t.name,
    feature:t.features.join(', '),
    status:t.status
  }));
  const other = Object.entries(cards).flatMap(([key,items])=>items.map(c=>({
    category: categoryLabels[key],
    type:c[0],
    title:c[1],
    desc:c[2],
    topic:c[3],
    feature:c[4],
    status:c[5]
  })));
  return [...topicItems,...other];
}

function topicOptions(){
  const source = new Set(topics.filter(t=>!t.all).map(t=>t.name));
  allItems().forEach(item=>{
    if(item.topic && item.topic !== 'All Topics') source.add(item.topic);
  });
  return Array.from(source).sort();
}

function renderFilters(){
  const categories = Object.values(categoryLabels);
  const categoryOptions = '<option value="all">All categories</option>' + categories.map(c=>`<option>${c}</option>`).join('');
  const topicOpts = '<option value="all">All topics</option>' + topicOptions().map(t=>`<option>${t}</option>`).join('');
  ['categoryFilter','homeCategoryFilter'].forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.innerHTML = categoryOptions;
  });
  ['topicFilter','homeTopicFilter'].forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.innerHTML = topicOpts;
  });
}

function selectedFiltersSummary(q, category, topic, status){
  const active = [];
  if(q) active.push(`Keyword: “${q}”`);
  if(category !== 'all') active.push(`Category: ${category}`);
  if(topic !== 'all') active.push(`Topic: ${topic}`);
  if(status !== 'all') active.push(`Status: ${status}`);
  return active.length ? active.join(' · ') : 'Showing everything';
}

function renderResults(){
  const q = document.getElementById('searchInput').value.toLowerCase().trim();
  const category = document.getElementById('categoryFilter').value;
  const topic = document.getElementById('topicFilter').value;
  const status = document.getElementById('statusFilter').value;
  const filtered = allItems().filter(item=>{
    const hay = `${item.category} ${item.type} ${item.title} ${item.desc} ${item.topic} ${item.feature} ${item.status}`.toLowerCase();
    const qOk = !q || hay.includes(q);
    const cOk = category === 'all' || item.category === category;
    const tOk = topic === 'all' || item.topic === topic || item.title === topic;
    const sOk = status === 'all' || item.status === status;
    return qOk && cOk && tOk && sOk;
  });
  document.getElementById('resultCount').textContent = `${filtered.length} result${filtered.length === 1 ? '' : 's'}`;
  const summary = document.getElementById('activeFilters');
  if(summary) summary.textContent = selectedFiltersSummary(document.getElementById('searchInput').value.trim(), category, topic, status);
  document.getElementById('resultsGrid').innerHTML = filtered.map(item=>`<article class="result-card"><span class="badge ${badgeClass[item.type] || 'update'}">${item.category} · ${item.status}</span><h3>${item.title}</h3><p>${item.desc}</p><div class="card-footer"><span class="tag">${item.topic}</span><span class="tag">${item.feature}</span></div><button class="card-cta" data-view="${item.type==='Topic' ? 'topicDetail' : item.type==='Feedback' ? 'feedback' : item.type==='Decision' ? 'decision' : 'topicDetail'}" data-topic="${item.topic}">${item.type==='Feedback' ? 'Respond' : 'Open'} →</button></article>`).join('');
}

function clearArchiveFilters(){
  document.getElementById('searchInput').value = '';
  document.getElementById('categoryFilter').value = 'all';
  document.getElementById('topicFilter').value = 'all';
  document.getElementById('statusFilter').value = 'all';
  renderResults();
}

function applyHomeSearch(){
  const homeSearch = document.getElementById('homeSearchInput');
  const homeCategory = document.getElementById('homeCategoryFilter');
  const homeTopic = document.getElementById('homeTopicFilter');
  document.getElementById('searchInput').value = homeSearch ? homeSearch.value : '';
  document.getElementById('categoryFilter').value = homeCategory ? homeCategory.value : 'all';
  document.getElementById('topicFilter').value = homeTopic ? homeTopic.value : 'all';
  document.getElementById('statusFilter').value = 'all';
  showView('topics');
}

function clearHomeSearch(){
  document.getElementById('homeSearchInput').value = '';
  document.getElementById('homeCategoryFilter').value = 'all';
  document.getElementById('homeTopicFilter').value = 'all';
}

function showView(name){
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  const el = document.getElementById(`${name}View`);
  if(el) el.classList.add('active');
  window.scrollTo({top:0,behavior:'smooth'});
  if(name==='topics') renderResults();
}

function renderTopicDetail(topicName='Public Access & Safety'){
  const t = topics.find(x=>x.name===topicName && !x.all) || topics[1];
  document.getElementById('topicDetail').innerHTML = `
    <div class="topic-hero">
      <div>
        <p class="kicker">Topic room</p>
        <h1>${t.name}</h1>
        <p class="lead">${t.desc}</p>
        <div class="hero-actions"><button class="primary" data-view="feedback">Give feedback on this topic</button><button class="secondary" data-view="decision">View related decisions</button></div>
      </div>
      <div class="snapshot-grid">
        <div><strong>Status</strong><p>${t.status}</p></div>
        <div><strong>Open questions</strong><p>${t.questions} active prompts</p></div>
        <div><strong>Latest update</strong><p>${t.updates} recent updates</p></div>
        <div><strong>Next step</strong><p>Summarise feedback and publish options.</p></div>
      </div>
    </div>
    <div class="topic-sections">
      <section class="section-card"><h2>Open questions</h2><ul><li>What should be prioritised in this topic?</li><li>Who is most affected?</li><li>What local knowledge should guide the next step?</li></ul></section>
      <section class="section-card"><h2>Related features</h2><ul>${t.features.map(f=>`<li>${f}</li>`).join('')}</ul></section>
      <section class="section-card"><h2>What we heard</h2><p>Recurring themes will be grouped here after feedback review, with a clear link to the decision trail.</p></section>
      <section class="section-card"><h2>What changed</h2><p>Changes influenced by feedback will be shown here with status, trade-offs and next steps.</p></section>
    </div>`;
  showView('topicDetail');
}

document.addEventListener('click', e=>{
  const viewBtn = e.target.closest('[data-view]');
  if(viewBtn){
    const view = viewBtn.dataset.view;
    if(view === 'topicDetail') renderTopicDetail(viewBtn.dataset.topic);
    else showView(view);
  }
  const topicOpen = e.target.closest('[data-topic-open]');
  if(topicOpen) renderTopicDetail(topicOpen.dataset.topicOpen);
  const chip = e.target.closest('[data-search]');
  if(chip){ document.getElementById('searchInput').value = chip.dataset.search; renderResults(); }
  if(e.target.id === 'homeSearchButton') applyHomeSearch();
  if(e.target.id === 'homeClearSearchButton') clearHomeSearch();
  if(e.target.id === 'clearFiltersButton') clearArchiveFilters();
});

['searchInput','categoryFilter','topicFilter','statusFilter'].forEach(id=>{
  document.addEventListener('input', e=>{ if(e.target.id===id) renderResults(); });
  document.addEventListener('change', e=>{ if(e.target.id===id) renderResults(); });
});

document.addEventListener('keydown', e=>{
  if(e.key === 'Enter' && ['homeSearchInput','homeCategoryFilter','homeTopicFilter'].includes(e.target.id)) applyHomeSearch();
});

renderHome();
renderFilters();
renderResults();
