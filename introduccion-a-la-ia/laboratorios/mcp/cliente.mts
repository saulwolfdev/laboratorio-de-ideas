import { spawn } from "node:child_process"
import { createInterface } from "node:readline"
import { fileURLToPath } from "node:url"
import { isDeepStrictEqual } from "node:util"
import { version, herramientas, buscar, abrir, objeto, ids, leer, apta,
  type Objeto, type Ficha } from "./contrato.mts"

const ruta = fileURLToPath(new URL("./servidor.mts", import.meta.url))
const args = ["--experimental-strip-types", ruta]
if (process.argv.includes("--sin-historial")) args.push("--sin-historial")
const cortar = process.argv.includes("--desconectar")
const hijo = spawn(process.execPath, args, {
  stdio: ["pipe", "pipe", "inherit"], env: {}, shell: false
})
const lector = createInterface({ input: hijo.stdout, crlfDelay: Infinity })
let siguiente = 0
let cerrado = false
type Pendiente = {
  resolver: (dato: unknown) => void
  rechazar: (e: Error) => void
  reloj: ReturnType<typeof setTimeout>
}
const pendientes = new Map<number, Pendiente>()
function detener(causa: string) {
  cerrado = true
  for (const p of pendientes.values()) {
    clearTimeout(p.reloj)
    p.rechazar(new Error(causa))
  }
  pendientes.clear()
  if (!hijo.stdin.writableEnded) hijo.stdin.end()
}
hijo.on("error", () => detener("inicio_fallido"))
hijo.stdin.on("error", () => detener("conexion"))
hijo.stdout.on("error", () => detener("conexion"))
lector.on("close", () => detener("conexion"))
lector.on("line", linea => {
  let m: unknown
  try { m = JSON.parse(linea) } catch { return detener("mensaje_invalido") }
  if (!objeto(m) || m.jsonrpc !== "2.0" || typeof m.id !== "number" ||
      Object.hasOwn(m, "result") === Object.hasOwn(m, "error")) {
    return detener("mensaje_invalido")
  }
  const p = pendientes.get(m.id)
  if (!p) return detener("id_inesperado")
  pendientes.delete(m.id)
  clearTimeout(p.reloj)
  if (Object.hasOwn(m, "error")) p.rechazar(new Error("error_rpc"))
  else p.resolver(m.result)
})
function enviar(m: unknown) {
  hijo.stdin.write(JSON.stringify(m) + "\n")
}
function pedir(method: string, params: Objeto): Promise<unknown> {
  if (cerrado) return Promise.reject(new Error("conexion"))
  const id = ++siguiente
  return new Promise((resolver, rechazar) => {
    const reloj = setTimeout(() => {
      if (method !== "initialize" && !hijo.stdin.writableEnded) {
        enviar({ jsonrpc: "2.0", method: "notifications/cancelled",
          params: { requestId: id, reason: "Tiempo agotado" } })
      }
      detener("tiempo")
    }, 5000)
    pendientes.set(id, { resolver, rechazar, reloj })
    if (cortar && method === "tools/call") {
      hijo.stdin.end()
      return
    }
    enviar({ jsonrpc: "2.0", id, method, params })
  })
}
async function iniciar() {
  const inicio = await pedir("initialize", {
    protocolVersion: version, capabilities: {},
    clientInfo: { name: "lumbre", version: "1.0.0" }
  })
  if (!objeto(inicio) || inicio.protocolVersion !== version ||
      !objeto(inicio.capabilities) || !objeto(inicio.capabilities.tools) ||
      !objeto(inicio.serverInfo) || inicio.serverInfo.name !== "catalogo") {
    throw new Error("incompatible")
  }
  enviar({ jsonrpc: "2.0", method: "notifications/initialized" })
  const lista = await pedir("tools/list", {})
  if (!objeto(lista) || !Array.isArray(lista.tools) ||
      Object.hasOwn(lista, "nextCursor")) throw new Error("lista_incompleta")
  const ofrecidas = lista.tools
  if (ofrecidas.length !== herramientas.length ||
      !herramientas.every(h => ofrecidas.some(t => isDeepStrictEqual(t, h)))) {
    throw new Error("contrato_distinto")
  }
}
async function llamar(name: string, argumentos: Objeto) {
  const r = await pedir("tools/call", { name, arguments: argumentos })
  if (!objeto(r) || !Array.isArray(r.content)) throw new Error("respuesta")
  if (r.isError === true) throw new Error("herramienta")
  if (Object.hasOwn(r, "isError") && r.isError !== false) {
    throw new Error("respuesta")
  }
  return r.structuredContent
}
async function recomendar(): Promise<Ficha | null> {
  for (const categoria of ["recibos", "historial"]) {
    const resultados = ids(await llamar(buscar, { categoria }))
    for (const id of resultados) {
      const f = leer(await llamar(abrir, { id }), id)
      console.log("Lectura", f.id, f.revision)
      if (apta(f)) return f
    }
  }
  return null
}
try {
  await iniciar()
  const f = await recomendar()
  console.log(f ? "Elegido " + f.id + " / " + f.revision : "Sin candidato visible")
} catch (e) {
  console.error("Interrumpido", e instanceof Error ? e.message : "desconocido")
  process.exitCode = 1
} finally {
  detener("fin")
  const limite = setTimeout(() => {
    if (hijo.exitCode === null && hijo.signalCode === null) hijo.kill()
  }, 1000)
  limite.unref()
  hijo.once("close", () => clearTimeout(limite))
}
