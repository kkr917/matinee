export const tokens = {
 paper:'#eae9df', ink:'#25272c', accent:'#a7a1c9', dot:'#50545f',
 'dot-spacing':13, 'dot-size':1, 'dot-opacity':0.48, 'title-font':'', 'body-font':''
};
export const widths = {mobile:390, desktop:1440};
export const breakpoint = '(min-width: 760px)';
export function themeStyle(theme) {
 const values = {...tokens,...theme};
 const units = {'dot-spacing':'px','dot-size':'px','dot-opacity':''};
 return Object.entries(values).filter(([,v])=>v !== '').map(([k,v])=>`--${k}:${v}${units[k]??''}`).join(';');
}
