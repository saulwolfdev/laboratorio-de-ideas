export type Propuesta = { componente: 'Producto'; variante: 'compacta' | 'amplia' };

export function validar(texto: string): Propuesta {
  const p: unknown = JSON.parse(texto);
  if (!p || typeof p !== 'object' || Array.isArray(p) ||
      !('componente' in p) || p.componente !== 'Producto')
    throw Error('Usá el componente Producto.');
  if (!('variante' in p) || (p.variante !== 'compacta' && p.variante !== 'amplia'))
    throw Error('La variante debe ser compacta o amplia.');
  const extras = Object.keys(p).filter(k => !['componente','variante'].includes(k));
  if (extras.length) throw Error('Campos fuera del contrato: ' + extras.join(', '));
  return {componente: p.componente, variante: p.variante};
}

export function agregar(cantidad: number, stock: number) {
  return cantidad < stock ? cantidad + 1 : cantidad;
}
