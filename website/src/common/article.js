import {esc,localized,safeLink} from './html.js';
import {tags} from '../../../shared/content/site.js';

export function article({project:p,lang,t}){
 const c=p.story, text=v=>esc(localized(v,lang));
 const label=(zh,en,ja)=>text({'zh-CN':zh,en,ja});
 const row=(k,v)=>v?'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>':'';
 let n=0;
 function block(f){
  const title=text(f.text);
  switch(f.kind){
   case 'heading':return '<h2>'+title+'</h2>';
   case 'paragraph':return '<p>'+title+'</p>';
   case 'website':return '<a class="visit" target="_blank" rel="noopener noreferrer" href="'+safeLink(f.url)+'">'+label('打开互动原型','Explore the prototype','プロトタイプを開く')+' ↗</a>';
   case 'sequence':return '<h3>'+title+'</h3><ol>'+f.steps.map(s=>'<li>'+text(s)+'</li>').join('')+'</ol>';
   case 'palette':return '<h3>'+esc(t.palette)+'</h3><div class="swatches">'+c.palette.map(hex=>'<span><i style="background:'+esc(hex)+'"></i>'+esc(hex)+'</span>').join('')+'</div>';
  }
  const caption=text(f.caption), images=f.imgs||[f.src];
  n++;
  return '<figure><div class="plates" style="--cols:'+images.length+'">'+images.map((src,i)=>'<a href="'+safeLink(src)+'" target="_blank" rel="noopener"><img loading="'+(n===1?'eager':'lazy')+'" src="'+safeLink(src)+'" alt="'+caption+' '+(i+1)+'"></a>').join('')+'</div><figcaption>'+caption+'<b>FIG. '+String(n).padStart(2,'0')+'</b></figcaption></figure>';
 }
 const lead=['full','screens'].includes(c.figures[0]?.kind);
 return '<article class="case-story"><div class="deck">'+text(p.subtitle)+'</div><div class="chips">'+p.tags.map(k=>'<span>'+text(tags[k])+'</span>').join('')+'</div>'+
 (lead?block(c.figures[0]):'')+(c.overview||[]).map(v=>'<p>'+text(v)+'</p>').join('')+
 '<dl>'+row(esc(t.caseType),text(c.type))+row(text(c.disciplineLabel)||label('设计范围','Design scope','制作範囲'),text(c.discipline))+row(label('我的职责','My role','担当'),text(c.scope).split('\n').join('<br>'))+'</dl>'+
 c.figures.slice(lead?1:0).map(block).join('')+'</article>';
}
