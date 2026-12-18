import {validNumber} from '../schemas/artwork.js';

export const typeRoles = {
 display:{name:'展示标题',usage:'首页开场',sample:'Theatre of one.',default:'衬线 · 45–66px（Mobile 英文）'},
 page:{name:'页面标题',usage:'Company、Audience Guide、Box Office',sample:'Audience Guide',default:'无衬线 · 32–42px（Mobile）'},
 production:{name:'剧目详情标题',usage:'独立剧目页的主标题',sample:'Encore Mate',default:'衬线 · 40–46px（Mobile）'},
 section:{name:'目录章节',usage:'Repertoire 标题',sample:'Repertoire',default:'无衬线 · 28–34px（Mobile）'},
 subheading:{name:'小节标题',usage:'Synopsis、Credits 等内容区标题',sample:'Synopsis',default:'无衬线 · 22px'},
 ticket:{name:'票券剧目名',usage:'手机票券的主要标题',sample:'The Hidden Game',default:'衬线 · 29–50px'},
 body:{name:'正文',usage:'详情介绍、FAQ、页面说明',sample:'An independent theatre company.',default:'无衬线 · 16px'},
 compact:{name:'短正文',usage:'首页介绍、桌面节目单链接',sample:'An independent company.',default:'无衬线 · 14px'},
 control:{name:'搜索与筛选',usage:'搜索框、筛选入口、面板操作',sample:'Browse the programme',default:'无衬线 · 13–16px（Mobile）'},
 caption:{name:'辅助文字',usage:'票券说明、图片说明、语言按钮',sample:'Digital / Archive',default:'无衬线 · 13px'},
 navigation:{name:'导航',usage:'Mobile 底栏、Desktop 主导航',sample:'Repertoire',default:'无衬线 · 10–12px（Mobile）'},
 index:{name:'等宽索引',usage:'季次、票号、栏目编号、筛选列标题',sample:'01 / PROGRAMME INDEX',default:'等宽 · 11px'},
 micro:{name:'印刷小字',usage:'图案编号、条码辅助字、页眉副标识',sample:'FIG. 001',default:'等宽 · 9px'},
 figure:{name:'信息数字',usage:'演出季编号和剧目数量',sample:'04',default:'衬线 / 等宽 · 36–40px（Mobile）'},
 brand:{name:'品牌字标',usage:'页眉的 MATINÉE',sample:'MATINÉE',default:'无衬线 · 30px（Mobile）'}
};

export const typeScopes={all:'两端共用',mobile:'仅 Mobile',desktop:'仅 Desktop'};
export const typeFamilies={sans:'无衬线',serif:'衬线',mono:'等宽',brand:'品牌字标字体'};
const familyValues={sans:'var(--body-font,var(--sans))',serif:'var(--title-font,var(--serif))',mono:'var(--mono)',brand:'var(--brand-face)'};
export const typeParameters={
 size:{label:'字号',min:8,max:144,step:.5,unit:'px'},
 weight:{label:'字重',min:100,max:900,step:100,unit:''},
 leading:{label:'行高倍率',min:.8,max:2.6,step:.01,unit:''},
 tracking:{label:'字距',min:-.15,max:.35,step:.005,unit:'em'}
};
const record=value=>value&&typeof value==='object'&&!Array.isArray(value);

export function validTypography(settings) {
 return record(settings)&&Object.entries(settings).every(([scope,roles])=>Object.hasOwn(typeScopes,scope)&&record(roles)&&
  Object.entries(roles).every(([role,values])=>Object.hasOwn(typeRoles,role)&&record(values)&&
   Object.entries(values).every(([key,value])=>{
    if(key==='family') return typeof value==='string'&&Object.hasOwn(typeFamilies,value);
    const field=typeParameters[key];
    return Object.hasOwn(typeParameters,key)&&validNumber(value,field.min,field.max);
   })));
}

export function typeOverrides(settings,device) {
 if(!settings||!validTypography(settings)) return '';
 return Object.keys(typeRoles).flatMap(role=>{
  const values={...settings.all?.[role],...settings[device]?.[role]};
  return Object.entries(values).map(([key,value])=>
   `--role-${role}-${key}:${key==='family'?familyValues[value]:value+typeParameters[key].unit}`);
 }).join(';');
}
