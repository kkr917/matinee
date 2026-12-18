import {assetPath} from '../../../shared/schemas/project.js';
import {imageDefaults} from '../../../shared/schemas/artwork.js';
import {esc} from './html.js';

function shapeMarkup(layer) {
 const attributes=`fill="${layer.fill}" stroke="${layer.stroke}" stroke-width="${layer.strokeWidth}" vector-effect="non-scaling-stroke"`;
 const shape={
  rectangle:`<rect x="0" y="0" width="100" height="100" rx="${layer.radius}" ${attributes}/>`,
  ellipse:`<ellipse cx="50" cy="50" rx="50" ry="50" ${attributes}/>`,
  triangle:`<polygon points="50,0 100,100 0,100" ${attributes}/>`
 }[layer.shape];
 return `<svg class="art-shape" viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">${shape}</svg>`;
}

function artworkLayer(layer,assets,base) {
 const shape=layer.kind==='shape';
 const asset=shape?null:assets.find(a=>a.id===layer.asset);
 if(!shape&&!asset) return '';
 const image={...imageDefaults,...layer.image};
 const ratio=layer.ratio??asset.ratio;
 const style=`left:${layer.x}%;top:0;margin-top:${layer.y}%;width:${layer.width}%;aspect-ratio:${ratio};opacity:${layer.opacity??1};transform:rotate(${layer.rotation}deg)`;
 const content=shape?shapeMarkup(layer):`<img class="art-image" alt="" draggable="false" src="${esc(base+assetPath(asset))}" style="object-fit:${image.fit};object-position:${image.focusX}% ${image.focusY}%;transform-origin:${image.focusX}% ${image.focusY}%;transform:scale(${image.flipX?-image.zoom:image.zoom},${image.flipY?-image.zoom:image.zoom})">`;
 return `<div class="art-layer" data-layer="${layer.id}" data-kind="${shape?'shape':'image'}" data-locked="${layer.locked}" ${layer.hidden?'hidden':''} style="${style}">${content}</div>`;
}

export function renderRegions(sections,layout,assets,base,editing) {
 const art=(key)=>['back','front'].map(plane=>{
  const layers=(layout.layers||[]).filter(l=>l.region===key&&(l.plane||'back')===plane&&(!l.hidden||editing));
  return layers.length?`<div class="artwork" data-artwork="${key}" data-plane="${plane}" aria-hidden="true">${layers.map(l=>artworkLayer(l,assets,base)).join('')}</div>`:'';
 }).join('');
 return art('page')+layout.regions.filter(r=>sections[r]).map(r=>{
  const s=layout.settings?.[r];
  const style=s?`--region-space:${s.space}px;--region-width:${s.width}%;--region-align:${s.align};--region-left:${s.align==='start'?0:'auto'};--region-right:${s.align==='end'?0:'auto'}`:'';
  return `<section class="region" data-region="${r}" style="${style}">${art(r)}<div class="region-content">${sections[r]}</div></section>`;
 }).join('');
}
