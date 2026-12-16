const tasks = [...document.querySelectorAll('.task input')]
const key = 'norte:plan:1'
function warn(){
  document.querySelector('#notice').textContent='El almacenamiento local está deshabilitado. Las marcas duran hasta recargar.'
}
function update(){
  const done = tasks.filter(t=>t.checked).map(t=>t.value)
  document.querySelector('#total').textContent=done.length+' / '+tasks.length
  document.querySelector('#avance').value=done.length
  return done
}
try{
  const previous = JSON.parse(localStorage.getItem(key)||'[]')
  tasks.forEach(t=>t.checked=previous.includes(t.value))
}catch{warn()}
update()
tasks.forEach(task=>task.onchange=()=>{
  const done=update()
  try{localStorage.setItem(key,JSON.stringify(done))}catch{warn()}
})
