export const shapes={rectangle:'矩形',ellipse:'椭圆',triangle:'三角形'};
export const imageDefaults={fit:'cover',focusX:50,focusY:50,zoom:1,flipX:false,flipY:false};
export const validNumber=(value,min,max)=>typeof value==='number'&&Number.isFinite(value)&&value>=min&&value<=max;
export const validColor=value=>typeof value==='string'&&/^#[\da-f]{6}$/i.test(value);

export function validArtwork(layer,assets) {
 if(layer.plane!==undefined&&!['front','back'].includes(layer.plane)) return false;
 if(layer.opacity!==undefined&&!validNumber(layer.opacity,0,1)) return false;
 if(layer.ratio!==undefined&&!validNumber(layer.ratio,.001,1000)) return false;
 if(layer.kind==='shape') {
  return !Object.hasOwn(layer,'asset')&&Object.hasOwn(shapes,layer.shape)&&validNumber(layer.ratio,.2,5)&&
   [layer.fill,layer.stroke].every(value=>value==='none'||validColor(value))&&
   validNumber(layer.strokeWidth,0,20)&&validNumber(layer.radius,0,50);
 }
 if(layer.kind!==undefined&&layer.kind!=='image') return false;
 if(!assets.has(layer.asset)) return false;
 if(layer.image===undefined) return true;
 if(!layer.image||typeof layer.image!=='object'||Array.isArray(layer.image)) return false;
 const image={...imageDefaults,...layer.image};
 return ['cover','contain'].includes(image.fit)&&validNumber(image.focusX,0,100)&&validNumber(image.focusY,0,100)&&
  validNumber(image.zoom,1,4)&&typeof image.flipX==='boolean'&&typeof image.flipY==='boolean';
}
