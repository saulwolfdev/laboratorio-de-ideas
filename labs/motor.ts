export const base={
 tipo:'acceso',titulo:'Ingresá a tu cuenta',detalle:'Usá el correo con el que te registraste.',accion:'Iniciar sesión',
 variante:'default',escala:'base4',icono:false,ancho:420,radio:8,campo:56,alto:48,tituloPx:19,textoPx:15
}
export type Ficha=typeof base
export const tipos=['acceso','boton','tarjeta']
export const variantes=['default','outline','secondary','ghost']
export const limites={ancho:[240,960],radio:[0,48],campo:[44,88],alto:[44,88],tituloPx:[16,44],textoPx:[14,24]}
export function validarFicha(d:unknown):Ficha{
 if(!d||typeof d!=='object'||Object.keys(d).length!==Object.keys(base).length)throw Error('Revisá las claves de la ficha.')
 const f=d as Ficha
 for(const k of Object.keys(base) as (keyof Ficha)[]){
  const x=f[k]
  if(typeof x!==typeof base[k]||typeof x==='string'&&(!x.trim()||x.length>200))throw Error('Revisá '+k)
  if(typeof x==='number'){
   const [a,b]=limites[k as keyof typeof limites]
   if(!Number.isInteger(x)||x<a||x>b)throw Error(k+' debe estar entre '+a+' y '+b)
  }
 }
 if(!tipos.includes(f.tipo)||!variantes.includes(f.variante)||!['base4','fibonacci'].includes(f.escala))throw Error('Tipo, variante o escala desconocida.')
 return f
}
export function interpretar(p:string,actual:Ficha){
 const f={...actual}
 const s=p.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 if(/acceso|login|autenticacion|iniciar sesion/.test(s))Object.assign(f,{tipo:'acceso',titulo:base.titulo,detalle:base.detalle,accion:base.accion})
 else if(/tarjeta|card/.test(s))Object.assign(f,{tipo:'tarjeta',titulo:'Habitación doble',detalle:'Desayuno incluido · Cancelación flexible',accion:'Ver disponibilidad'})
 else if(/boton|button/.test(s))Object.assign(f,{tipo:'boton',accion:'Continuar'})
 else throw Error('Indicá acceso, botón o tarjeta. Para otra pieza usá el prompt del agente y reemplazá la ficha de ejemplo.')
 if(s.includes('fibonacci'))f.escala='fibonacci'
 if(/base 4|base cuatro|reticula/.test(s))f.escala='base4'
 if(/secundari|secondary/.test(s))f.variante='secondary'
 if(/primari|principal|relleno/.test(s))f.variante='default'
 if(/outline|contorno/.test(s))f.variante='outline'
 if(/ghost|fantasma/.test(s))f.variante='ghost'
 if(/con icono|con flecha/.test(s))f.icono=true
 if(/sin icono|sin flecha/.test(s))f.icono=false
 for(const [clave,k] of Object.entries({ancho:'ancho',radio:'radio',campo:'campo',alto:'alto',titular:'tituloPx',texto:'textoPx'})){
  const v=s.match(new RegExp('\\b'+clave+'(?: de)?[ :]+([0-9]+)'))
  if(v)Object.assign(f,{[k]:Number(v[1])})
 }
 for(const [clave,k] of Object.entries({'t[ií]tulo':'titulo','detalle':'detalle','acci[oó]n':'accion'})){
  const v=p.match(new RegExp(clave+'[ :]+["“«]([^"”»]+)["”»]','i'))
  if(v)Object.assign(f,{[k]:v[1]})
 }
 return validarFicha(f)
}
export function ritmo(f:Ficha){return f.escala==='fibonacci'?[5,8,13,21,34]:[4,8,12,24,32]}
export function generar(f:Ficha){
 validarFicha(f)
 const login=f.tipo==='acceso',solo=f.tipo==='boton'
 const [micro,icono,separacion,gap,pad]=ritmo(f)
 const nombre=login?'Acceso':solo?'Accion':'Tarjeta'
 const literal=(s:string)=>'{'+JSON.stringify(s)+'}'
 const boton='<Button type="'+(login?'submit':'button')+'" '+(login?'':'onClick={onAction} ')+'variant="'+f.variante+'" disabled={busy} aria-busy={busy} style={{width:"100%",height:"auto",minHeight:'+f.alto+',borderRadius:'+f.radio+',gap:'+icono+',paddingBlock:'+micro+',fontSize:'+f.textoPx+',lineHeight:1.6,fontWeight:700,whiteSpace:"normal",overflowWrap:"anywhere"}}>{busy ? "Procesando…" : '+JSON.stringify(f.accion)+'}'+(f.icono?'<span aria-hidden="true">→</span>':'')+'</Button>'
 const campos=login?`<div style={{display:"grid",gap:${icono}}}>
        <Label htmlFor={id+"-mail"}>Correo electrónico</Label>
        <Input id={id+"-mail"} type="email" name="email" autoComplete="username" required style={field}/>
      </div>
      <div style={{display:"grid",gap:${icono}}}>
        <Label htmlFor={id+"-pass"}>Contraseña</Label>
        <Input id={id+"-pass"} name="password" type="password" autoComplete="current-password" required style={field}/>
      </div>`:''
 const cuerpo=solo?boton:`<Card style={{padding:"clamp(16px,5vw,${pad}px)",gap:${gap},borderRadius:${f.radio}}}>
      <div style={{display:"grid",gap:${separacion}}}>
        <h2 style={{fontSize:${f.tituloPx},fontWeight:700,lineHeight:1.5}}>${literal(f.titulo)}</h2>
        <p className="text-muted-foreground" style={{fontSize:14,lineHeight:"22px"}}>${literal(f.detalle)}</p>
      </div>
      ${campos}
      ${boton}
    </Card>`
 const code=`"use client"
import { Button } from "@/components/ui/button"
${solo?'':'import { Card } from "@/components/ui/card"'}
${login?`import { useId } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"`:''}

type Props = { busy?: boolean; error?: string; onAction: (${login?'datos: FormData':''}) => void }
export function ${nombre}({busy=false,error,onAction}: Props) {
  ${login?`const id = useId()
  const field = {minHeight:${f.campo},borderRadius:${f.radio},fontSize:Math.max(16,${f.textoPx}),lineHeight:1.5}`:''}
  return <${login?'form onSubmit={e=>{e.preventDefault();if(!busy)onAction(new FormData(e.currentTarget))}}':'div'} style={{width:"100%",maxWidth:${f.ancho},overflowWrap:"anywhere"}}>
    ${cuerpo}
    <div role="alert" className="text-destructive">{error}</div>
  </${login?'form':'div'}>
}
`
 const stories=`import { ${nombre} } from "./${nombre}"
export default {title:"Sistema/${nombre}",component:${nombre},args:{onAction:()=>{}}}
export const Normal={}
export const EnCurso={args:{busy:true}}
export const ErrorVisible={args:{error:"No pudimos completar la operación. Probá otra vez."}}
`
 return {nombre,code,stories}
}
