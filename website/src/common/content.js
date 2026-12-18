import {categories,tags,site,productions} from '../../../shared/content/site.js';
import {esc,localized,safeLink} from './html.js';
import {href,mainPages} from './navigation.js';
export const heading=(title,body='')=>`<div class="page-heading"><h1>${title}</h1>${body?'<p>'+body+'</p>':''}</div>`;
export function heroStatement({t,lang}) {
 const separator=lang==='en'?' ':'';
 return `<h1 class="hero-statement">${esc(t.heroOpening)}${separator}<span>${esc(t.heroContinuation)}</span></h1>`;
}
export const projectLink=(p,language)=>`<a href="${href('production-details',p.slug)}">${esc(localized(p.title,language))}</a>`;
export const nav=(c)=>mainPages.filter(page=>page!=='home'||c.visual?.desktopHome).map(page=>`<a href="${href(page)}" ${(c.page===page||(c.project&&page==='repertoire'))?'aria-current="page"':''}>${c.t[page]}</a>`).join('');
const languageLabels={'zh-CN':'中文',en:'EN',ja:'日本語'};
export const languages=(current)=>`<div class="languages">${Object.entries(languageLabels).map(([key,label])=>`<button type="button" lang="${key}" data-language="${key}" aria-pressed="${key===current}">${label}</button>`).join('')}</div>`;
export function languagePicker({t,lang}) {
 return `<details class="mast-popover"><summary aria-label="${t.mobileLanguage}, ${languageLabels[lang]}"><span>${languageLabels[lang]}</span><i class="disclosure-chevron" aria-hidden="true"></i></summary><div class="mast-panel">${languages(lang)}</div></details>`;
}
function profile(c) {
 const {t,lang}=c;
 return `<div class="paper"><h2>${esc(site.name)}</h2><p>${t.role}</p>${c.device==="mobile"?"":`<p>${t.bio}</p>`}<div class="info-grid">${['education','experience','skills','languages'].map(k=>`<section><h3>${t[k]}</h3><p>${esc(localized(site.profile[k],lang)||t.pending)}</p></section>`).join('')}</div><div class="text-links">${[['cv',site.cv],['linkedin',site.linkedIn]].map(([k,url])=>safeLink(url)?`<a class="action" href="${safeLink(url)}" ${k==='cv'?'download':''}>${t[k]}</a>`:`<span>${t[k]} · ${t.pending}</span>`).join('')}</div></div>`;
}
function contact(c) {
 const {t,lang}=c;
 const email=esc(site.email);
 const suffix=site.emailPlaceholder?` <small>· ${t.pending}</small>`:'';
 return `<div class="paper"><h2>${t.booking}</h2><p><strong>${t.availability}</strong> · ${esc(localized(site.availability,lang)||t.pending)}</p><p><strong>${t.directions}</strong> · ${esc(localized(site.directions,lang)||t.pending)}</p><p class="address">${t.email} · <a href="mailto:${email}">${email}</a>${suffix}</p><div class="text-links">${['hiring','collaboration'].map(k=>`<a href="mailto:${email}?subject=${encodeURIComponent(t[k])}">${t[k]}</a>`).join('')}</div><form class="booking" data-booking="${email}"><label>${t.request}<textarea required name="message"></textarea></label><button class="action highlight">${t.request} ↗</button></form></div>`;
}
import {article} from './article.js';
function details(c) {
 if(c.project.story) return article(c);
 const {t,lang,project:p}=c;
 const files=(p.files||[]).filter(f=>safeLink(f.url));
 const modules=['context','responsibilities','team','results'].filter(k=>localized(p[k],lang));
 return `<div class="paper">
 ${safeLink(p.cover)?`<img class="cover" src="${safeLink(p.cover)}" alt="${esc(localized(p.coverAlt,lang))}">`:''}
 <div class="detail-meta mono"><span>№ ${p.id}</span><span>${esc(localized(categories[p.category],lang))}</span>${p.year?`<span>${esc(p.year)}</span>`:''}${p.tags.map(tag=>`<span>${esc(localized(tags[tag],lang))}</span>`).join('')}</div>
 <p>${esc(localized(p.summary,lang)||t.sample)}</p>
 ${modules.map(k=>`<section><h2>${t[k]}</h2><p>${esc(localized(p[k],lang))}</p></section>`).join('')}
 ${(p.images||[]).filter(img=>safeLink(img.url)).map(img=>`<figure><img src="${safeLink(img.url)}" alt="${esc(localized(img.alt,lang))}">${img.caption?`<figcaption>${esc(localized(img.caption,lang))}</figcaption>`:''}</figure>`).join('')}
 ${files.length?`<section><h2>${t.files}</h2><ul>${files.map(f=>`<li><a href="${safeLink(f.url)}" ${f.download?'download':''}>${esc(localized(f.label,lang))}</a></li>`).join('')}</ul></section>`:''}
 </div>`;
}
export function sharedSections(c) {
 const {t,lang,page,project:p}=c;
 const guide=`<div class="paper">${[1,2,3,4].map(i=>`<details><summary>${t['fq'+i]}</summary><p>${t['fa'+i]}</p></details>`).join('')}<div class="text-links"><a href="#/repertoire">${t.repertoire} ↗</a><a href="#/box-office">${t['box-office']} ↗</a></div></div>`;
 if(page==='company') return {intro:heading(t[page],t.bio),profile:profile(c)};
 if(page==='audience-guide') return {intro:heading(t[page],t.guideIntro),guide};
 if(page==='box-office') return {intro:heading(t[page],t.bookingIntro),contact:contact(c)};
 if(page==='production-details') {
  const others=productions.filter(x=>x.slug!==p.slug);
  const same=others.filter(x=>x.category===p.category);
  const related=p.story?(same.length?same:others.filter(x=>x.tags.some(tag=>p.tags.includes(tag)))).slice(0,3):(p.related||productions.filter(other=>other.category===p.category&&other!==p).map(other=>other.slug)).map(slug=>productions.find(p=>p.slug===slug)).filter(Boolean);
  const fallback=!p.story&&lang!=='en'&&[p.title,p.summary,p.context,p.responsibilities,p.team,p.results].some(x=>x?.en&&!x[lang]);
  return {intro:`<a data-back class="back" href="#/repertoire">← ${t.back}</a>`+heading(esc(localized(p.title,lang)),fallback?`<span class="fallback">${t.fallback}</span>`:''),details:details(c),related:related.length?`<div class="paper"><h2>${t.related}</h2>${related.map(other=>projectLink(other,lang)).join('')}</div>`:''};
 }
 return {intro:heading(t.notfound),};
}
