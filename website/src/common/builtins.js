import {assetPath} from '../../../shared/schemas/project.js';

const textSelectors='h1,h2,h3,h4,p,span,strong,small,li,summary,a,button,legend,label,figcaption';
const graphics='img,svg,.barcode,.print-mark,.session>i,.disclosure-chevron';
const roots='header,main,footer,.bottom-nav';
const skip='[data-filter-summary],.programme-count,[data-grip],.visually-hidden,.fallback';
const slug=(value)=>value.toLowerCase().replace(/[^a-z0-9_-]+/g,'-');
export function directText(node) {
 return [...node.childNodes].find(child=>child.nodeType===3&&child.nodeValue.trim());
}
export function builtinText(node) {
 return node.matches('input')?node.placeholder:(directText(node)?.nodeValue.trim()||'');
}
function address(node,anchor) {
 const steps=[];
 for(let current=node;current!==anchor;current=current.parentElement) {
  const tag=current.tagName.toLowerCase();
  const siblings=[...current.parentElement.children].filter(el=>el.tagName===current.tagName&&!el.matches('.artwork'));
  steps.unshift(tag+'-'+siblings.indexOf(current));
 }
 return steps.join('/');
}

function editKey(node,c) {
 const ticket=node.closest('[data-ticket]');
 const region=node.closest('[data-region]');
 const root=node.closest(roots);
 const navLink=node.closest('nav a[href]');
 if(navLink) return c.device+':nav:'+slug(navLink.getAttribute('href'))+'/'+address(node,navLink);
 if(ticket) return c.device+':ticket:'+slug(ticket.dataset.ticket)+'/'+address(node,ticket);
 if(region) return c.device+':'+(c.project?'production-'+slug(c.project.slug):c.layoutPage)+':'+slug(region.dataset.region)+'/'+address(node,region);
 return c.device+':site:'+slug(root.className||root.tagName)+'/'+address(node,root);
}

export function applyBuiltins(root,c,project,base,editing) {
 if(!editing&&!project?.builtins) return;
 for(const node of root.querySelectorAll(`:is(${roots}) :is(${textSelectors},${graphics},input[placeholder])`)) {
  if(node.closest('.artwork')||node.matches(skip)||node.closest('.programme-count')) continue;
  if(node.closest('svg')&&node.tagName.toLowerCase()!=='svg') continue;
  const graphic=node.matches(graphics);
  if(!graphic&&!builtinText(node)) continue;
  const key=editKey(node,c);
  if(editing) {
   node.dataset.builtin=key;
   node.dataset.builtinType=graphic?'graphic':'text';
  }
  const edit=project?.builtins?.[key];
  if(!edit) continue;
  if(!graphic&&typeof edit.text?.[c.lang]==='string') {
   const text=edit.text[c.lang];
   if(node.matches('input')){
    if(node.getAttribute('aria-label')===node.placeholder) node.setAttribute('aria-label',text);
    node.placeholder=text;
   } else if(directText(node)) {
    const original=directText(node);
    original.nodeValue=original.nodeValue.replace(/\S[\s\S]*\S|\S/,()=>text);
   }
  }
  if(node.matches('img')&&edit.asset) {
   const asset=project.assets.find(item=>item.id===edit.asset);
   if(asset) node.src=base+assetPath(asset);
  }
  if(edit.color) node.style.color=edit.color;
  if(edit.fontSize!==undefined) node.style.fontSize=edit.fontSize+'px';
  if(edit.weight!==undefined) node.style.fontWeight=edit.weight;
  if(edit.tracking!==undefined) node.style.letterSpacing=edit.tracking+'px';
  if(edit.width!==undefined) node.style.width=edit.width+'px';
  if(edit.opacity!==undefined) node.style.opacity=edit.opacity/100;
  if((edit.x!==undefined||edit.y!==undefined||edit.rotation!==undefined)&&getComputedStyle(node).display==='inline') node.style.display='inline-block';
  if(edit.x!==undefined||edit.y!==undefined) node.style.translate=`${edit.x||0}px ${edit.y||0}px`;
  if(edit.rotation!==undefined) node.style.rotate=edit.rotation+'deg';
 }
}
