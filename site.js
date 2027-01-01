/* Muntasir Masum — interactive layer for the static site.
   Loaded on every page (after the footer). No dependencies.
   Handles: dark-mode toggle (persisted), search overlay (⌘K or /),
   and research-interest topic pop-ups ([data-mm-topic] elements). */
(function(){

  document.documentElement.classList.add('mm-js');

  /* ---------------- DARK MODE ----------------
     A stored choice wins; with none, follow the system setting (the same rule
     as the inline script in each page's <head>, which runs before first paint). */
  var root = document.documentElement;
  var sysDark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  var ICON_SUN = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><line x1="12" y1="2.5" x2="12" y2="5"></line><line x1="12" y1="19" x2="12" y2="21.5"></line><line x1="4.9" y1="4.9" x2="6.7" y2="6.7"></line><line x1="17.3" y1="17.3" x2="19.1" y2="19.1"></line><line x1="2.5" y1="12" x2="5" y2="12"></line><line x1="19" y1="12" x2="21.5" y2="12"></line><line x1="4.9" y1="19.1" x2="6.7" y2="17.3"></line><line x1="17.3" y1="6.7" x2="19.1" y2="4.9"></line></svg>';
  var ICON_MOON = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.7 6.7 0 0 0 9.8 9.8z"></path></svg>';
  function storedTheme(){ try{ return localStorage.getItem('mm-theme'); }catch(e){ return null; } }
  function syncThemeUI(){
    var dark = root.classList.contains('quarto-dark');
    var m=document.querySelector('meta[name="theme-color"]');
    if(m) m.setAttribute('content', dark ? '#141118' : '#fcfbfd');
    document.querySelectorAll('[data-mm-dark]').forEach(function(btn){
      btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
      var lbl = dark ? 'Switch to light mode' : 'Switch to dark mode';
      btn.setAttribute('aria-label', lbl);
      btn.setAttribute('title', lbl);
      btn.innerHTML = dark ? ICON_SUN : ICON_MOON;
    });
    try{ window.dispatchEvent(new CustomEvent('mm-theme-change', { detail: { dark: dark } })); }catch(e){}
  }
  function applyStored(){
    var t=storedTheme();
    root.classList.toggle('quarto-dark', t==='dark' || (!t && !!sysDark && sysDark.matches));
    syncThemeUI();
  }
  applyStored();
  if(sysDark){
    var onSys=function(){ if(!storedTheme()) applyStored(); };
    if(sysDark.addEventListener) sysDark.addEventListener('change',onSys); else sysDark.addListener(onSys);
  }
  function toggleDark(){
    var dark = root.classList.toggle('quarto-dark');
    try{ localStorage.setItem('mm-theme', dark ? 'dark' : 'light'); }catch(e){}
    syncThemeUI();
  }

  /* ---------------- SEARCH / TOPIC INDEX ---------------- */
  var IDX=[
    {t:'Alcohol & binge drinking frequency and hypertension',s:'Publication',u:'publications.html#peer-reviewed',b:'American Journal of Preventive Medicine, 2024. Frequent and binge drinking tracked with higher hypertension prevalence nationwide.',k:['alcohol','chronic']},
    {t:'Does staying put protect? Neighborhood cohesion & drinking',s:'Publication',u:'publications.html#peer-reviewed',b:'Alcohol and Alcoholism, 2026. Cohesion protects more against risky drinking the longer adults stay put.',k:['alcohol','sdoh']},
    {t:'Life-course characteristics, cognitive tests, and early-midlife memory',s:'Publication',u:'publications.html#under-review',b:'Advances in Life Course Research, under review. Predicting early-midlife memory in Add Health.',k:['ml','chronic']},
    {t:'COVerAGE-DB: a global COVID-19 database',s:'Publication',u:'publications.html#peer-reviewed',b:'International Journal of Epidemiology, 2021. An open resource harmonizing COVID-19 cases and deaths.',k:['reproducible']},
    {t:'Labor force status buffers alcohol mortality risk',s:'Publication',u:'publications.html#peer-reviewed',b:'Preventive Medicine, 2022. Employment buffered drinking-related mortality among U.S. women.',k:['alcohol','longitudinal','chronic']},
    {t:'Combined alcohol use & weight status effects on mortality',s:'Publication',u:'publications.html#peer-reviewed',b:'Drug & Alcohol Dependence, 2022. NHIS linked mortality files, 2001-2015.',k:['alcohol','longitudinal','chronic']},
    {t:'US state drinking-age histories and midlife drinking and health',s:'Publication',u:'publications.html#under-review',b:'The Milbank Quarterly, under review. State minimum drinking ages and later drinking and health.',k:['alcohol','longitudinal']},
    {t:'Historical redlining and binge drinking in early midlife',s:'Publication',u:'publications.html#under-review',b:'Journal of Urban Health, revise and resubmit. Historical redlining, the present-day alcohol environment, and binge drinking.',k:['alcohol','sdoh']},
    {t:'Premature heart-disease mortality across the non-drinker spectrum',s:'Publication',u:'publications.html#under-review',b:'In progress. A cohort of US adults followed from early midlife.',k:['alcohol','longitudinal','chronic']},
    {t:'Physical functional limitation among Baby Boomers and Generation X',s:'Publication',u:'publications.html#under-review',b:'Demographic Research, under review. US cohorts compared at the same ages, 1997 to 2018.',k:['longitudinal','chronic']},
    {t:'Racial and ethnic differences in binge drinking and frequent mental distress',s:'Publication',u:'publications.html#under-review',b:'Journal of Racial and Ethnic Health Disparities, under review. US adults, 2013 to 2023.',k:['alcohol','chronic']},
    {t:'Family income in adolescence, stressful events, and distress in young adulthood',s:'Publication',u:'publications.html#under-review',b:'Society and Mental Health, under review. Seven stressors by adolescent family income in the National Longitudinal Survey of Youth 1997.',k:['sdoh','longitudinal']},
    {t:'The Weight of Place: neighborhood disadvantage & obesity trajectories',s:'Publication',u:'publications.html#peer-reviewed',b:'Annals of Epidemiology, 2026. Adolescent neighborhood disadvantage and obesity trajectories into early midlife.',k:['sdoh','longitudinal','chronic']},
    {t:'Stability of the immigrant mortality advantage across US birth cohorts',s:'Publication',u:'publications.html#under-review',b:'Population Research and Policy Review, revised and resubmitted.',k:['longitudinal','sdoh']},
    {t:'Hidden divergence: alcohol surveillance and rising cohort disparities',s:'Publication',u:'publications.html#under-review',b:'Journal of Studies on Alcohol and Drugs, revised and resubmitted. Aggregate surveillance masks rising disparities across US birth cohorts after the 1984 drinking-age act.',k:['alcohol','longitudinal']},
    {t:'Life’s Essential 8 cardiovascular health in US stroke survivors',s:'Publication',u:'publications.html#under-review',b:'Topics in Stroke Rehabilitation, submitted. A latent profile analysis of NHANES 2011-2020.',k:['chronic']},
    {t:'Diminished returns of neighborhood cohesion for self-rated health',s:'Publication',u:'publications.html#peer-reviewed',b:'Journal of Racial and Ethnic Health Disparities, 2026. Cohesion returns for self-rated health differ across racial and ethnic groups.',k:['sdoh']},
    {t:'Binge drinking and self-rated health: who is in the comparison group?',s:'Publication',u:'publications.html#under-review',b:'In progress. How the choice of comparison group matters among US adults.',k:['alcohol','chronic']},
    {t:'Diet, physical activity, sleep, and mortality at similar PREVENT risk',s:'Publication',u:'publications.html#under-review',b:'In progress. US adults with similar PREVENT-predicted cardiovascular risk.',k:['chronic','longitudinal']},
    {t:'Alcohol epidemiology across the life course',s:'Research',u:'research.html#themes',b:'Drinking trajectories from adolescence into midlife and links to hypertension, CVD, and mortality.',k:['alcohol','longitudinal','chronic']},
    {t:'Social determinants & place',s:'Research',u:'research.html#themes',b:'How cohesion, length of residence, and redlining pattern health by race, ethnicity, and sex.',k:['sdoh']},
    {t:'Machine learning for population health',s:'Research',u:'research.html#themes',b:'Predictive models for cognition and CVD risk, and reproducible pipelines for survey harmonization.',k:['ml','reproducible']},
    {t:'Minerva Center Innovation Funding for Undergraduate Research',s:'Funding',u:'research.html#funding',b:'PI, $4,800, Spring 2027. Two undergraduate research assistants working with four decades of open CDC health survey data.',k:['reproducible']},
    {t:'AI & Society Research Center Workshop Grant',s:'Funding',u:'research.html#funding',b:'PI, $10,000, 2026-27. Expert workshop on when AI must defer to a person in harmonizing U.S. health survey data.',k:['ml','reproducible']},
    {t:'AI Plus Institute Agentic AI Seed Grant',s:'Funding',u:'research.html#funding',b:'PI, 2026. Agentic AI for harmonizing BRFSS data.',k:['ml','reproducible']},
    {t:'SUNY AI Platform Award',s:'Funding',u:'research.html#funding',b:'PI, $100,000, 2025-26. ML prediction of cardiovascular risk in early midlife.',k:['ml','chronic']},
    {t:'AI & Society Research Fellowship',s:'Funding',u:'research.html#funding',b:'Fellow, 2026-27. AI & Society Research Center, co-funded by the Institute for Social and Health Equity.',k:['ml','sdoh']},
    {t:'Faculty Innovation Fellowship',s:'Funding',u:'research.html#funding',b:'Fellow, 2026-27. AI & Society College, University at Albany.',k:['ml','reproducible']},
    /* SUMMARIES:START (generated by scripts/add_summary.py) */
    {t:'Plain-language summary: Who benefits from a close-knit block?',s:'Summary',u:'publications.html#summaries',b:'One-page summary of the Journal of Racial and Ethnic Health Disparities paper on neighborhood cohesion, race and ethnicity, and self-rated health.',k:['sdoh']},
    {t:'Plain-language summary: Does staying put protect?',s:'Summary',u:'publications.html#summaries',b:'One-page summary of the Alcohol and Alcoholism paper on neighborhood cohesion, length of residence, and drinking.',k:['alcohol','sdoh']},
    {t:'Plain-language summary: The weight of place',s:'Summary',u:'publications.html#summaries',b:'One-page summary of the Annals of Epidemiology paper on neighborhood disadvantage and obesity trajectories.',k:['sdoh','chronic']},
    /* SUMMARIES:END */
    {t:'2026 in one picture',s:'Visualization',u:'year-2026.html',b:'My year as an epidemiologist, drawn as an interactive ring from January to December: papers, courses, grants, software, essays, talks, and days of coding.',k:['reproducible']},
    {t:'BMI trajectories & neighborhood disadvantage',s:'Visualization',u:'studio.html#visualizations',b:'Three BMI trajectories from age 16 to 38, and how neighborhood concentrated disadvantage shifts the odds of the steepest one. Annals of Epidemiology, 2026.',k:['sdoh','longitudinal','chronic']},
    {t:'Alcohol & hypertension',s:'Visualization',u:'studio.html#visualizations',b:'A four-panel figure of hypertension prevalence by drinking pattern (measured, diagnosed, undiagnosed, composite). Am. J. Prev. Med., 2024.',k:['alcohol','chronic']},
    {t:'Cohesion × length of residence',s:'Visualization',u:'studio.html#visualizations',b:'Predicted probability of heavy and binge drinking by neighborhood cohesion, across length of residence and sex. Alcohol & Alcoholism, 2026.',k:['alcohol','sdoh']},
    {t:'Cohesion × race & ethnicity',s:'Visualization',u:'studio.html#visualizations',b:'Predicted probability of poor self-rated health across the cohesion scale, by race and ethnicity, plus the matching forest plot. J. Racial & Ethnic Health Disparities, 2026.',k:['sdoh']},
    {t:'Alcohol data resources',s:'Tool',u:'alcohol-data.html',b:'A checked list of 80 datasets for alcohol research, with a map of 190 countries, the ages each study covers, and how to get the data.',k:['alcohol']},
    {t:'brfssdata (R package)',s:'Tool',u:'studio.html#tools',b:'Programmatic access to CDC BRFSS microdata, 1985-2025. Parquet-backed storage, DuckDB queries, and ready-made srvyr survey designs. Version 0.2.0 on CRAN.',k:['reproducible']},
    {t:'Grant Radar',s:'Tool',u:'studio.html#tools',b:'A weekly dashboard turning NIH funding notices into structured, searchable cards. R + Quarto.',k:['reproducible']},
    {t:'Quarto + Typst CV template',s:'Tool',u:'studio.html#tools',b:'A reproducible, data-driven academic CV. One render produces the PDF.',k:['reproducible']},
    {t:'Course Waiver Evaluator',s:'Tool',u:'studio.html#tools',b:'A local-first macOS, Windows, and web app that compares course syllabi for waiver and transfer-credit requests. Student files never leave the device.',k:['ml','reproducible']},
    {t:'csv2brightspace',s:'Tool',u:'studio.html#tools',b:'A browser tool converting a spreadsheet of quiz questions into a Brightspace (D2L) Question Library CSV, and repairing broken imports.',k:['reproducible']},
    {t:'EduWork DataBridge',s:'Tool',u:'studio.html#tools',b:'Contributor. Open-source reference for governed education and workforce data interoperability: validation, identity matching, lineage, and exports. FastAPI + React.',k:['reproducible']},
    {t:'AI in Epidemiology (workshop)',s:'Talk',u:'dispatches.html#talks',b:'A hands-on reveal.js workshop on AI tools in epidemiologic research and teaching.',k:['ml','reproducible']},
    {t:'No Protective Effect of Moderate Drinking',s:'Talk',u:'dispatches.html#talks',b:'Invited talk, 2025. Beyond Addiction Symposium, University at Albany.',k:['alcohol']},
    {t:'EPI 553: Principles of Statistical Inference II',s:'Course',u:'teaching.html#courses',b:'Graduate biostatistics: regression, ANOVA, logistic, Poisson, and survival models.',k:['longitudinal','reproducible']},
    {t:'HSPH 459: Alcohol, Society & Health',s:'Course',u:'teaching.html#courses',b:'An undergraduate course on alcohol, society, and health.',k:['alcohol']},
    {t:'EPI 517: Alcohol Epidemiology',s:'Course',u:'teaching.html#courses',b:'New in Spring 2027. Graduate alcohol epidemiology, taught as a shared-resource course with the undergraduate SPH 417: Alcohol, Society, and Health.',k:['alcohol']},
    {t:'Publication-Ready Tables in R',s:'Tutorial',u:'teaching.html#materials',b:'A practical guide to Table 1 and regression tables with gtsummary and flextable.',k:['reproducible']},
    {t:'E3 Practices: Teaching Enhancement',s:'Manual',u:'teaching.html#practice',b:'Eleven evidence-based teaching practices from the E3 fellowship, plus course design, with implementation notes for EPI 601.',k:[]},
    {t:'Who Drinks America’s Alcohol?',s:'Writing',u:'dispatches.html#writing',b:'October 2026, Alcohol Intelligence (Substack). Nearly half of US adults reported no past-month drinking in the 2024 NSDUH, and the heaviest tenth reported 71 percent of all drinks.',k:['alcohol']},
    {t:'How do neighborhoods impact our health?',s:'Media',u:'dispatches.html#media',b:'CIHS News, University at Albany, November 2026. A feature on three 2026 neighborhood studies: cohesion and drinking, disadvantage and obesity, and cohesion and self-rated health across racial and ethnic groups.',k:['sdoh','alcohol']}
  ];
  var TL={alcohol:'Alcohol epidemiology',sdoh:'Social determinants of health',ml:'Machine learning',longitudinal:'Survival & longitudinal data',chronic:'Chronic health outcomes',reproducible:'Reproducible research'};
  var ORD={Publication:1,Summary:2,Research:3,Funding:4,Talk:5,Course:6,Tutorial:7,Manual:8,Visualization:9,Tool:10,Writing:11,Media:12};
  var ov,headEl,listEl,inputEl,rows=[],sel=-1;
  var NAV=[
    {s:'Page',t:'Home',u:'index.html',b:'Overview, selected work, and recent news.'},
    {s:'Page',t:'About',u:'about.html',b:'Bio, appointments, education, honors, and service.'},
    {s:'Page',t:'Research',u:'research.html',b:'Themes, the interactive body map, and current funding.'},
    {s:'Page',t:'Publications',u:'publications.html',b:'Peer-reviewed work by year, plus papers under review.'},
    {s:'Page',t:'Dispatches',u:'dispatches.html',b:'Talks, workshops, and writing.'},
    {s:'Page',t:'Teaching',u:'teaching.html',b:'Courses, materials, R labs, and mentoring.'},
    {s:'Page',t:'Studio',u:'studio.html',b:'Visualizations, tools, and experiments.'}
  ];
  function esc(s){var d=document.createElement('div');d.textContent=s;return d.innerHTML;}
  function ovTrap(e){
    var f=Array.prototype.filter.call(ov.querySelectorAll('input, button, a[href]'),function(el){return !el.disabled&&el.offsetParent!==null;});
    if(!f.length)return;
    var first=f[0],last=f[f.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  }
  function build(){
    ov=document.createElement('div');ov.className='mm-ov';ov.style.display='none';
    ov.innerHTML='<div class="mm-ov-panel" role="dialog" aria-modal="true" aria-label="Site search"><div class="mm-ov-head"></div><div class="mm-ov-list"></div><div class="mm-ov-foot"><span class="mm-kbd">&#8593;</span><span class="mm-kbd">&#8595;</span> navigate &nbsp; <span class="mm-kbd">&#8629;</span> open &nbsp; <span class="mm-kbd">esc</span> close</div></div>';
    document.body.appendChild(ov);
    headEl=ov.querySelector('.mm-ov-head');listEl=ov.querySelector('.mm-ov-list');
    ov.addEventListener('click',function(e){if(e.target===ov)close();});
    listEl.addEventListener('click',function(e){ if(e.target.closest('a.mm-ov-row')) close(); });
    document.addEventListener('keydown',function(e){
      var open=ov.style.display!=='none';
      if(e.key==='Escape'&&open){close();return;}
      if(open&&e.key==='Tab'){ovTrap(e);return;}
      if((e.key==='k'||e.key==='K')&&(e.metaKey||e.ctrlKey)){e.preventDefault();openSearch();return;}
      if(e.key==='/'&&!open&&!/INPUT|TEXTAREA/.test((e.target&&e.target.tagName)||'')){e.preventDefault();openSearch();return;}
      if(open&&(e.key==='ArrowDown'||e.key==='ArrowUp')){e.preventDefault();move(e.key==='ArrowDown'?1:-1);}
      else if(open&&e.key==='Enter'){var r=rows[sel];if(r){e.preventDefault();close();window.location.href=r.u;}}
    });
  }
  var lastFocus=null;
  function show(){lastFocus=document.activeElement;ov.style.display='flex';document.body.style.overflow='hidden';}
  function close(){ov.style.display='none';document.body.style.overflow='';if(lastFocus&&lastFocus.focus){lastFocus.focus();lastFocus=null;}}
  function rowHtml(e,i){return '<a class="mm-ov-row'+(i===sel?' is-active':'')+'" href="'+e.u+'" data-i="'+i+'"><span class="mm-ov-label">'+esc(e.s)+'</span><span class="mm-ov-title">'+esc(e.t)+'</span><span class="mm-ov-desc">'+esc(e.b)+'</span></a>';}
  function highlight(scroll){
    var active=null;
    listEl.querySelectorAll('.mm-ov-row').forEach(function(el){
      var on=(+el.getAttribute('data-i'))===sel;
      el.classList.toggle('is-active',on);
      if(on) active=el;
    });
    if(scroll&&active&&active.scrollIntoView) active.scrollIntoView({block:'nearest'});
  }
  function move(d){if(!rows.length)return;sel=(sel+d+rows.length)%rows.length;highlight(true);}
  function paint(items,heading){rows=items.slice();sel=items.length?0:-1;var html=heading?'<div class="mm-ov-sec">'+heading+'</div>':'';html+=items.length?items.map(rowHtml).join(''):'<div class="mm-ov-empty">No matching items.</div>';listEl.innerHTML=html;listEl.querySelectorAll('.mm-ov-row').forEach(function(el){el.addEventListener('mousemove',function(){var i=+el.getAttribute('data-i');if(i!==sel){sel=i;highlight(false);}});});}
  function renderList(items,heading){items=items.slice().sort(function(a,b){return (ORD[a.s]||50)-(ORD[b.s]||50);});paint(items,heading);}
  function openTopic(key){
    if(!ov)build();
    headEl.innerHTML='<span class="mm-ov-pill">'+esc(TL[key]||key)+'</span><span class="mm-ov-count">'+IDX.filter(function(e){return e.k.indexOf(key)!==-1;}).length+' related items across the site</span>';
    renderList(IDX.filter(function(e){return e.k.indexOf(key)!==-1;}),null);show();
    var first=listEl.querySelector('a.mm-ov-row'); if(first) first.focus();
  }
  function openSearch(){
    if(!ov)build();
    headEl.innerHTML='<span style="display:inline-flex;flex:none;color:var(--muted2)"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><line x1="20.5" y1="20.5" x2="16.5" y2="16.5"></line></svg></span><input class="mm-ov-input" type="text" placeholder="Search publications, talks, teaching, software…" autocomplete="off" spellcheck="false">';
    inputEl=headEl.querySelector('.mm-ov-input');
    inputEl.addEventListener('input',function(){doSearch(inputEl.value);});
    paint(NAV,'Jump to');show();setTimeout(function(){inputEl.focus();},30);
  }
  function doSearch(q){q=(q||'').trim().toLowerCase();if(!q){paint(NAV,'Jump to');return;}var toks=q.split(/\s+/);renderList(IDX.filter(function(e){var h=(e.t+' '+e.b+' '+e.s).toLowerCase();return toks.every(function(t){return h.indexOf(t)!==-1;});}),'Results');}

  function wire(){
    document.querySelectorAll('[data-mm-topic]').forEach(function(el){
      var key=el.getAttribute('data-mm-topic');
      var n=IDX.filter(function(e){return e.k.indexOf(key)!==-1;}).length;
      if(n&&!el.querySelector('.mm-tag-count')){
        var c=document.createElement('span');
        c.className='mm-tag-count'; c.textContent=String(n);
        el.appendChild(c);
      }
      if(el.tagName!=='BUTTON'){
        el.style.cursor='pointer';
        el.setAttribute('role','button');
        el.setAttribute('tabindex','0');
        el.addEventListener('keydown',function(ev){ if(ev.key==='Enter'||ev.key===' '){ ev.preventDefault(); openTopic(key); } });
      }
      el.addEventListener('click',function(ev){ev.preventDefault();openTopic(key);});
    });
    document.querySelectorAll('[data-mm-search]').forEach(function(el){
      el.addEventListener('click',function(ev){ev.preventDefault();openSearch();});
    });
    document.querySelectorAll('[data-mm-dark]').forEach(function(el){
      el.addEventListener('click',function(ev){ev.preventDefault();toggleDark();});
    });
    syncThemeUI();
    window.mmOpenSearch=openSearch;
  }
  function setupNav(){
    var nav=document.querySelector('.mm-nav'); if(!nav) return;
    var inner=nav.querySelector('.mm-nav-inner'); var brand=inner&&inner.querySelector('.mm-brand');
    if(!inner||!brand||inner.querySelector('.mm-hamburger')) return;
    var btn=document.createElement('button');
    btn.className='mm-hamburger'; btn.type='button';
    btn.setAttribute('aria-label','Menu'); btn.setAttribute('aria-expanded','false');
    btn.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
    inner.appendChild(btn);
    btn.addEventListener('click',function(){ var open=nav.classList.toggle('open'); btn.setAttribute('aria-expanded', open?'true':'false'); });
    inner.querySelectorAll('.mm-links a').forEach(function(a){ a.addEventListener('click',function(){ nav.classList.remove('open'); btn.setAttribute('aria-expanded','false'); }); });
  }
  /* ---------- NEWS CAP (home) ----------
     Shows only as many news items as fit beside the publications column
     (the newest four once the columns stack, including on phones), with a
     button that reveals the rest in place. Without JS every item shows.
     New items go at the top of the list in index.html; nothing needs pruning. */
  function setupNews(){
    var list=document.querySelector('[data-mm-news]'); if(!list) return;
    var items=[].slice.call(list.querySelectorAll('.mm-news-item'));
    var col=list.parentElement, two=col&&col.parentElement, pubs=two&&two.firstElementChild;
    if(!items.length||!pubs||pubs===col) return;
    var MIN=3, STACKED=4, open=false, timer=0, lastW=window.innerWidth;
    var mq=window.matchMedia('(max-width:820px)');
    var btn=document.createElement('button');
    btn.type='button'; btn.className='mm-card-link mm-news-more';
    if(!list.id) list.id='mm-news-list';
    btn.setAttribute('aria-controls',list.id);
    list.insertAdjacentElement('afterend',btn);
    function bottom(el){   /* lowest edge among the column's rendered children (a display:none child reports 0) */
      var kids=el.children, b=-Infinity, i, r;
      for(i=0;i<kids.length;i++){ if(!kids[i].getClientRects().length) continue; r=kids[i].getBoundingClientRect(); if(r.bottom>b) b=r.bottom; }
      return b;
    }
    function fit(){
      var total=items.length, n=total, i;
      for(i=0;i<total;i++) items[i].hidden=false;
      btn.hidden=false; btn.textContent='Earlier news';   /* in flow while measuring */
      if(!open){
        if(mq.matches) n=Math.min(total,STACKED);
        else while(n>MIN && bottom(col)>bottom(pubs)+1){ n--; items[n].hidden=true; }
        for(i=n;i<total;i++) items[i].hidden=true;
      }
      btn.hidden=!open&&n===total;
      btn.setAttribute('aria-expanded',open?'true':'false');
      btn.textContent=open?'Show fewer ↑':'Earlier news ('+(total-n)+') ↓';
      return n;
    }
    btn.addEventListener('click',function(){
      var shown=items.filter(function(el){return !el.hidden;}).length;
      open=!open; fit();
      if(open){ var first=items[shown]; if(first){ first.setAttribute('tabindex','-1'); first.focus({preventScroll:true}); } }
      else col.firstElementChild.scrollIntoView({block:'nearest'});   /* back to the News heading, clear of the sticky nav */
    });
    window.addEventListener('resize',function(){
      if(window.innerWidth===lastW) return;   /* height-only changes (mobile URL bar) alter nothing */
      lastW=window.innerWidth; clearTimeout(timer); timer=setTimeout(fit,80);
    });
    if(document.fonts&&document.fonts.ready) document.fonts.ready.then(fit);   /* web fonts change line heights */
    window.addEventListener('load',fit);
    fit();
  }
  /* ---------- SWIPE ROWS (home, phones) ----------
     At 640px and below, [data-mm-carousel] rows scroll sideways with CSS
     scroll-snap and work without this script. This adds the "2 / 15" readout
     and makes a row keyboard-scrollable only while it actually scrolls. */
  function setupCarousels(){
    var tracks=[].slice.call(document.querySelectorAll('[data-mm-carousel]')); if(!tracks.length) return;
    var phone=window.matchMedia('(max-width:640px)');
    tracks.forEach(function(track){
      var timer=0, count=document.createElement('div');
      count.className='mm-car-count'; count.setAttribute('aria-hidden','true');
      track.insertAdjacentElement('afterend',count);
      function update(){
        var s=[].slice.call(track.children).filter(function(el){return !el.hidden;}), n=s.length, cur=0, best=Infinity, i, d;
        var edge=track.getBoundingClientRect().left+(parseFloat(getComputedStyle(track).paddingLeft)||0);
        if(track.scrollLeft>0 && track.scrollLeft+track.clientWidth>=track.scrollWidth-2) cur=n-1;   /* last slide cannot reach the left edge */
        else for(i=0;i<n;i++){ d=Math.abs(s[i].getBoundingClientRect().left-edge); if(d<best){ best=d; cur=i; } }
        count.textContent=n?(cur+1)+' / '+n:'';
      }
      function later(ms){ clearTimeout(timer); timer=setTimeout(update,ms); }
      function mode(){
        if(phone.matches){
          track.setAttribute('role','region'); track.setAttribute('aria-label',track.getAttribute('data-mm-carousel')); track.setAttribute('tabindex','0');
        }else{
          track.removeAttribute('role'); track.removeAttribute('aria-label'); track.removeAttribute('tabindex'); track.scrollLeft=0;
        }
        update();
      }
      track.addEventListener('scroll',function(){ later(60); },{passive:true});
      window.addEventListener('resize',function(){ later(160); });   /* after the news refit has run */
      if(phone.addEventListener) phone.addEventListener('change',mode); else phone.addListener(mode);
      mode();
    });
  }
  /* ---------- FIGURE LIGHTBOX (studio) ---------- */
  var lbOv=null,lbLast=null;
  var lbState={figs:[],alts:[],caps:[],i:0,n:0,tx0:null};
  function lbBuild(){
    lbOv=document.createElement('div');
    lbOv.className='mm-ov mm-lb';
    lbOv.style.display='none';
    lbOv.innerHTML='<div class="mm-lb-panel" role="dialog" aria-modal="true" aria-label="Figure viewer"><div class="mm-lb-head"><span class="mm-lb-count" aria-hidden="true"></span><button class="mm-lb-close" type="button" aria-label="Close figure viewer">&#215;</button></div><div class="mm-lb-scroll"></div><figcaption class="mm-lb-cap"></figcaption><div class="mm-lb-foot"></div><div class="mm-lb-live mm-sr-only" aria-live="polite"></div></div>';
    document.body.appendChild(lbOv);
    lbOv.querySelector('.mm-lb-close').addEventListener('click',lbClose);
    lbOv.addEventListener('click',function(e){if(e.target===lbOv)lbClose();});
    document.addEventListener('keydown',function(e){
      if(!lbOv||lbOv.style.display==='none')return;
      if(e.key==='Escape'){e.preventDefault();lbClose();return;}
      if(e.key==='Tab'){lbTrap(e);return;}
      if(lbState.n>1){
        if(e.key==='ArrowLeft'){e.preventDefault();lbGo(lbState.i-1);}
        else if(e.key==='ArrowRight'){e.preventDefault();lbGo(lbState.i+1);}
      }
    });
  }
  function lbTrap(e){
    var f=Array.prototype.filter.call(lbOv.querySelectorAll('button, a[href]'),function(el){return !el.disabled&&el.offsetParent!==null;});
    if(!f.length)return;
    var first=f[0],last=f[f.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  }
  function lbOpen(card){
    if(!lbOv)lbBuild();
    var figs=(card.getAttribute('data-mm-figs')||'').split(',').map(function(s){return s.trim();}).filter(Boolean);
    var alts=(card.getAttribute('data-mm-alt')||'').split('|');
    var caps=(card.getAttribute('data-mm-cap')||'').split('|');
    var paper=card.getAttribute('data-mm-paper')||'';
    var plabel=card.getAttribute('data-mm-paper-label')||'View the paper';
    lbState.figs=figs;lbState.alts=alts;lbState.caps=caps;lbState.i=0;lbState.n=figs.length;lbState.tx0=null;
    var scroll=lbOv.querySelector('.mm-lb-scroll');
    if(figs.length<=1){
      scroll.className='mm-lb-scroll';
      var a0=esc(alts[0]||'Research figure');
      scroll.innerHTML='<div class="mm-lb-mat is-wide"><img src="'+esc(figs[0]||'')+'" alt="'+a0+'"></div>';
      lbOv.querySelector('.mm-lb-count').textContent='';
      lbOv.querySelector('.mm-lb-cap').innerHTML=esc(caps[0]||'');
    }else{
      scroll.className='mm-lb-scroll is-carousel';
      var slides=figs.map(function(src,k){
        var a=esc(alts[k]||alts[0]||'Research figure');
        return '<div class="mm-lb-slide" role="group" aria-roledescription="slide" aria-label="Figure '+(k+1)+' of '+figs.length+'"'+(k===0?'':' aria-hidden="true"')+'><div class="mm-lb-mat"><img src="'+esc(src)+'" alt="'+a+'"></div></div>';
      }).join('');
      var dots=figs.map(function(_x,k){
        return '<button class="mm-lb-dot'+(k===0?' is-current':'')+'" type="button" role="tab" aria-label="Go to figure '+(k+1)+'"'+(k===0?' aria-current="true"':'')+' data-k="'+k+'"></button>';
      }).join('');
      scroll.innerHTML='<div class="mm-lb-carousel" role="group" aria-roledescription="carousel" aria-label="Figure carousel"><button class="mm-lb-arrow mm-lb-prev" type="button" aria-label="Previous figure"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 5 8 12 15 19"></polyline></svg></button><div class="mm-lb-viewport"><div class="mm-lb-track">'+slides+'</div></div><button class="mm-lb-arrow mm-lb-next" type="button" aria-label="Next figure"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 5 16 12 9 19"></polyline></svg></button></div><div class="mm-lb-dots" role="tablist" aria-label="Choose figure">'+dots+'</div>';
      scroll.querySelector('.mm-lb-prev').addEventListener('click',function(){lbGo(lbState.i-1);});
      scroll.querySelector('.mm-lb-next').addEventListener('click',function(){lbGo(lbState.i+1);});
      scroll.querySelectorAll('.mm-lb-dot').forEach(function(d){d.addEventListener('click',function(){lbGo(+d.getAttribute('data-k'));});});
      var vp=scroll.querySelector('.mm-lb-viewport');
      vp.addEventListener('touchstart',function(e){lbState.tx0=e.changedTouches[0].clientX;},{passive:true});
      vp.addEventListener('touchend',function(e){
        if(lbState.tx0==null)return;
        var dx=e.changedTouches[0].clientX-lbState.tx0;
        if(Math.abs(dx)>40){lbGo(lbState.i+(dx<0?1:-1));}
        lbState.tx0=null;
      },{passive:true});
      lbRender();
    }
    lbOv.querySelector('.mm-lb-foot').innerHTML=paper?'<a class="mm-lb-paper" href="'+esc(paper)+'" target="_blank" rel="noopener">'+esc(plabel)+' &#8599;</a>':'';
    lbLast=document.activeElement;
    lbOv.style.display='flex';
    document.body.style.overflow='hidden';
    lbOv.querySelector('.mm-lb-close').focus();
  }
  function lbClamp(i){return Math.max(0,Math.min(lbState.n-1,i));}
  function lbGo(i){i=lbClamp(i);if(i===lbState.i)return;lbState.i=i;lbRender();}
  function lbRender(){
    var s=lbOv.querySelector('.mm-lb-scroll');
    var track=s.querySelector('.mm-lb-track');
    if(track)track.style.transform='translateX('+(-lbState.i*100)+'%)';
    lbOv.querySelector('.mm-lb-cap').innerHTML=esc(lbState.caps[lbState.i]||lbState.caps[0]||'');
    lbOv.querySelector('.mm-lb-count').textContent=(lbState.i+1)+' / '+lbState.n;
    s.querySelectorAll('.mm-lb-slide').forEach(function(sl,k){if(k===lbState.i)sl.removeAttribute('aria-hidden');else sl.setAttribute('aria-hidden','true');});
    s.querySelectorAll('.mm-lb-dot').forEach(function(d,k){var on=k===lbState.i;d.classList.toggle('is-current',on);if(on)d.setAttribute('aria-current','true');else d.removeAttribute('aria-current');});
    var prev=s.querySelector('.mm-lb-prev'),next=s.querySelector('.mm-lb-next');
    if(prev)prev.disabled=lbState.i===0;
    if(next)next.disabled=lbState.i===lbState.n-1;
    var live=lbOv.querySelector('.mm-lb-live');
    if(live)live.textContent='Figure '+(lbState.i+1)+' of '+lbState.n+'. '+(lbState.caps[lbState.i]||'');
  }
  function lbClose(){
    if(!lbOv)return;
    lbOv.style.display='none';
    document.body.style.overflow='';
    if(lbLast&&lbLast.focus){lbLast.focus();lbLast=null;}
  }
  function lbWire(){
    document.querySelectorAll('.mm-figcard').forEach(function(card){
      card.addEventListener('click',function(e){ if(e.target.closest('a'))return; lbOpen(card); });
      card.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); lbOpen(card); } });
    });
  }
  function init(){build();wire();setupNav();setupNews();setupCarousels();lbWire();}
  if(document.readyState!=='loading')init();else document.addEventListener('DOMContentLoaded',init);
})();
