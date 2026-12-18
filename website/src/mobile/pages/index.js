import {site,categories} from '../../../../shared/content/site.js';
import {esc,localized} from '../../common/html.js';
import {sharedSections} from '../../common/content.js';
import {hero,programme,results} from '../components/programme.js';
export {results};

export function mobileSections(c){
 const {page,t,lang,project:p}=c;
 if(page==='home'||page==='repertoire')return {intro:hero(c),featured:programme(c)};
 const sections=sharedSections(c);
 const heading=body=>`<div class="mp-programme-page-heading"><h1 class="mp-serif mp-title">${t[page]}</h1><div class="mp-intro">${body}</div></div>`;
 if(page==='production-details'){
  const back=`<a class="mp-back-link" data-back href="#/repertoire"><span class="mp-back-ink">← ${t.back}</span></a>`;
  sections.intro=`<div class="mp-back-row">${back}</div><div class="mp-mono mp-detail-meta">${t.mobileNumber} ${p.id.padStart(3,'0')} / ${esc(localized(categories[p.category],lang))} · ${site.seasonShort}</div><h1 class="mp-serif mp-title">${esc(localized(p.title,lang))}</h1>`;
  const others=c.list.filter(x=>x.slug!==p.slug),same=others.filter(x=>x.category===p.category);
  const related=(same.length?same:others.filter(x=>x.tags.some(k=>p.tags.includes(k)))).slice(0,3);
  sections.related=(related.length?`<div class="mp-related"><div class="mp-related-head">${t.related}</div>${related.map(x=>`<a class="mp-related-link" href="#/repertoire/${x.slug}"><span class="mp-related-title">${esc(localized(x.title,lang))}</span><span class="mp-related-leader"></span><span class="mp-related-serial mp-mono">${x.id.padStart(3,'0')}</span></a>`).join('')}</div>`:'')+'<div class="mp-back-row-foot">'+back+'</div>';
 }
 if(page==='company'){
  sections.intro=heading(t.bio);
  sections.profile=`<div class="mp-paper mp-company-profile"><div class="mp-serif mp-subtitle">${esc(site.name)}</div>${t.role}<div class="mp-profile-grid">${['education','experience','skills','languages'].map(k=>`<div class="mp-record"><span>${t[k]}</span><span>${esc(localized(site.profile[k],lang)||t.pending)}</span></div>`).join('')}</div><div class="mp-profile-links"><span>${t.cv} · ${t.pending}</span><span>${t.linkedin} · ${t.pending}</span></div></div>`;
 }
 if(page==='audience-guide'){
  sections.intro=heading(t.guideIntro);
  sections.guide=`<div class="mp-guide-chapters">${[1,2,3,4].map(i=>`<details class="mp-qa" name="chapters"><summary class="mp-question"><span class="mp-chapter-number mp-mono">0${i}</span><span class="mp-chapter-title">${t['fq'+i]}</span><span class="mp-chapter-toggle"></span></summary><div class="mp-answer">${t['fa'+i]}</div></details>`).join('')}<div class="mp-split mp-links"><a href="#/repertoire">${t.repertoire} ↗</a><a href="#/box-office">${t['box-office']} ↗</a></div></div>`;
 }
 if(page==='box-office'){
  sections.intro=heading(t.bookingIntro);
  sections.contact=`<div class="mp-paper mp-office-panel"><div class="mp-serif mp-subtitle">${t.booking}</div>${['availability','directions'].map(k=>`<div class="mp-record"><span>${t[k]}</span><span>${esc(localized(site[k],lang)||t.pending)}</span></div>`).join('')}</div>`;
 }
 return sections;
}
