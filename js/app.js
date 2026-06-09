/* 中华中药百科 - 主应用 */
const CAT_MAP={'补益药':'tonic','清热药':'heat_clearing','解表药':'exterior_releasing','泻下药':'purgative','化痰止咳平喘药':'phlegm','理气药':'qi_regulating','活血化瘀药':'blood_invigorating','安神药':'calming','平肝息风药':'liver_wind','开窍药':'orifice_opening','补阳药':'yang_tonic','补阴药':'yin_tonic','祛风湿药':'wind_damp','收涩药':'astringent','驱虫药':'antiparasitic','消食药':'digestive','利水渗湿药':'diuretic','温里药':'interior_warming','外用药':'external'};
const CAT_REV={};Object.entries(CAT_MAP).forEach(([k,v])=>{CAT_REV[v]=k;});

let herbs=[], currentLang='zh';

async function init(){
  I18N.init(); currentLang=I18N.currentLang;
  try{ let r=await fetch('herbs.json'); herbs=await r.json(); SearchEngine.buildIndex(herbs); document.getElementById('statCount').textContent=herbs.length; }
  catch(e){ console.error(e); }
  initTheme(); bindEvents(); Router.onChange((p,pr)=>{ renderPage(p,pr); }); Router.handleHashChange();
  Router.onChange((p,pr)=>{ renderPage(p,pr); });
  updateI18n();
}

function initTheme(){
  const saved=localStorage.getItem('zhongyao_theme');
  if(saved==='dark' || (!saved && window.matchMedia('(prefers-color-scheme:dark)').matches)) document.documentElement.setAttribute('data-theme','dark');
  else document.documentElement.setAttribute('data-theme','light');
}

function toggleDarkMode(){
  const cur=document.documentElement.getAttribute('data-theme');
  const next=cur==='dark'?'light':'dark';
  document.documentElement.setAttribute('data-theme',next);
  localStorage.setItem('zhongyao_theme',next);
}

function bindEvents(){
  document.querySelectorAll('[data-nav]').forEach(el=>{ el.addEventListener('click',function(e){ e.preventDefault(); Router.navigate(this.dataset.nav); }); });
  document.getElementById('btnMobileMenu')?.addEventListener('click',()=>{ document.getElementById('mainNav')?.classList.toggle('open'); });
  document.getElementById('btnDarkMode')?.addEventListener('click',toggleDarkMode);
  document.querySelectorAll('.lang-btn').forEach(btn=>{ btn.addEventListener('click',function(){ I18N.setLanguage(this.dataset.lang); currentLang=I18N.currentLang; updateI18n(); renderCurrentPage(); }); });
  const si=document.getElementById('searchInput');
  document.getElementById('btnSearch')?.addEventListener('click',doSearch);
  si?.addEventListener('keydown',function(e){ if(e.key==='Enter') doSearch(); });
  si?.addEventListener('input',function(){ handleSuggestions(this.value); });
  document.addEventListener('click',function(e){ const ss=document.getElementById('searchSuggestions'); if(!si?.contains(e.target) && !ss?.contains(e.target)) ss?.classList.remove('active'); });
  document.getElementById('btnRandomRefresh')?.addEventListener('click',()=>renderRandomHerbs());
  document.getElementById('btnAiSearch')?.addEventListener('click',doAiSearch);
  document.getElementById('aiSymptomInput')?.addEventListener('keydown',function(e){ if(e.key==='Enter') doAiSearch(); });
  document.querySelectorAll('.symptom-tag').forEach(tag=>{ tag.addEventListener('click',function(){ document.getElementById('aiSymptomInput').value=this.dataset.symptom; doAiSearch(); }); });
}

function renderPage(page,params){
  switch(page){
    case 'home': renderQuickCats(); renderHotHerbs(); renderRandomHerbs(); renderRecentHistory(); break;
    case 'categories': renderCatsList(); break;
    case 'category-detail': renderCatDetail(params.category); break;
    case 'food-therapy': renderFoodTherapy(); break;
    case 'favorites': renderFavorites(); break;
    case 'detail': renderDetail(params.id); break;
    case 'ai-consult': break;
  }
  updateI18n();
}

function renderCurrentPage(){
  const {page,params}=Router.getCurrentPage();
  renderPage(page,params);
}

function updateI18n(){ I18N.applyLanguage(); }

function getHerbName(h){ return currentLang==='zh'?h.name_zh:(h['name_'+currentLang]||h.name_en||h.name_zh); }
function getCatNameZh(key){ return CAT_REV[key]||key; }

function renderHerbCard(h){
  const name=getHerbName(h);
  const cat=CAT_REV[CAT_MAP[h.category]]||h.category||'';
  const favClass=Storage.isFavorite(h.id)?' active':'';
  const foodBadge=h.food_therapy?'<span class="card-badge badge-food">🍲 药食同源</span>':'';
  const toxicBadge=h.toxicity&&h.toxicity!=='无毒'?`<span class="card-badge badge-toxic">⚠️ ${h.toxicity}</span>`:'';
  const pinyin=h.pinyin||'';
  return `<div class="herb-card" onclick="Router.navigate('detail',{id:${h.id}})" style="animation-delay:${Math.random()*0.2}s">
    <div class="card-img-wrap">
      <div class="card-img-placeholder">🌿</div>
      <button class="card-fav${favClass}" onclick="event.stopPropagation();toggleFav(${h.id},this)" title="收藏">♥</button>
      ${foodBadge}${toxicBadge}
    </div>
    <div class="card-body">
      <div class="card-name">${name}</div>
      <div class="card-latin">${pinyin}</div>
      <div class="card-tags"><span class="card-tag">${cat}</span></div>
    </div>
  </div>`;
}

function renderCards(herbList,gridId){
  const grid=document.getElementById(gridId);
  if(!grid) return;
  grid.innerHTML=herbList.map(h=>renderHerbCard(h)).join('');
}

function renderQuickCats(){
  const grid=document.getElementById('categoriesGrid');
  if(!grid) return;
  const cats=[{k:'tonic',i:'💪'},{k:'heat_clearing',i:'❄️'},{k:'exterior_releasing',i:'🌬️'},{k:'blood_invigorating',i:'🩸'},{k:'qi_regulating',i:'🌀'},{k:'diuretic',i:'💧'},{k:'food_therapy',i:'🍲'}];
  const names={tonic:{zh:'补益药'},heat_clearing:{zh:'清热药'},exterior_releasing:{zh:'解表药'},blood_invigorating:{zh:'活血化瘀药'},qi_regulating:{zh:'理气药'},diuretic:{zh:'利水渗湿药'},food_therapy:{zh:'药食同源'}};
  grid.innerHTML=cats.map(c=>{
    let count;
    if(c.k==='food_therapy') count=herbs.filter(h=>h.food_therapy).length;
    else count=herbs.filter(h=>CAT_MAP[h.category]===c.k).length;
    const name=(names[c.k]&&names[c.k][currentLang])||getCatNameZh(c.k)||c.k;
    return `<div class="category-card" onclick="Router.navigate('category-detail',{category:'${c.k}'})"><span class="cat-icon">${c.i}</span><div class="cat-name">${name}</div><div class="cat-count">${count} 种</div></div>`;
  }).join('');
}

function renderHotHerbs(){ renderCards(herbs.slice(0,12),'hotHerbsGrid'); }

function renderRandomHerbs(){
  const shuffled=[...herbs].sort(()=>Math.random()-0.5).slice(0,8);
  renderCards(shuffled,'randomHerbsGrid');
}

function renderRecentHistory(){
  const hist=Storage.getRecentHistory(8);
  if(!hist.length){ document.getElementById('recentSection').style.display='none'; return; }
  document.getElementById('recentSection').style.display='block';
  const list=hist.map(id=>herbs.find(h=>String(h.id)===String(id))).filter(Boolean);
  renderCards(list,'recentHerbsGrid');
}

function renderCatsList(){
  const list=document.getElementById('categoriesList');
  if(!list) return;
  const cats=[{k:'tonic',i:'💪'},{k:'heat_clearing',i:'❄️'},{k:'exterior_releasing',i:'🌬️'},{k:'purgative',i:'💊'},{k:'phlegm',i:'🫁'},{k:'qi_regulating',i:'🌀'},{k:'blood_invigorating',i:'🩸'},{k:'calming',i:'😌'},{k:'liver_wind',i:'🧠'},{k:'orifice_opening',i:'🚪'},{k:'yang_tonic',i:'🔥'},{k:'yin_tonic',i:'💦'},{k:'wind_damp',i:'🦴'},{k:'astringent',i:'🔒'},{k:'antiparasitic',i:'🐛'},{k:'digestive',i:'🍽️'},{k:'diuretic',i:'💧'},{k:'interior_warming',i:'♨️'},{k:'external',i:'🧴'},{k:'food_therapy',i:'🍲'}];
  list.innerHTML=cats.map(c=>{
    let count;
    if(c.k==='food_therapy') count=herbs.filter(h=>h.food_therapy).length;
    else count=herbs.filter(h=>CAT_MAP[h.category]===c.k).length;
    const name=getCatNameZh(c.k);
    return `<div class="cat-list-item" onclick="Router.navigate('category-detail',{category:'${c.k}'})"><div class="cat-info"><span class="cat-icon">${c.i}</span><span class="cat-name">${name}</span><span class="cat-count">${count} 种</span></div><span class="cat-arrow">→</span></div>`;
  }).join('');
}

function renderCatDetail(catKey){
  document.getElementById('categoryDetailTitle').textContent=getCatNameZh(catKey);
  let list;
  if(catKey==='food_therapy') list=herbs.filter(h=>h.food_therapy);
  else list=herbs.filter(h=>CAT_MAP[h.category]===catKey);
  renderCards(list,'categoryHerbsGrid');
}

function renderFoodTherapy(){ renderCards(herbs.filter(h=>h.food_therapy),'foodHerbsGrid'); }

function renderFavorites(){
  const favs=Storage.getFavorites();
  const empty=document.getElementById('favoritesEmpty');
  if(!favs.length){ if(empty) empty.style.display='block'; return; }
  if(empty) empty.style.display='none';
  const list=favs.map(id=>herbs.find(h=>String(h.id)===String(id))).filter(Boolean);
  renderCards(list,'favoritesHerbsGrid');
}

function renderDetail(id){
  const h=herbs.find(h=>String(h.id)===String(id));
  if(!h) return;
  Storage.addHistory(id);
  const cat=CAT_REV[CAT_MAP[h.category]]||h.category||'';
  const isFav=Storage.isFavorite(h.id);
  const related=herbs.filter(r=>r.category===h.category && r.id!==h.id).slice(0,6);
  document.getElementById('detailContainer').innerHTML=`
    <div class="detail-hero"><div class="detail-img-placeholder">🌿</div></div>
    <div class="detail-info">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px">
        <div>
          <h1 class="detail-name">${getHerbName(h)}</h1>
          <div class="detail-names">
            ${h.pinyin?`<span class="detail-name-tag"><span class="label">拼音:</span>${h.pinyin}</span>`:''}
            ${h.latin_name?`<span class="detail-name-tag"><span class="label">拉丁:</span>${h.latin_name}</span>`:''}
            ${h.name_en?`<span class="detail-name-tag"><span class="label">EN:</span>${h.name_en}</span>`:''}
            ${h.name_ru?`<span class="detail-name-tag"><span class="label">РУ:</span>${h.name_ru}</span>`:''}
          </div>
        </div>
        <button class="btn-icon" onclick="toggleFav(${h.id},this)" style="font-size:24px;color:${isFav?'#ef4444':'var(--text-tertiary)'}" title="${isFav?'取消收藏':'收藏'}">${isFav?'❤️':'🤍'}</button>
      </div>
      <div class="detail-grid" style="margin-top:20px">
        ${h.category?`<div class="detail-item"><div class="item-label">分类</div><div class="item-value">${cat}</div></div>`:''}
        ${h.property_zh?`<div class="detail-item"><div class="item-label">性味</div><div class="item-value">${h.property_zh}</div></div>`:''}
        ${h.tropism_zh?`<div class="detail-item"><div class="item-label">归经</div><div class="item-value">${h.tropism_zh}</div></div>`:''}
        ${h.toxicity?`<div class="detail-item"><div class="item-label">毒性</div><div class="item-value">${h.toxicity}</div></div>`:''}
        ${h.food_therapy?`<div class="detail-item"><div class="item-label">药食同源</div><div class="item-value">✅ 是</div></div>`:''}
        ${h.origin_zh?`<div class="detail-item"><div class="item-label">产地</div><div class="item-value">${h.origin_zh}</div></div>`:''}
      </div>
      ${h.efficacy_zh?`<div class="detail-section"><h3>功效</h3><p>${h.efficacy_zh}</p></div>`:''}
      ${h.indications_zh?`<div class="detail-section"><h3>主治</h3><p>${h.indications_zh}</p></div>`:''}
      ${h.usage_zh?`<div class="detail-section"><h3>用法用量</h3><p>${h.usage_zh}</p></div>`:''}
      ${h.contraindications_zh?`<div class="detail-section"><h3>使用禁忌</h3><p>${h.contraindications_zh}</p></div>`:''}
      ${h.incompatibility?`<div class="detail-section"><h3>配伍禁忌</h3><p>${h.incompatibility}</p></div>`:''}
      ${h.pharmacology_zh?`<div class="detail-section"><h3>现代药理研究</h3><p>${h.pharmacology_zh}</p></div>`:''}
      ${h.compounds_zh?`<div class="detail-section"><h3>主要成分</h3><p>${h.compounds_zh}</p></div>`:''}
      ${h.notes_zh?`<div class="detail-section"><h3>注意事项</h3><p>${h.notes_zh}</p></div>`:''}
      ${h.clinical_use?`<div class="detail-section"><h3>临床应用</h3><p>${h.clinical_use}</p></div>`:''}
      ${h.harvest_zh?`<div class="detail-item" style="margin-top:16px"><div class="item-label">采收季节</div><div class="item-value">${h.harvest_zh}</div></div>`:''}
      ${h.processing_zh?`<div class="detail-item"><div class="item-label">炮制方法</div><div class="item-value">${h.processing_zh}</div></div>`:''}
      ${h.storage_zh?`<div class="detail-item"><div class="item-label">储存方法</div><div class="item-value">${h.storage_zh}</div></div>`:''}
      ${h.pregnancy?`<div class="detail-item"><div class="item-label">孕妇建议</div><div class="item-value">${h.pregnancy}</div></div>`:''}
      ${h.children?`<div class="detail-item"><div class="item-label">儿童建议</div><div class="item-value">${h.children}</div></div>`:''}
      ${h.medical_insurance!==undefined?`<div class="detail-item"><div class="item-label">医保属性</div><div class="item-value">${h.medical_insurance?'✅ 医保目录':'❌ 非医保'}</div></div>`:''}
      ${h.common_medicines&&h.common_medicines.length?`<div class="detail-section"><h3>常见中成药</h3><div class="detail-tags">${h.common_medicines.map(m=>`<span class="detail-tag">${m}</span>`).join('')}</div></div>`:''}
      ${h.aliases&&h.aliases.length?`<div class="detail-section"><h3>别名</h3><div class="detail-tags">${h.aliases.map(a=>`<span class="detail-tag">${a}</span>`).join('')}</div></div>`:''}
      ${h.keywords&&h.keywords.length?`<div class="detail-section"><h3>关键词</h3><div class="detail-tags">${h.keywords.map(k=>`<span class="detail-tag">${k}</span>`).join('')}</div></div>`:''}
      ${related.length?`<div class="related-herbs"><h3>相关药材</h3><div class="herbs-grid" style="margin-top:12px">${related.map(r=>renderHerbCard(r)).join('')}</div></div>`:''}
    </div>`;
}

function toggleFav(id,btn){
  const isFav=Storage.toggleFavorite(id);
  if(btn) btn.classList.toggle('active',isFav);
  if(Router.getCurrentPage().page==='favorites') renderFavorites();
}

function doSearch(){
  const q=document.getElementById('searchInput')?.value.trim();
  if(!q) return;
  const results=SearchEngine.search(q,herbs,20);
  document.getElementById('searchSuggestions')?.classList.remove('active');
  if(results.length===1){ Router.navigate('detail',{id:results[0].id}); return; }
  if(results.length>0){ Router.navigate('home'); setTimeout(()=>{ const grid=document.getElementById('hotHerbsGrid'); if(grid) renderCards(results,'hotHerbsGrid'); const title=grid?.closest('.section-container')?.querySelector('.section-title'); if(title) title.textContent='搜索: '+q; },100); return; }
  alert('未找到匹配的药材');
}

function handleSuggestions(q){
  const ss=document.getElementById('searchSuggestions');
  if(!ss) return;
  if(!q||q.trim().length<1){ ss.classList.remove('active'); return; }
  const results=SearchEngine.search(q,herbs,6);
  if(!results.length){ ss.classList.remove('active'); return; }
  ss.innerHTML=results.map(h=>`<div class="suggestion-item" onclick="Router.navigate('detail',{id:${h.id}});document.getElementById('searchSuggestions').classList.remove('active')"><div class="sug-img">🌿</div><div class="sug-info"><div class="sug-name">${getHerbName(h)}</div><div class="sug-cat">${CAT_REV[CAT_MAP[h.category]]||h.category||''}</div></div></div>`).join('');
  ss.classList.add('active');
}

function doAiSearch(){
  const symptom=document.getElementById('aiSymptomInput')?.value.trim();
  if(!symptom) return;
  const results=SearchEngine.searchBySymptoms(symptom,herbs,10);
  const container=document.getElementById('aiResults');
  if(!container) return;
  if(!results.length){ container.innerHTML='<div class="ai-placeholder"><p>未找到相关药材，请尝试其他症状关键词</p><p class="ai-disclaimer">⚠️ 本功能仅为知识检索，不提供医疗诊断，请遵医嘱</p></div>'; return; }
  container.innerHTML=results.map(h=>`<div class="ai-result-card" onclick="Router.navigate('detail',{id:${h.id}})"><div class="result-img">🌿</div><div><div class="result-name">${getHerbName(h)}</div><div class="result-match">${h.efficacy_zh||''}</div></div></div>`).join('');
}

// 粒子动画
(function initParticles(){
  const container=document.getElementById('heroParticles');
  if(!container) return;
  for(let i=0;i<20;i++){
    const p=document.createElement('div'); p.className='particle';
    p.style.left=Math.random()*100+'%'; p.style.width=p.style.height=(Math.random()*6+3)+'px';
    p.style.animationDelay=Math.random()*8+'s'; p.style.animationDuration=(Math.random()*6+6)+'s';
    container.appendChild(p);
  }
})();

// 启动
document.addEventListener('DOMContentLoaded',init);