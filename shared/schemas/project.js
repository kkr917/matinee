import {validTypography} from '../design-system/type-roles.js';
import {validBuiltins} from './builtins.js';
import {validArtwork} from './artwork.js';
import {validVisual} from '../design-system/editor-controls.js';
import mobile from '../layout-config/mobile/index.js';
import desktop from '../layout-config/desktop/index.js';
import {tokens} from '../design-system/tokens.js';
export const defaults = {mobile, desktop};
export const devices = Object.keys(defaults);
export const pageNames = {home:'Home',repertoire:'Repertoire',company:'Company','audience-guide':'Audience Guide','box-office':'Box Office','production-details':'Production Details'};
export const mime = {png:'image/png',jpg:'image/jpeg',webp:'image/webp',gif:'image/gif',svg:'image/svg+xml',avif:'image/avif'};
export function emptyProject() {
 return {version:1, revision:0, name:'MATINÉE', theme:{...tokens}, assets:[], pages:Object.entries(pageNames).map(([id,name])=>({id,name,layouts:Object.fromEntries(devices.map(d=>[d,{regions:defaults[d][id],settings:{},layers:[]}]))}))};
}
const id = value => typeof value==='string' && /^[a-z0-9-]{1,80}$/.test(value);
const name = value => typeof value==='string' && value.trim().length>0 && value.length<=160;
const between = (n,min,max) => typeof n==='number' && Number.isFinite(n) && n>=min && n<=max;
const unique = list => new Set(list).size===list.length;
export function validTheme(theme) {
 return theme && Object.keys(theme).every(k=>Object.hasOwn(tokens,k)) &&
 ['paper','ink','accent','dot'].every(k=>/^#[\da-f]{6}$/i.test(theme[k])) &&
 between(theme['dot-spacing'],4,60) && between(theme['dot-size'],0,4) && between(theme['dot-opacity'],0,1) &&
 ['title-font','body-font'].every(k=>typeof theme[k]==='string' && /^[\p{L}\p{N} ,'"-]{0,120}$/u.test(theme[k]));
}
export function validate(project) {
 const fail = message => {throw new Error(message)};
 if (!project || project.version!==1 || !Number.isSafeInteger(project.revision) || project.revision<0 || !name(project.name) || !validTheme(project.theme)) fail('Invalid project metadata or design tokens.');
 if(project.typography!==undefined&&!validTypography(project.typography)) fail('Invalid typography settings.');
 if(project.visual!==undefined&&!validVisual(project.visual)) fail('Invalid website appearance settings.');
 if (!Array.isArray(project.assets) || !project.assets.every(a=>a && id(a.id) && name(a.name) && Object.hasOwn(mime,a.ext) && between(a.ratio,0.001,1000)) || !unique(project.assets.map(a=>a.id))) fail('Invalid asset registry.');
 const assets=new Set(project.assets.map(a=>a.id));
 if(project.builtins!==undefined&&!validBuiltins(project.builtins,assets)) fail('Invalid edits to existing website elements.');
 if (!Array.isArray(project.pages) || !project.pages.every(p=>p && id(p.id) && name(p.name)) || !unique(project.pages.map(p=>p.id)) || Object.keys(pageNames).some(key=>!project.pages.some(p=>p.id===key))) fail('Invalid page registry.');
 for (const page of project.pages) for (const device of devices) {
  const layout=page.layouts?.[device], regions=Object.hasOwn(defaults[device],page.id)?defaults[device][page.id]:[];
  if (!layout || !Array.isArray(layout.regions) || layout.regions.length!==regions.length || !unique(layout.regions) || layout.regions.some(r=>!regions.includes(r))) fail('Invalid region order.');
  if (!layout.settings || !Object.entries(layout.settings).every(([key,s])=>regions.includes(key) && s && between(s.space,0,160) && between(s.width,40,100) && ['start','center','end'].includes(s.align))) fail('Invalid region settings.');
  if (!Array.isArray(layout.layers) || !layout.layers.every(l=>l && id(l.id) && name(l.name) && validArtwork(l,assets) && (l.region==='page' || regions.includes(l.region)) && between(l.x,-200,200) && between(l.y,-200,200) && between(l.width,1,200) && between(l.rotation,-360,360) && typeof l.hidden==='boolean' && typeof l.locked==='boolean') || !unique(layout.layers.map(l=>l.id))) fail('Invalid decorative layer or missing asset.');
 }
 return project;
}
export const assetPath = a => `media/${a.id}.${a.ext}`;
