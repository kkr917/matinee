import {validColor,validNumber} from './artwork.js';

export const builtinFields = {
 fontSize:{label:'字号', min:8,max:180,step:1},
 weight:{label:'字重',min:100,max:900,step:100},
 tracking:{label:'字距',min:-10,max:30,step:.25},
 width:{label:'图案宽度',min:8,max:1400,step:1},
 rotation:{label:'旋转角度',min:-360,max:360,step:1},
 opacity:{label:'不透明度 %',min:0,max:100,step:1},
 x:{label:'水平偏移',min:-400,max:400,step:1},
 y:{label:'垂直偏移',min:-400,max:400,step:1},
};
export const builtinLanguages=['en','zh-CN','ja'];
const object=value=>value&&typeof value==='object'&&!Array.isArray(value);

export function validBuiltins(value,assets) {
 if(!object(value)||Object.keys(value).length>2500) return false;
 return Object.entries(value).every(([id,edit])=>/^(mobile|desktop):[a-z0-9:_/-]{1,240}$/.test(id)&&object(edit)&&
  Object.entries(edit).every(([key,v])=>{
   if(key==='text') return object(v)&&Object.entries(v).every(([lang,text])=>builtinLanguages.includes(lang)&&typeof text==='string'&&text.length<=3000);
   if(key==='asset') return assets.has(v);
   if(key==='color') return validColor(v);
   const field=builtinFields[key];
   return Object.hasOwn(builtinFields,key)&&validNumber(v,field.min,field.max);
  }));
}
