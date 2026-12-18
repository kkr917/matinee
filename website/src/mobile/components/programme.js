import {site,categories,tags} from '../../../../shared/content/site.js';
import {esc,localized} from '../../common/html.js';
import {filterSummary} from '../../common/filters.js';
import {ticketList} from './ticket.js';

export function hero({lang,t}){
 return `<div class="mp-matinee-opening mp-opening-${lang}">
  <div class="mp-split mp-mono"><span class="mp-session">□ ${t.mobileSession}</span><span>${t.mobileEstablished} / ${site.season}</span></div>
  <div class="mp-opening-copy"><h1 class="mp-statement">${esc(t.heroOpening)}${lang==='en'?' ':''}<span class="mp-serif">${esc(t.heroContinuation)}</span></h1>
  <div class="mp-season mp-mono"><span>${t.mobileVolume}</span><span class="mp-volume mp-serif">${site.season}</span><span class="mp-season-range">${site.seasonRange} ↗</span></div></div>
  <div class="mp-admission mp-mono"><i class="mp-print-dot"></i>${t.mobileAdmission}<i class="mp-print-dot"></i></div></div>`;
}

export function programme(c){
 const {t,lang,params}=c;
 const column=(key,label,items,keys=Object.keys(items))=>`<div class="mp-filter-column"><div class="mp-filter-label mp-mono">${label}</div>
 <input type="hidden" name="${key}" value="${esc(params.get(key))}">${['',...keys].map(id=>`<button type="button" class="mp-filter-option" data-filter-name="${key}" data-filter-value="${id}" aria-pressed="${(params.get(key)||'')===id}"><i class="mp-filter-check"></i><span class="mp-filter-option-label">${esc(id?localized(items[id],lang):t.all)}</span></button>`).join('')}</div>`;
 const first=['marketing','culture','product'];
 return `<div id="programme-index" class="mp-programme" tabindex="-1">
  <div class="mp-split mp-programme-title"><div><div class="mp-mono mp-kicker">${t.mobileIndex}</div><h2 class="mp-serif mp-title">${t.mobileRepertoire}</h2></div><output class="programme-count mp-mono mp-count" aria-live="polite">${String(c.list.length).padStart(2,'0')}</output></div>
  <form data-filters role="search">
   <div class="mp-search-row"><input class="mp-search-input" type="search" name="q" aria-label="${t.search}" placeholder="${esc(t.mobileSearch)}" value="${esc(params.get('q'))}"><button class="mp-search-key" aria-label="${t.search}"><img class="mp-search-icon" src="./shared/assets/matinee/search.svg" alt=""></button></div>
   <details class="programme-disclosure mp-programme-filter"><summary class="mp-filter-bar"><span class="mp-filter-heading">${t.filterBrowse}</span><span class="mp-filter-current" data-filter-summary>${esc(filterSummary(c))}</span><i class="mp-filter-chevron"></i></summary>
    <div class="mp-filter-panel"><div class="mp-filter-columns">${column('category','01 / '+t.mobileFilterGenre,categories,[...first,...Object.keys(categories).filter(k=>!first.includes(k))])}${column('tag','02 / '+t.mobileFilterKeywords,tags)}</div>
    <div class="mp-filter-actions"><button class="mp-filter-action" type="button" data-filter-reset>${t.mobileFilterReset}</button><button class="mp-filter-action mp-filter-done" type="button" data-filter-done>${t.mobileFilterView} ↗</button></div></div>
   </details></form><div id="results">${results(c)}</div></div>`;
}
export function results(c){
 return `<div class="mp-split mp-stock mp-mono"><span>+ ${c.t.mobileStock}</span><span>${c.t.season} ${site.seasonShort} +</span></div>
 <div class="mp-roll">${ticketList(c.list,c)||'<div class="mp-programme-empty">'+c.t.empty+'</div>'}</div><div class="mp-end mp-mono">${c.t.mobileEnd}</div>`;
}
