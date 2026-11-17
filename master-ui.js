(function(){'use strict';
const analyticsHost=location.hostname.toLowerCase();
const isProductionHost=analyticsHost==='zemtools.com'||analyticsHost==='www.zemtools.com';
if(isProductionHost&&!window.__zemtoolsGa4Loaded){
 window.__zemtoolsGa4Loaded=true;
 window.dataLayer=window.dataLayer||[];
 window.gtag=function(){window.dataLayer.push(arguments);};
 window.gtag('js',new Date());
 window.gtag('config','G-LX61P24FYK');
 // Queue analytics immediately, but fetch the third-party library after the browser has idle time.
 var loadGaScript=function(){
  var gaScript=document.createElement('script');
  gaScript.async=true;
  gaScript.src='https://www.googletagmanager.com/gtag/js?id=G-LX61P24FYK';
  document.head.appendChild(gaScript);
 };
 if(typeof window.requestIdleCallback==='function'){
  window.requestIdleCallback(loadGaScript,{timeout:2000});
 }else if(document.readyState==='complete'){
  window.setTimeout(loadGaScript,500);
 }else{
  window.addEventListener('load',function(){window.setTimeout(loadGaScript,500);},{once:true});
 }
}
function initPreviewNavigation(){
 const host=location.hostname.toLowerCase();
 if(!host.endsWith('.pages.dev')&&host!=='preview.zemtools.com')return;
 function keepLinksOnPreview(root){
  const links=[];
  if(root&&root.matches&&root.matches('a[href]'))links.push(root);
  if(root&&root.querySelectorAll)links.push(...root.querySelectorAll('a[href]'));
  links.forEach(link=>{
   try{
    const url=new URL(link.href,location.href);
    if(url.hostname==='zemtools.com'||url.hostname==='www.zemtools.com'){
     link.href=location.origin+url.pathname+url.search+url.hash;
    }
   }catch(_){}
  });
 }
 keepLinksOnPreview(document);
 document.addEventListener('click',function(e){
  const link=e.target.closest&&e.target.closest('a[href]');
  if(link)keepLinksOnPreview(link);
 },true);
}
function initToolCalculateTracking(){
 if(!document.body.classList.contains('tool-page'))return;
 const calculateIds=/^(calculate|calculatebtn|calculatebetween|calculatedeadline|calcduration|calcadd|findratio|solvesize|resize|measure)$/i;
 document.addEventListener('click',function(e){
  const button=e.target.closest('button, input[type="button"], input[type="submit"]');
  if(!button||button.disabled||button.closest('.faq, .faq-card, [data-analytics-ignore]'))return;
  const label=String(button.textContent||button.value||'').replace(/\s+/g,' ').trim();
  const id=String(button.id||'').trim();
  const isGenerate=/^generate(?:\s|$)/i.test(label)||/^generate$/i.test(id);
  const isCalculate=/^calculate(?:\s|$)/i.test(label)||/^find business-time result$/i.test(label)||calculateIds.test(id);
  if(!isGenerate&&!isCalculate)return;
  if(typeof window.gtag!=='function')return;
  const heading=(document.querySelector('main h1, h1')?.textContent||document.title||'Unknown tool').trim();
  const actionType=isGenerate?'generate':'calculate';
  window.gtag('event',isGenerate?'tool_generate':'tool_calculate',{
   action_type:actionType,
   tool_name:heading,
   tool_path:location.pathname,
   button_id:id||'(none)',
   button_label:label.slice(0,100)
  });
 },true);
}
function initToolActionSuccessTracking(){
 if(!document.body.classList.contains('tool-page'))return;
 const outputSelector='[aria-live="polite"],[role="status"],.result-card,.results,.result,.status,.output,.coverage-result,[id*="result" i],[id*="output" i]';
 const actionPattern=/(calculate|calc(?:ulate)?|generate|convert|process|run|clean|replace|dedupe|duplicate|measure|inspect|validate|resize|solve|count|remove|strip|find ratio)/i;
 const ignoredPattern=/(copy|download|print|reset|clear|sample|faq|tab|swap|preset|add (?:row|zone|room|duration)|remove (?:row|zone|room|area|duration))/i;
 function actionType(button){
  const value=(String(button.id||'')+' '+String(button.textContent||button.value||'')).toLowerCase();
  if(/generate/.test(value))return 'generate';
  if(/convert/.test(value))return 'convert';
  if(/clean/.test(value))return 'clean';
  if(/replace/.test(value))return 'replace';
  if(/dedupe|remove|strip/.test(value))return 'remove';
  if(/run/.test(value))return 'process';
  if(/count/.test(value))return 'count';
  if(/validate|inspect/.test(value))return 'validate';
  if(/measure/.test(value))return 'measure';
  if(/process/.test(value))return 'process';
  if(/resize/.test(value))return 'resize';
  if(/solve/.test(value))return 'solve';
  return 'calculate';
 }
 function sendSuccess(type,button){
  if(typeof window.gtag!=='function')return;
  const heading=(document.querySelector('main h1, h1')?.textContent||document.title||'Unknown tool').trim();
  const label=String(button?.textContent||button?.value||'').replace(/\s+/g,' ').trim();
  window.gtag('event','tool_action_success',{
   action_type:type,
   tool_name:heading,
   tool_path:location.pathname,
   control_id:String(button?.id||'(none)').slice(0,80),
   control_label:label.slice(0,100)
  });
 }
 function textFor(node){
  const value=typeof node.value==='string'?node.value:node.innerText||node.textContent||'';
  return String(value).replace(/\s+/g,' ').trim();
 }
 function isVisible(node){
  return !!node&&node.isConnected&&!node.hidden&&node.getAttribute('aria-hidden')!=='true'&&node.getClientRects().length>0;
 }
 function isErrorOutput(node,text){
  const className=typeof node.className==='string'?node.className:'';
  if(/(^|\s)(error|err|invalid|danger)(\s|$)/i.test(className))return true;
  if(node.matches('[role="alert"],.error,.err,.invalid')||node.querySelector('[role="alert"],.error,.err,.invalid'))return true;
  if(/^(?:please\s+)?(?:enter\b|paste\b|select\b|choose\b|invalid\b|error\b|failed\b|unable\b|check the inputs\b)/i.test(text))return true;
  if(/\b(?:is required|are required|must be a valid|must be smaller|must be greater|calculation failed|not a valid value)\b/i.test(text))return true;
  return false;
 }
 function hasUsefulOutput(node){
  if(!isVisible(node))return false;
  const text=textFor(node);
  if(!text||/^(?:—+|-+|your result will appear here|enter .* to see .*|start typing .*|paste .* above.*)$/i.test(text))return false;
  if(isErrorOutput(node,text))return false;
  return true;
 }
 document.addEventListener('click',function(event){
  const button=event.target.closest&&event.target.closest('button, input[type="button"], input[type="submit"]');
  if(!button||button.disabled||button.closest('.faq,[data-analytics-ignore],header,footer,[role="tab"]'))return;
  const id=String(button.id||'').trim();
  const label=String(button.textContent||button.value||'').replace(/\s+/g,' ').trim();
  const identity=(id+' '+label).trim();
  if(!actionPattern.test(identity)||ignoredPattern.test(identity))return;
  const main=document.querySelector('main')||document.body;
  let completed=false;
  const observer=new MutationObserver(records=>{
   if(completed)return;
   const touched=new Set();
   for(const record of records){
    const target=record.target&&record.target.nodeType===1?record.target:record.target?.parentElement;
    const candidate=target?.closest&&target.closest(outputSelector);
    if(candidate&&candidate.closest('main')&&!candidate.closest('.faq,[data-analytics-ignore]'))touched.add(candidate);
   }
   if(!touched.size)return;
   window.setTimeout(()=>{
    if(completed)return;
    for(const candidate of touched){
     if(!hasUsefulOutput(candidate))continue;
     completed=true;
     observer.disconnect();
     sendSuccess(actionType(button),button);
     return;
    }
   },0);
  });
  observer.observe(main,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class','hidden','aria-hidden']});
  window.setTimeout(()=>observer.disconnect(),1200);
 },true);
 // Live text utilities do not have a Calculate button. Count one use when a visitor
 // first enters non-empty text; the text itself is never included in the event.
 const liveInputActions={'/word-counter':'count','/case-converter':'convert'};
 document.addEventListener('click',function(event){
  const button=event.target.closest&&event.target.closest('button');
  const path=location.pathname.replace(/\/+$/,'');
  const field=document.getElementById('inputText');
  if(path in liveInputActions&&button&&button.id==='clearBtn'&&field)delete field.dataset.zemActionSuccessReported;
 },true);
 document.addEventListener('input',function(event){
  const field=event.target;
  const path=location.pathname.replace(/\/+$/,'');
  if(!(path in liveInputActions)||!field||field.id!=='inputText')return;
  if(!String(field.value||'').trim()){
   delete field.dataset.zemActionSuccessReported;
   return;
  }
  if(field.dataset.zemActionSuccessReported==='1')return;
  field.dataset.zemActionSuccessReported='1';
  sendSuccess(liveInputActions[path],null);
 },true);
}

function initUnifiedHeader(){
 const header=document.querySelector('header.site-header');
 if(!header||header.dataset.zemUnified==='1')return;
 header.style.visibility='hidden';
 header.innerHTML='';
 const path=location.pathname.replace(/\/+$/,'')||'/';
 const categories=Array.isArray(window.UTILITY_CATEGORIES)?window.UTILITY_CATEGORIES:[];
 const tools=Array.isArray(window.UTILITY_TOOLS)?window.UTILITY_TOOLS:[];
 const active=categories.filter(c=>c.href&&tools.some(t=>t.category===c.id));
 const countFor=id=>tools.filter(t=>t.category===id).length;
 const categoryLinks=active.map(c=>'<a href="/'+c.href.replace(/^\//,'')+'"'+(path==='/'+c.href.replace(/^\//,'').replace(/\/$/,'')?' aria-current="page"':'')+'><span class="zem-category-icon" aria-hidden="true">'+(c.icon||'•')+'</span><span class="zem-category-copy"><strong>'+c.title+'</strong><small>'+countFor(c.id)+' '+(countFor(c.id)===1?'tool':'tools')+'</small></span><span class="zem-category-arrow" aria-hidden="true">→</span></a>').join('');
 const links='<a href="/"'+(path==='/'?' aria-current="page"':'')+'>Home</a><a href="/tools/"'+(path==='/tools'?' aria-current="page"':'')+'>All Tools</a>';
 header.innerHTML='<div class="header-inner"><a class="brand" href="/" aria-label="ZemTools home"><span class="brand-mark" aria-hidden="true">Z</span><span class="brand-copy"><strong>ZemTools</strong><small>Practical online tools</small></span></a><nav class="top-nav" aria-label="Primary navigation">'+links+'<button class="nav-categories-toggle" id="zemCategoriesToggle" type="button" aria-expanded="false" aria-controls="zemCategoriesPanel">Categories <span aria-hidden="true">⌄</span></button></nav><div class="header-actions" aria-label="Header actions"><button class="icon-btn" id="toolHeaderSearch" type="button" aria-label="Search tools" aria-expanded="false" aria-controls="toolHeaderSearchPanel" title="Search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.2"></circle><path d="M15.4 15.4L20 20"></path></svg></button><button class="icon-btn menu-btn" id="toolHeaderMenu" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="toolHeaderMenuPanel" title="Menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"></path></svg></button></div><div class="search-panel" id="toolHeaderSearchPanel"><form id="toolHeaderSearchForm" role="search"><label class="sr-only" for="toolHeaderSearchInput">Search tools</label><input id="toolHeaderSearchInput" type="search" placeholder="Search calculators and tools…" autocomplete="off" aria-label="Search tools"><button type="submit">Search</button></form><div id="toolHeaderSearchResults" class="zem-search-results" aria-live="polite"></div></div><section class="zem-categories-panel" id="zemCategoriesPanel" aria-label="Browse tool categories"><div class="zem-panel-heading"><div><strong>Explore categories</strong><span>Find the right tool for the job</span></div><a href="/tools/">Browse all tools →</a></div><div class="zem-category-grid">'+categoryLinks+'</div></section><nav class="mobile-nav" id="toolHeaderMenuPanel" aria-label="Mobile navigation"><a href="/">Home</a><a href="/tools/">All Tools</a><div class="mobile-nav-label">Categories</div>'+active.map(c=>'<a href="/'+c.href.replace(/^\//,'')+'">'+c.title+' <span>'+countFor(c.id)+'</span></a>').join('')+'</nav></div>';
 let link=document.querySelector('link[rel="stylesheet"][href*="master-header.css"]');
 if(!link){link=document.createElement('link');link.rel='stylesheet';document.head.appendChild(link);}
 function revealUnifiedHeader(){const prepaint=document.getElementById('zem-header-prepaint');if(prepaint)prepaint.remove();header.dataset.zemUnified='1';header.style.visibility='visible';}
 link.addEventListener('load',revealUnifiedHeader,{once:true});
 link.addEventListener('error',revealUnifiedHeader,{once:true});
 link.href='/master-header.css?v=20261115-tap-highlight-1';
 const toggle=header.querySelector('#zemCategoriesToggle'),panel=header.querySelector('#zemCategoriesPanel');
 if(toggle&&panel){toggle.addEventListener('click',e=>{e.stopPropagation();const open=!panel.classList.contains('is-open');panel.classList.toggle('is-open',open);toggle.setAttribute('aria-expanded',String(open));});}
 document.addEventListener('click',e=>{if(!e.target.closest('#zemCategoriesPanel')&&!e.target.closest('#zemCategoriesToggle')){panel?.classList.remove('is-open');toggle?.setAttribute('aria-expanded','false');}});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){panel?.classList.remove('is-open');toggle?.setAttribute('aria-expanded','false');}});
}


function safeAnalyticsSearchTerm(value){
 const term=String(value||'').replace(/\s+/g,' ').trim();
 if(!term||term.length>80||term.split(' ').length>6)return null;
 // Do not send digits, email-like strings, URLs or markup from free-text searches to Analytics.
 if(/[0-9@<>]/.test(term)||/https?:\/\/|www\./i.test(term)||!/\p{L}/u.test(term))return null;
 return term;
}
function countSearchMatches(form,query){
 const tools=Array.isArray(window.UTILITY_TOOLS)?window.UTILITY_TOOLS:null;
 if(!tools)return null;
 const term=String(query||'').trim().toLowerCase();
 if(!term)return null;
 const isHeader=form.id==='toolHeaderSearchForm';
 let category='';
 if(form.id==='dir-search'){
  const activeFilter=document.querySelector('#filters .filter.active');
  category=activeFilter?.getAttribute('data-cat')||'';
 }
 return tools.filter(tool=>{
  if(category&&tool.category!==category)return false;
  const keywords=Array.isArray(tool.keywords)?tool.keywords.join(' '):'';
  const parts=isHeader?[tool.title,tool.description,keywords]:[tool.title,tool.description,tool.category,keywords];
  return parts.join(' ').toLowerCase().includes(term);
 }).length;
}
function sendSearchAnalytics(query,matchCount,surface){
 if(typeof window.gtag!=='function')return;
 const params={search_surface:surface};
 const safeTerm=safeAnalyticsSearchTerm(query);
 if(safeTerm)params.search_term=safeTerm;
 window.gtag('event','search',params);
 if(matchCount===0)window.gtag('event','search_no_results',params);
}
function initSearchTracking(){
 document.addEventListener('submit',function(event){
  const form=event.target;
  if(!form||!['home-search','toolHeaderSearchForm','dir-search'].includes(form.id))return;
  const input=form.querySelector('input[type="search"], input[name="q"], input[type="text"]');
  const query=String(input?.value||'').trim();
  if(!query)return;
  const surface=form.id==='home-search'?'homepage':form.id==='toolHeaderSearchForm'?'header':'directory';
  sendSearchAnalytics(query,countSearchMatches(form,query),surface);
 },true);
 document.addEventListener('click',function(event){
  const suggestion=event.target.closest&&event.target.closest('#search-suggestions [data-href], #toolHeaderSearchResults a[href]');
  if(!suggestion)return;
  const isHeader=!!suggestion.closest('#toolHeaderSearchResults');
  const input=document.getElementById(isHeader?'toolHeaderSearchInput':'tool-search');
  const query=String(input?.value||'').trim();
  if(query)sendSearchAnalytics(query,1,isHeader?'header':'homepage');
 },true);
}
function initToolValidationTracking(){
 if(!document.body.classList.contains('tool-page'))return;
 const calculateIds=/^(calculate|calculatebtn|calculatebetween|calculatedeadline|calcduration|calcadd|findratio|solvesize|resize|measure)$/i;
 document.addEventListener('invalid',function(event){
  const field=event.target;
  const form=field&&field.form;
  if(!form||form.dataset.zemValidationReported==='1'||typeof window.gtag!=='function')return;
  const hasCalculateAction=Array.from(form.querySelectorAll('button, input[type="button"], input[type="submit"]')).some(button=>{
   const label=String(button.textContent||button.value||'').replace(/\s+/g,' ').trim();
   return /^calculate(?:\s|$)/i.test(label)||calculateIds.test(String(button.id||'').trim());
  });
  if(!hasCalculateAction)return;
  form.dataset.zemValidationReported='1';
  const heading=(document.querySelector('main h1, h1')?.textContent||document.title||'Unknown tool').trim();
  window.gtag('event','tool_validation_error',{
   tool_name:heading,
   tool_path:location.pathname,
   validation_source:'native_constraint'
  });
  if(!form.dataset.zemValidationResetBound){
   form.dataset.zemValidationResetBound='1';
   form.addEventListener('input',function(){delete form.dataset.zemValidationReported;});
   form.addEventListener('change',function(){delete form.dataset.zemValidationReported;});
  }
 },true);
}

function initSearch(){
 const searchBtn=document.getElementById('toolHeaderSearch');
 const searchPanel=document.getElementById('toolHeaderSearchPanel');
 const searchForm=document.getElementById('toolHeaderSearchForm');
 const searchInput=document.getElementById('toolHeaderSearchInput');
 const searchResults=document.getElementById('toolHeaderSearchResults');
 const menuBtn=document.getElementById('toolHeaderMenu');
 const menu=document.getElementById('toolHeaderMenuPanel');
 if(!searchBtn&&!menuBtn)return;
 const tools=Array.isArray(window.UTILITY_TOOLS)?window.UTILITY_TOOLS:[];
 function render(q){
  if(!searchResults)return;
  const term=String(q||'').trim().toLowerCase();
  const matches=(term?tools.filter(t=>(t.title+' '+(t.description||'')+' '+(Array.isArray(t.keywords)?t.keywords.join(' '):'')).toLowerCase().includes(term)):tools).slice(0,8);
  searchResults.innerHTML=matches.length?matches.map(t=>{const href=String(t.href||'');const rootHref=href.charAt(0)==='/'?href:'/'+href;return '<a href="'+rootHref+'">'+t.title+'</a>';}).join(''):'<div class="tool-header-empty">No matching tool found.</div>';
 }
 function closeSearch(){if(searchPanel)searchPanel.classList.remove('open');if(searchBtn)searchBtn.setAttribute('aria-expanded','false');}
 function closeMenu(){if(menu)menu.classList.remove('open');if(menuBtn)menuBtn.setAttribute('aria-expanded','false');}
 render('');
 if(searchBtn&&searchPanel){
  searchBtn.addEventListener('click',function(e){e.stopPropagation();const open=!searchPanel.classList.contains('open');closeMenu();searchPanel.classList.toggle('open',open);searchBtn.setAttribute('aria-expanded',String(open));if(open&&searchInput)searchInput.focus();});
 }
 if(searchInput)searchInput.addEventListener('input',function(){render(searchInput.value);});
 if(searchForm&&searchInput)searchForm.addEventListener('submit',function(e){e.preventDefault();const q=searchInput.value.trim();if(q)location.href='/tools/?q='+encodeURIComponent(q);});
 if(menuBtn&&menu){
  menuBtn.addEventListener('click',function(e){e.stopPropagation();const open=!menu.classList.contains('open');closeSearch();menu.classList.toggle('open',open);menuBtn.setAttribute('aria-expanded',String(open));});
 }
 document.addEventListener('click',function(e){
  if(!e.target.closest('#toolHeaderSearchPanel')&&!e.target.closest('#toolHeaderSearch'))closeSearch();
  if(!e.target.closest('#toolHeaderMenuPanel')&&!e.target.closest('#toolHeaderMenu'))closeMenu();
 });
}

function initUnifiedFooter(){
 const footer=document.querySelector('footer');
 if(!footer||footer.dataset.zemUnifiedFooter==='1')return;
 footer.dataset.zemUnifiedFooter='1';
 footer.classList.add('zem-footer');
 footer.innerHTML='<div class="footer-inner foot"><div class="footer-brand"><div class="footer-mark" aria-hidden="true">Z</div><div><strong>ZemTools</strong><span>Practical online tools</span></div></div><nav class="footer-links" aria-label="Footer"><a href="/about/">About</a><a href="/contact/">Contact</a><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a></nav></div><div class="copyright">© 2026 ZemTools</div>';
}

function initReport(){
 if(!document.body.classList.contains('tool-page')||document.getElementById('reportProblemBtn'))return;
 if(!document.getElementById('reportProblemStyle')){
  const st=document.createElement('style');st.id='reportProblemStyle';st.textContent='.report-problem-wrap{display:flex;justify-content:flex-end;align-items:center;width:100%;margin:18px 0 24px}.report-problem-btn{position:static;display:inline-flex;align-items:center;justify-content:center;min-height:40px;border:1px solid #c7d7ea;border-radius:999px;background:#fff;color:#0b2f66;padding:10px 14px;box-shadow:0 8px 24px rgba(15,23,42,.10);font:800 13px/1.1 system-ui,-apple-system,Segoe UI,sans-serif;cursor:pointer;transition:background .14s ease,border-color .14s ease}.report-problem-btn:hover,.report-problem-btn:focus{background:#f5f9ff;border-color:#8eb5df;outline:none}.report-problem-btn:focus-visible{box-shadow:0 0 0 3px rgba(39,120,234,.2),0 8px 24px rgba(15,23,42,.10)}@media(max-width:650px){.report-problem-wrap{margin:14px 0 20px}.report-problem-btn{padding:9px 12px;font-size:12px}}';document.head.appendChild(st);
 }
 const btn=document.createElement('button');btn.id='reportProblemBtn';btn.className='report-problem-btn';btn.type='button';btn.setAttribute('aria-label','Report a problem with this tool');btn.textContent='⚑ Report a problem';
 btn.addEventListener('click',()=>{
  const title=(document.querySelector('h1')?.textContent||'Utility Platform tool').trim();
  // Privacy by default: never read calculator inputs, selects or textareas for a public issue draft.
  const body=[
   '## Problem report','',
   'Tool: '+title,'Page: '+location.origin+location.pathname,'',
   '### Inputs captured','- No calculator input values, selected options, or textarea content were collected automatically.\n\n> To help reproduce the issue, manually add only non-sensitive example values after reviewing the public draft.',
   '','### What went wrong','Please describe what you expected and what actually happened.','',
   '### Technical details','Browser: '+navigator.userAgent
  ].join('\n');
  const ok=window.confirm('This opens a public GitHub issue. Calculator inputs and URL query parameters are excluded automatically. Only add non-sensitive example values manually after reviewing the public draft. Continue?');
  if(!ok)return;
  const url='https://github.com/saqibali49005-ship-it/utility-platform/issues/new?title='+encodeURIComponent('[Tool Bug] '+title)+'&body='+encodeURIComponent(body);
  window.open(url,'_blank','noopener,noreferrer');
 });
 const reportWrap=document.createElement('div');
 reportWrap.className='report-problem-wrap';
 reportWrap.appendChild(btn);
 const main=document.querySelector('main');
 const toolLayout=main?.querySelector('.layout');
 if(toolLayout)toolLayout.insertAdjacentElement('afterend',reportWrap);
 else if(main)main.appendChild(reportWrap);
 else document.body.appendChild(reportWrap);
}
function initAll(){initUnifiedHeader();initSearch();initSearchTracking();initUnifiedFooter();initReport();initToolCalculateTracking();initToolValidationTracking();initToolActionSuccessTracking();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){initPreviewNavigation();initAll();},{once:true});else{initPreviewNavigation();initAll();}
})();
