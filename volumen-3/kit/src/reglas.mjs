export function leer(p) {
  if(!p || typeof p!=='object'||Array.isArray(p)||Object.keys(p).length!==1 ||
    !Object.hasOwn(p,'variante') || !['compacta','amplia'].includes(p.variante))
    throw Error('Se esperaba una variante conocida sin propiedades adicionales.')
  return p.variante
}
export const sumar = (n,stock)=> n<stock ? n+1 : n
