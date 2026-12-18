import {site,tags,categories} from '../../../../shared/content/site.js';
import {esc,localized,safeLink} from '../../common/html.js';
import {href} from '../../common/navigation.js';

export function ticketList(projects,{lang,t}) {
 return projects.map((p,i)=>{
  const id=p.id.padStart(3,'0'),title=esc(localized(p.title,lang));
  const caption=esc(localized(p.ticketCaption,lang)||p.tags.map(k=>localized(tags[k],lang)).join(' / '));
  return `<a class="mp-ticket-stock mp-tone-${p.tone}" data-ticket="${p.id}" data-tone="${p.tone}" href="${href('production-details',p.slug)}" aria-label="${title}">
   <div class="mp-content">
    <div class="mp-top mp-mono"><div class="mp-metadata"><span>${t.mobileNumber} ${id}</span><span>${t.season} ${site.seasonShort}</span></div><span class="mp-category">${esc(localized(categories[p.category],lang))}</span></div>
    <div class="mp-main"><h3 class="mp-title">${title}</h3>
     <div class="mp-description"><div class="mp-caption">${caption}<div class="mp-tag mp-mono">${t.tag}</div></div>
     <div class="mp-figure ${i%2?'mp-tilted':''}" aria-hidden="true"><span class="mp-micro mp-mono">FIG. ${id}</span><img class="mp-figure-art" src="${safeLink(p.cover||p.ticketArt)}" alt=""></div></div>
    </div>
    <div class="mp-foot mp-mono"><div aria-hidden="true"><div class="mp-barcode"></div><span class="mp-micro">2026 ${id} MAT</span></div><span class="mp-admit">${t.mobileAdmit}</span></div>
   </div></a>`;
 }).join('<div class="mp-perforation" aria-hidden="true"></div>');
}
