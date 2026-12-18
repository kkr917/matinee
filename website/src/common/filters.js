import {categories,tags} from '../../../shared/content/site.js';
import {esc,localized} from './html.js';

const preferred=['marketing','culture','product'];
const categoryKeys=[...preferred.filter(key=>Object.hasOwn(categories,key)),...Object.keys(categories).filter(key=>!preferred.includes(key))];

export function filterSummary(c) {
 const category=localized(categories[c.params.get('category')],c.lang);
 const tag=localized(tags[c.params.get('tag')],c.lang);
 const mobile=c.device==='mobile';
 const indexed=mobile&&c.visual?.filterSummaryLayout==='indexed';
 return [category,tag].filter(Boolean).join(mobile?' / ':' · ')||(indexed?c.t.filterIndexAll:c.t.filterAll);
}

export function programmeFilters(c) {
 const {t,lang,params}=c;
 const mobile=c.device==='mobile';
 const indexed=mobile&&c.visual?.filterSummaryLayout==='indexed';
 const check=mobile&&c.visual?.filterCheck!==false;
 const genre=mobile?t.mobileFilterGenre:t.category;
 const keywords=mobile?t.mobileFilterKeywords:t.tag;
 const category=params.get('category')||'';
 const tag=params.get('tag')||'';
 const buttons=(type,keys,items,current)=>[['',t.all],...keys.map(key=>[key,localized(items[key],lang)])].map(([key,label])=>`<button type="button" data-filter-name="${type}" data-filter-value="${key}" aria-pressed="${key===current}">${esc(label)}</button>`).join('');
 return `<form data-filters class="programme-filters${mobile?' programme-filters--index':''}${indexed?' programme-filters--numbered':''}${check?' programme-filters--check':''}" role="search" aria-label="${t.search}">
 <div class="programme-search"><input type="search" name="q" aria-label="${t.search}" placeholder="${esc(t.mobileSearch)}" value="${esc(params.get('q'))}"><button type="submit" aria-label="${t.search}"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/></svg></button></div>
 <input type="hidden" name="category" value="${esc(category)}"><input type="hidden" name="tag" value="${esc(tag)}">
 <details class="programme-disclosure">
  <summary><span class="programme-filter-label">${indexed?"02 / ": ""}${esc(indexed?t.filterIndexTitle:t.filterBrowse)}</span><span class="programme-filter-current" data-filter-summary>${esc(filterSummary(c))}</span><i class="disclosure-chevron" aria-hidden="true"></i></summary>
  <div class="programme-filter-panel">
   <div class="programme-filter-columns">
    <section aria-label="${esc(genre)}"><h3>${mobile?'01 / ':''}${esc(genre)}</h3>${buttons('category',categoryKeys,categories,category)}</section>
    <section aria-label="${esc(keywords)}"><h3>${mobile?'02 / ':''}${esc(keywords)}</h3>${buttons('tag',Object.keys(tags),tags,tag)}</section>
   </div>
   <div class="programme-filter-actions"><button type="button" data-filter-reset>${esc(mobile?t.mobileFilterReset:t.filterAll)}</button><button type="button" data-filter-done>${esc(mobile?t.mobileFilterView:t.filterDone)}${mobile?'<span class="programme-filter-arrow" aria-hidden="true">↗</span>':''}</button></div>
  </div>
 </details></form>`;
}
