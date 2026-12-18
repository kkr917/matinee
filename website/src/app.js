import en from '../../shared/locales/en.js';
import zh from '../../shared/locales/zh-CN.js';
import ja from '../../shared/locales/ja.js';
import {typeOverrides} from '../../shared/design-system/type-roles.js';
import {orderedProductions,visualStyle} from '../../shared/design-system/editor-controls.js';
import {breakpoint,themeStyle} from '../../shared/design-system/tokens.js';
import {categories,tags,site,productions} from '../../shared/content/site.js';
import {defaults,validate} from '../../shared/schemas/project.js';
import {localized} from './common/html.js';
import {applyBuiltins} from './common/builtins.js';
import {filterSummary} from './common/filters.js';
import {route,filtered} from './common/navigation.js';
import {renderRegions} from './common/layout.js';
import {mobileSections,results as mobileResults} from './mobile/pages/index.js';
import {desktopSections,results as desktopResults} from './desktop/pages/index.js';
import {frame as mobileFrame} from './mobile/layouts/frame.js';
import {frame as desktopFrame} from './desktop/layouts/frame.js';
const locales={en,'zh-CN':zh,ja};
const app=document.querySelector('#app');
const viewport=matchMedia(breakpoint);
const preview=location.pathname.endsWith('/preview.html')&&window.parent!==window;
let stored;
try {stored=localStorage.getItem('matinee-language');} catch {}
let lang=Object.hasOwn(locales,stored)?stored:site.defaultLocale;
let project,forcedDevice,editing=false,experiment,returnHash='',returnY=0,returnDetail='',activeHash=location.hash;
const base=preview?'./api/draft/':'./';
function context() {
 const r=route();
 const device=forcedDevice||(viewport.matches?'desktop':'mobile');
 const layoutPage=r.page==='repertoire'?'home':r.page;
 const visual=project?.visual;
 const t={...(locales[lang]||en),...visual?.copy[lang]};
 const catalogue=orderedProductions(productions,visual?.tickets);
 return {...r,device,layoutPage,lang,t,visual:visual?.style,list:filtered(catalogue,r.params,lang,localized,categories,tags)};
}
function render({keepPreview=false}={}) {
 const previousY=scrollY;
 const openFilter=keepPreview&&app.querySelector('.programme-disclosure[open]');
 const c=context(), mobile=c.device==='mobile';
 document.documentElement.lang=lang;
 document.documentElement.style.cssText=[themeStyle(project?.theme),visualStyle(c.visual),typeOverrides(project?.typography,c.device)].filter(Boolean).join(';');
 const page=project?.pages.find(p=>p.id===(experiment||c.layoutPage));
 const layout=page?.layouts[c.device]||{regions:defaults[c.device][c.layoutPage]||['intro']};
 const sections=experiment?{}:(mobile?mobileSections:desktopSections)(c);
 let content=renderRegions(sections,layout,project?.assets||[],base,editing);
 if(experiment) content=`<div class="editable-page">${content}</div>`;
 app.innerHTML=(mobile?mobileFrame:desktopFrame)(c,content);
 const main=document.querySelector('.site-main');
 main.dataset.page=c.layoutPage;
 if(experiment) main.dataset.experiment=experiment;
 else applyBuiltins(app,c,project,base,preview&&editing);
 if(openFilter&&app.querySelector('.programme-disclosure')) app.querySelector('.programme-disclosure').open=true;
 if(keepPreview) scrollTo(0,previousY);
 if(preview) parent.postMessage({kind:'matinee-rendered'},location.origin);
 document.title=(c.page==='home'?'MATINÉE Theatre Company':(c.project?localized(c.project.title,lang):c.t[c.page])+' · MATINÉE');
}
function updateResults() {
 const c=context(), target=document.querySelector('#results');
 const count=app.querySelector('.programme-count');
 if(count) count.value=String(c.list.length).padStart(2,'0');
 if(target) target.innerHTML=(c.device==='mobile'?mobileResults:desktopResults)(c);
 applyBuiltins(app,c,project,base,preview&&editing);
}
function filters(event) {
 const form=event.target.closest('[data-filters]');
 if(!form) return;
 const params=new URLSearchParams([...new FormData(form)].filter(([,v])=>v));
 activeHash=(context().page==='home'?'#/':'#/repertoire')+(params.size?'?'+params:'');
 history.replaceState(history.state,'',activeHash);
 const c=context();
 const summary=form.querySelector('[data-filter-summary]');
 if(summary) summary.textContent=filterSummary(c);
 for(const button of form.querySelectorAll('[data-filter-name]')) {button.setAttribute('aria-pressed',String(form.elements[button.dataset.filterName].value===button.dataset.filterValue));}
 updateResults();
}
app.addEventListener('input',filters);
document.addEventListener('keydown',event=>{
 if(event.key!=='Escape') return;
 const panel=event.target.closest?.('details[open]')||app.querySelector('.mast-popover[open], .programme-disclosure[open]');
 if(panel){panel.open=false;panel.querySelector('summary').focus();}
});
document.addEventListener('click',event=>{
 if(!event.target.closest?.('.mast-popover')) app.querySelectorAll('.mast-popover[open]').forEach(panel=>{panel.open=false;});
});
app.addEventListener('submit',event=>{
 event.preventDefault();
 if(event.target.matches('[data-filters]')) filters(event);
 if(event.target.matches('[data-booking]')){
  const message=new FormData(event.target).get('message');
  location.href='mailto:'+event.target.dataset.booking+'?subject='+encodeURIComponent(context().t.request)+'&body='+encodeURIComponent(message);
 }
});
app.addEventListener('click',event=>{
 const filterButton=event.target.closest('[data-filter-name],[data-filter-reset],[data-filter-done]');
 if(filterButton) {
  const form=filterButton.closest('[data-filters]');
  if(filterButton.hasAttribute('data-filter-done')) {
   const panel=filterButton.closest('details');
   panel.open=false;
   panel.querySelector('summary').focus({preventScroll:true});
   if(form.closest('.mp-shell')) document.querySelector('.mp-stock')?.scrollIntoView();
  } else {
   if(filterButton.hasAttribute('data-filter-reset')) {
    form.elements.category.value='';
    form.elements.tag.value='';
   } else {
    const field=form.elements[filterButton.dataset.filterName];
    const value=filterButton.dataset.filterValue;
    field.value=form.closest('.mp-shell')&&field.value===value?'':value;
   }
   filters({target:form});
  }
  return;
 }
 const language=event.target.closest('[data-language]');
 if(language) {
  const inHeader=language.closest('.mast-popover');
  lang=language.dataset.language;
  try {localStorage.setItem('matinee-language',lang);} catch {}
  render();
  const focus=inHeader?'.mast-popover summary':language.closest('.mobile-footer')?'.mobile-footer [aria-pressed=true]':'[data-language="'+lang+'"]';
  app.querySelector(focus)?.focus({preventScroll:true});
  return;
 }
 const link=event.target.closest('a');
 if(!link||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey) return;
 if(link.classList.contains('skip')) {event.preventDefault();document.querySelector('main').focus();return;}
 if(link.hasAttribute('data-back')&&returnHash&&location.hash===returnDetail) {event.preventDefault();location.hash=returnHash;return;}
 const {page,params}=context();
 const homeLink=link.matches('.mast-brand');
 const programmeLink=link.closest('nav')&&link.hash==='#/repertoire';
 if((page==='home'||page==='repertoire')&&(homeLink||programmeLink)) {
  event.preventDefault();
  const to=(homeLink?'#/':'#/repertoire')+(params.size?'?'+params:'');
  if(location.hash===to) scrollToPage({focus:true});
  else location.hash=to;
  return;
 }
 if(link.hash.startsWith('#/repertoire/')&&(page==='repertoire'||page==='home')) {
  returnHash=location.hash||'#/';returnY=scrollY;returnDetail=link.hash;
 }

});
function scrollToPage({restore=false,focus=false}={}) {
 const {page}=context();
 const section=page==='repertoire'?document.querySelector('#programme-index'):null;
 if(focus) (section||document.querySelector('main'))?.focus({preventScroll:true});
 if(restore&&(location.hash||'#/')===returnHash) scrollTo(0,returnY);
 else if(section) section.scrollIntoView();
 else scrollTo(0,0);
}
window.addEventListener('hashchange',event=>{
 if(activeHash===location.hash) return;
 activeHash=location.hash;
 render();
 scrollToPage({restore:new URL(event.oldURL).hash===returnDetail,focus:true});
});
viewport.addEventListener('change',()=>{if(!forcedDevice) {render();if(route().page==='repertoire') scrollToPage();}});
if(preview) {
 window.addEventListener('message',event=>{
  if(event.source!==parent||event.origin!==location.origin||event.data?.kind!=='matinee-layout') return;
  try {project=validate(event.data.project);} catch {return;}
  ({device:forcedDevice,editing,experiment}=event.data);
  if(Object.hasOwn(locales,event.data.editorLanguage)) lang=event.data.editorLanguage;
  render({keepPreview:true});
  if(route().page==='repertoire') scrollToPage();
 });
 parent.postMessage({kind:'matinee-ready'},location.origin);
} else {
 try {
  const response=await fetch('./applied.json',{cache:'no-cache'});
  if(response.ok) project=validate(await response.json());
 } catch { /* A missing or invalid applied layout uses source defaults. */ }
}
render();
if(!preview&&route().page==='repertoire') scrollToPage();
