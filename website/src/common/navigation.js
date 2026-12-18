import {productions} from '../../../shared/content/site.js';
export const mainPages=['home','repertoire','company','audience-guide','box-office'];
export function route() {
 const [path,query='']=location.hash.slice(1).split('?');
 const params=new URLSearchParams(query);
 const parts=path.split('/').filter(Boolean);
 const project=parts[0]==='repertoire'&&parts.length===2?productions.find(p=>p.slug===parts[1]||p.legacySlug===parts[1]):null;
 const page=project?'production-details':parts.length===0?'home':parts.length===1&&mainPages.includes(parts[0])?parts[0]:'notfound';
 return {page,project,params};
}
export function href(page,slug) {
 if(page==='home') return '#/';
 if(page==='production-details') return '#/repertoire/'+slug;
 return '#/'+page;
}
export function filtered(list,params,language,localized,categories,tags) {
 const q=(params.get('q')||'').trim().normalize('NFKC').toLocaleLowerCase(language);
 return list.filter(p=>{
  const terms=[p.id,...Object.values(p.title),localized(p.summary,language),localized(categories[p.category],language),...p.tags.map(tag=>localized(tags[tag],language))];
  return (!params.get('category')||p.category===params.get('category')) &&
   (!params.get('tag')||p.tags.includes(params.get('tag'))) &&
   terms.join(' ').normalize('NFKC').toLocaleLowerCase(language).includes(q);
 });
}
