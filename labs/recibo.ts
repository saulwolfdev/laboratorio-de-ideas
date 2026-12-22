export type Pago={id:string; concepto:string; importe:number; estado:'verificado'|'pendiente'}
export type Vista={tipo:'carga'|'error'|'vacio'}|{tipo:'dato';pago:Pago}
export function validar(x:unknown):Vista{
 if(x===null)return {tipo:'vacio'}
 if(typeof x!=='object'||!('id' in x)||typeof x.id!=='string'||!x.id.trim()
    ||!('concepto'in x)||typeof x.concepto!=='string'||!x.concepto.trim()
    ||!('importe'in x)||typeof x.importe!=='number'||!Number.isSafeInteger(x.importe)||x.importe<=0
    ||!('estado'in x)||(x.estado!=='pendiente'&&x.estado!=='verificado'))throw Error('Respuesta inválida')
 return {tipo:'dato',pago:{id:x.id,concepto:x.concepto,importe:x.importe,estado:x.estado}}
}
export function habilitado(v:Vista){return v.tipo==='dato'&&v.pago.estado==='verificado'}
