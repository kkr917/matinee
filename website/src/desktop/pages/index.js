import {categories,site} from '../../../../shared/content/site.js';
import {heading,heroStatement,sharedSections} from '../../common/content.js';
import {esc,localized} from '../../common/html.js';
import {href} from '../../common/navigation.js';
import {programmeFilters} from '../../common/filters.js';

const stageImage=new URL('../assets/stage.webp',import.meta.url).href;

export function results(c) {
 const {list,lang,t}=c;
 return `<p class="archive-count mono" role="status">${list.length} ${t.count}</p>${list.length?`<ol class="production-table">${list.map(p=>`<li><a href="${href('production-details',p.slug)}"><span class="archive-no mono">№ ${p.id}</span><span class="archive-fig" data-tone="${esc(p.tone)}"><img src="${esc(p.ticketArt)}" alt="" width="88" height="88"></span><span class="archive-name" ${p.title[lang]?'':'lang="en"'}>${esc(localized(p.title,lang))}</span><span class="archive-category mono">${esc(localized(categories[p.category],lang))}</span><span class="archive-arrow" aria-hidden="true">↗</span></a></li>`).join('')}</ol>`:`<p class="archive-empty">${t.empty}</p>`}`;
}

function archiveFilters(c) {
 const label = `<label class="archive-search-label" for="archive-search">${esc(c.t.search)}</label>`;
 return programmeFilters(c)
  .replace('<div class="programme-search">', label + '<div class="programme-search">')
  .replace('<input type="search"', '<input id="archive-search" type="search"');
}

export function desktopSections(c) {
 const {t,page,lang}=c;
 if(page==='home'||page==='repertoire') return {
  intro:`<div class="stage-hero"><div class="stage-copy"><span class="mono stage-season">${t.season} ${site.seasonRange}</span>${heroStatement(c)}<a class="desktop-action" href="#/repertoire">${t.browse}<span aria-hidden="true">↘</span></a></div><div class="stage-visual"><img src="${stageImage}" alt="" fetchpriority="high"></div></div>`,
  featured:`<div class="desktop-programme" id="programme-index" tabindex="-1"><header class="archive-header"><span class="mono">${t.season} ${site.seasonRange}</span><h2>${t.repertoire}</h2><p>${t.repintro}</p></header><div class="archive-body">${archiveFilters(c)}<div id="results">${results(c)}</div></div></div>`
 };
 const sections=sharedSections(c);
 if(page==='company') sections.intro=heading(t.company,t.bio);
 if(page==='production-details'&&!c.project.story&&c.project.ticketArt) sections.details=`<div class="production-figure" data-tone="${esc(c.project.tone)}"><img src="${esc(c.project.ticketArt)}" alt=""></div>`+sections.details;
 return sections;
}



