import {validColor,validNumber} from '../schemas/artwork.js';

const px=(label,initial,min,max,variable)=>({label,initial,min,max,variable,type:'number',unit:'px'});
const number=(label,initial,min,max,variable,step=1)=>({label,initial,min,max,variable,type:'number',step,unit:''});
const color=(label,initial,variable)=>({label,initial,variable,type:'color'});
const flag=(label,initial=false)=>({label,initial,type:'boolean'});
const choice=(label,initial,options)=>({label,initial,options,type:'choice'});

export const styleGroups={
 '票券打孔':{
  holeDiameter:{...px('孔径',6,1,24,'--hole-diameter'),step:0.5},
  holeGap:{...px('孔间净距',4,1,20,'--hole-gap'),step:0.5},
  holeEdge:number('孔边深浅',35,0,100,'--hole-edge'),
 },
 '票券外观':{
  ticketRatio:number('票券宽高比',1.457,1,2.5,'--edit-ticket-ratio',.001),
  ticketNotch:px('缺口大小',9,0,24,'--edit-ticket-notch'),
  ticketEdge:choice('票券轮廓','notched',{notched:'打孔凹口',square:'直角',rounded:'圆角'}),
  ticketArrow:flag('显示票券右下箭头'),
  white:color('暖白票券','#faf9f4','--edit-ticket-white'),
  lavender:color('灰紫票券','#a7a1c9','--edit-ticket-lavender'),
  dark:color('墨灰票券','#25272c','--edit-ticket-dark'),
  sage:color('浅绿票券','#e7edc5','--edit-ticket-sage'),
 },
 '剧目筛选':{
  filterSummaryLayout:choice('入口排版','row',{row:'单行',indexed:'两层编号'}),
  filterHeight:px('搜索与筛选入口高度',47,34,76,'--edit-filter-height'),
  filterText:px('搜索与入口文字大小',16,11,24,'--edit-filter-text'),
  filterMuted:color('入口文字色','#595d65','--edit-filter-muted'),
  filterStatus:color('当前筛选文字色','#4f6227','--edit-filter-status'),
  filterPanelColor:color('展开面板底色','#eae9df','--edit-filter-panel'),
  filterOpacity:number('面板底色不透明度 %',82,25,100,'--edit-filter-opacity'),
  filterOptionSize:px('面板字号',13,10,22,'--edit-filter-size'),
  filterOptionWeight:number('中间选项字重',400,300,800,'--edit-filter-weight',100),
  filterLabelWeight:number('上下标题与操作字重',600,300,800,'--edit-filter-label-weight',100),
  filterRow:px('面板选项行高',40,28,60,'--edit-filter-row'),
  filterLine:number('分隔线浓度 %',25,0,80,'--edit-filter-line'),
  filterSelected:color('选中底色','#a7a1c9','--edit-filter-selected'),
  filterDoneBackground:color('确认按钮底色','#25272c','--edit-filter-done-bg'),
  filterDoneText:color('确认按钮文字色','#faf9f4','--edit-filter-done-text'),
  filterDoneArrow:color('确认箭头颜色','#c7d978','--edit-filter-done-arrow'),
  filterCheck:flag('显示选项勾号',true),
 },
 '语言菜单':{
  languageWidth:px('菜单宽度',100,70,170,'--edit-language-width'),
  languageHeight:px('菜单行高',34,26,56,'--edit-language-height'),
  languageSize:px('菜单字号',13,10,22,'--edit-language-size'),
  languageBackground:color('菜单底色','#eae9df','--edit-language-background'),
  languageMark:color('当前语言标线','#25272c','--edit-language-mark'),
 },
 'Mobile 间距、字号和导航':{
  mobileGutter:px('页面左右留白',27,16,44,'--edit-mobile-gutter'),
  heroSize:px('Hero 主标题',54,30,90,'--edit-hero-size'),
  bodySize:px('Hero 介绍字号',14,11,24,'--edit-body-size'),
  repertoireSize:px('Repertoire 标题',29,20,48,'--edit-repertoire-size'),
  ticketTitleSize:px('票券标题字号',29,18,52,'--edit-ticket-title'),
  navSize:px('底栏文字字号',11,9,20,'--edit-nav-size'),
  navHeight:px('底栏高度',62,44,90,'--edit-nav-height'),
  navColor:color('底栏颜色','#25272c','--edit-nav-color'),
  navActive:color('底栏选中色','#c7d978','--edit-nav-active'),
  mobileHome:flag('Mobile 导航显示 Home'),
  desktopHome:flag('Desktop 导航显示 Home'),
 }
};

export const visualFields=Object.assign({},...Object.values(styleGroups));
export const palette={white:'暖白',lavender:'灰紫',dark:'墨灰',sage:'浅绿'};
export const copyFields={
 mobileSearch:'搜索提示',filterBrowse:'单行入口标题',filterAll:'单行默认状态',filterIndexTitle:'两层入口标题',filterIndexAll:'两层默认状态',
 mobileFilterGenre:'Mobile 类别标题',mobileFilterKeywords:'Mobile 标签标题',
 mobileFilterReset:'Mobile 重置按钮',mobileFilterView:'Mobile 确认按钮',
 category:'Desktop 类别标题',tag:'Desktop 标签标题',filterDone:'Desktop 确认按钮'
};
export const copyLocales={en:'English','zh-CN':'简体中文',ja:'日本語'};
export const emptyVisual=()=>({style:{},copy:{},tickets:{order:[],hidden:[],tones:{}}});

function record(value){return value&&typeof value==='object'&&!Array.isArray(value);}
function validField(key,value){
 if(!Object.hasOwn(visualFields,key)) return false;
 const field=visualFields[key];
 if(field.type==='boolean') return typeof value==='boolean';
 if(field.type==='choice') return Object.hasOwn(field.options,value);
 if(field.type==='color') return validColor(value);
 return validNumber(value,field.min,field.max);
}
export function validVisual(visual) {
 if(!record(visual)||!record(visual.style)||!record(visual.copy)||!record(visual.tickets)) return false;
 const {style,copy,tickets}=visual;
 const slug=value=>typeof value==='string'&&/^[a-z0-9-]{1,80}$/.test(value);
 const slugs=items=>Array.isArray(items)&&items.length<=500&&items.every(slug)&&new Set(items).size===items.length;
 return Object.entries(style).every(([key,value])=>validField(key,value))&&
  Object.entries(copy).every(([locale,items])=>Object.hasOwn(copyLocales,locale)&&record(items)&&Object.entries(items).every(([key,value])=>Object.hasOwn(copyFields,key)&&typeof value==='string'&&value.trim()&&value.length<=120))&&
  slugs(tickets.order)&&slugs(tickets.hidden)&&record(tickets.tones)&&Object.entries(tickets.tones).every(([key,value])=>slug(key)&&Object.hasOwn(palette,value));
}
export function visualStyle(styles) {
 return Object.entries(styles||{}).flatMap(([key,value])=>{
  const field=visualFields[key];
  return field?.variable&&validField(key,value)?[`${field.variable}:${value}${field.unit||''}`]:[];
 }).join(';');
}
export function orderedProductions(productions,tickets,{includeHidden=false}={}) {
 if(!tickets) return productions;
 const aliases=new Map(productions.filter(p=>p.legacySlug).map(p=>[p.legacySlug,p.slug]));
 const resolve=slug=>aliases.get(slug)||slug;
 tickets={order:tickets.order.map(resolve),hidden:tickets.hidden.map(resolve),
  tones:Object.fromEntries(Object.entries(tickets.tones).map(([slug,tone])=>[resolve(slug),tone]))};
 const positions=new Map(tickets.order.map((slug,index)=>[slug,index]));
 return productions.filter(p=>includeHidden||!tickets.hidden.includes(p.slug))
  .map(p=>tickets.tones[p.slug]?{...p,tone:tickets.tones[p.slug]}:p)
  .sort((a,b)=>(positions.get(a.slug)??positions.size)-(positions.get(b.slug)??positions.size));
}
