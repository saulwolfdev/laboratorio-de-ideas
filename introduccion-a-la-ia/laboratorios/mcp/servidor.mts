import { createInterface } from "node:readline"
import { version, herramientas, objeto, exacto, categoria, nombre,
  abrir, buscar, type Categoria, type Ficha } from "./contrato.mts"

const datos: { grupo: Categoria; ficha: Ficha }[] = [
  { grupo: "recibos", ficha: { id: "ReceiptPanel", revision: 6,
    vigente: true, movil: false, recuperable: true,
    nota: "Para móvil consultá historial." } },
  { grupo: "recibos", ficha: { id: "ReceiptToast", revision: 4,
    vigente: true, movil: true, recuperable: false,
    nota: "Aviso temporal al registrar el pago." } },
  { grupo: "historial", ficha: { id: "ReceiptDetail", revision: 3,
    vigente: true, movil: true, recuperable: true,
    nota: "Reapertura desde historial con período y número." } }
]
const ocultar = process.argv.includes("--sin-historial")
const visible = (grupo: Categoria) => !(ocultar && grupo === "historial")
const encontrados = new Set<string>()
let fase: "inicio" | "espera" | "lista" = "inicio"
type Id = string | number
function enviar(m: unknown) {
  process.stdout.write(JSON.stringify(m) + "\n")
}
function error(id: Id | null, code: number, message: string) {
  enviar({ jsonrpc: "2.0", id, error: { code, message } })
}
function responder(id: Id, result: unknown) {
  enviar({ jsonrpc: "2.0", id, result })
}
function resultado(id: Id, valor: object) {
  responder(id, { structuredContent: valor,
    content: [{ type: "text", text: JSON.stringify(valor) }] })
}

function atender(m: unknown) {
  if (!objeto(m) || m.jsonrpc !== "2.0" || typeof m.method !== "string") {
    return error(null, -32600, "Solicitud inválida")
  }
  if (!Object.hasOwn(m, "id")) {
    if (m.method === "notifications/initialized" && fase === "espera") {
      fase = "lista"
    }
    return
  }
  const id = m.id
  if (typeof id !== "string" &&
      !(typeof id === "number" && Number.isSafeInteger(id))) {
    return error(null, -32600, "Identificador inválido")
  }
  const p = m.params
  if (m.method === "ping") return responder(id, {})
  if (m.method === "initialize" && fase === "inicio") {
    if (!objeto(p) || typeof p.protocolVersion !== "string" ||
        !objeto(p.capabilities) || !objeto(p.clientInfo) ||
        typeof p.clientInfo.name !== "string" ||
        typeof p.clientInfo.version !== "string") {
      return error(id, -32602, "Inicialización inválida")
    }
    fase = "espera"
    return responder(id, { protocolVersion: version, capabilities: { tools: {} },
      serverInfo: { name: "catalogo", version: "1.0.0" } })
  }
  if (fase !== "lista") return error(id, -32002, "Falta inicializar")
  if (m.method === "tools/list") return responder(id, { tools: herramientas })
  if (m.method !== "tools/call") return error(id, -32601, "Método desconocido")
  if (!objeto(p) || !objeto(p.arguments)) {
    return error(id, -32602, "Faltan argumentos")
  }
  const a = p.arguments
  if (p.name === buscar && exacto(a, "categoria") && categoria(a.categoria)) {
    const ids = datos.filter(d => d.grupo === a.categoria && visible(d.grupo))
      .map(d => d.ficha.id)
    for (const valor of ids) encontrados.add(valor)
    return resultado(id, { ids })
  }
  if (p.name === abrir && exacto(a, "id") && nombre(a.id)) {
    const fila = datos.find(d => d.ficha.id === a.id && visible(d.grupo))
    if (!fila || !encontrados.has(a.id)) {
      return responder(id, { isError: true,
        content: [{ type: "text", text: "Ficha no disponible en esta sesión." }] })
    }
    return resultado(id, fila.ficha)
  }
  return error(id, -32602, "Herramienta o argumentos inválidos")
}

const lineas = createInterface({ input: process.stdin, crlfDelay: Infinity })
for await (const linea of lineas) {
  let mensaje: unknown
  try { mensaje = JSON.parse(linea) }
  catch { error(null, -32700, "JSON inválido"); continue }
  atender(mensaje)
}
