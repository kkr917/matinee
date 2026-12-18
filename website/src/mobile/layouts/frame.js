import {languagePicker} from '../../common/content.js';
import {href,mainPages} from '../../common/navigation.js';

export function frame(c,content) {
 const {t,lang,page}=c;
 const tabs=mainPages.slice(1).map(key=>{
  const active=key===page||((page==='home'||c.project)&&key==='repertoire');
  return `<a href="${href(key)}" ${active?'class="mp-selected" aria-current="page"':''}><img src="./shared/assets/matinee/${key}${active?'-active':''}.svg" alt=""><span>${t[key]}</span></a>`;
 }).join('');
 const interior=['home','repertoire'].includes(page)?'':'mp-interior';
 return `<div class="mobile-site mp-shell"><a class="skip" href="#content">${t.skip}</a>
 <header class="mp-mast"><a class="mast-brand mp-brand" href="#/"><span class="mp-wordmark">MATINÉE</span><span class="mp-sign mp-mono">Independent Theatre Company</span></a>${languagePicker(c)}</header>
 <main class="site-main ${interior} ${c.project?'mp-production-detail':''}" tabindex="-1" id="content">${content}</main>
 <nav class="mp-site-navigation" aria-label="${t.primary}">${tabs}</nav></div>`;
}
