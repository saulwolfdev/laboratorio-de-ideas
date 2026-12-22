// Se ejecuta antes del primer render para evitar un destello del otro tema.
(() => {
  const root = document.documentElement
  const key = 'norte:tema'
  function preference() {
    try { return localStorage.getItem(key) !== 'light' }
    catch { return true }
  }
  function apply(dark) {
    root.classList.toggle('dark', dark)
    root.style.colorScheme = dark ? 'dark' : 'light'
    const button = document.querySelector('[data-theme-toggle]')
    if (button) {
      button.title = dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'
      button.setAttribute('aria-label', button.title)
    }
    document.querySelectorAll('[data-figure]').forEach(element => {
      const src = '/figuras/' + (dark ? 'oscuras/' : '') + element.dataset.figure + '.svg'
      element.setAttribute(element.tagName === 'A' ? 'href' : 'src', src)
    })
  }
  apply(preference())
  document.addEventListener('DOMContentLoaded', () => {
    apply(root.classList.contains('dark'))
    document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
      const dark = !root.classList.contains('dark')
      apply(dark)
      try { localStorage.setItem(key, dark ? 'dark' : 'light') } catch {}
    })
  })
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) apply(preference())
  })
  window.addEventListener('pageshow', event => {
    if (event.persisted) apply(preference())
  })
})()
