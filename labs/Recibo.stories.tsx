import {Recibo} from './Recibo'
export default {title:'Tesorería/Recibo',component:Recibo,args:{abrir:()=>{},reintentar:()=>{}}}
const pago={id:'F-042',importe:28500,concepto:'Cuota de abril',estado:'verificado'}
export const Verificado={args:{vista:{tipo:'dato',pago}}}
export const Pendiente={args:{vista:{tipo:'dato',pago:{...pago,estado:'pendiente'}}}}
export const Largo={args:{vista:{tipo:'dato',pago:{...pago,concepto:'Aporte extraordinario para la organización de la actividad anual de todas las filiales'}}}}
export const Carga={args:{vista:{tipo:'carga'}}}
export const ErrorDeRed={args:{vista:{tipo:'error'}}}
export const Vacio={args:{vista:{tipo:'vacio'}}}
