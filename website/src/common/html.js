export const esc = value => String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
export function safeLink(value) {
 if (typeof value!=='string' || !value.trim()) return '';
 try {
  const resolved=new URL(value,document.baseURI);
  return ['https:','http:','mailto:'].includes(resolved.protocol)?esc(resolved.href):'';
 } catch {return '';}
}
export function localized(value,language) {
 return typeof value==='string'?value:(value?.[language]||value?.en||'');
}
