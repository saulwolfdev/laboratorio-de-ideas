import {validar,referencia as base} from "./contrato.ts"
import assert from "node:assert/strict"
import {readFileSync} from "node:fs"
const aceptar=p=>validar(JSON.stringify(p)).propuesta
assert(aceptar(base))
assert(aceptar({...base,accion:"Buscar",etiqueta:"Escribí el apellido"}))
for(const p of [null,[],{...base,version:"vieja"},{...base,piezas:[...base.piezas,"BotonIA"]},
 {...base,estados:base.estados.filter(x=>x!=="error")},{...base,tokens:{...base.tokens,accion:"#fff"}},
 {...base,etiqueta:"Usuario"},{...base,accion:"Ver"},{...base,script:"externo"},{...base,piezas:base.piezas.slice().reverse()}])assert(!aceptar(p))
assert(validar("mal formado").errores.length)
console.log("13 pruebas de contrato superadas")
if(process.argv[2]){
 const {errores}=validar(readFileSync(process.argv[2],"utf8"))
 if(errores.length){console.error(errores.join("\n"));process.exitCode=1}
 else console.log("Contrato válido. Falta revisión de uso y accesibilidad.")
}
