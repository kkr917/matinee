import {nav,languagePicker} from '../../common/content.js';
export function frame(c,content) {
 return `<div class="desktop-site"><a class="skip" href="#content">${c.t.skip}</a><header class="desktop-header"><a class="mast-brand" href="#/"><span class="wordmark">MATINÉE</span><span class="mast-caption" lang="en">Independent Theatre Company</span></a><nav aria-label="${c.t.primary}">${nav(c)}</nav>${languagePicker(c)}</header><main class="site-main" data-route="${c.page}" tabindex="-1" id="content">${content}</main><footer>${c.t.copyright}</footer></div>`;
}

