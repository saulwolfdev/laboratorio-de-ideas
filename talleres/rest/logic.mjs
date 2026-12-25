const tasks = []
export function route(title) {
  if (title === undefined) return [200, tasks]
  const task = { id: crypto.randomUUID(), title }
  tasks.push(task)
  return [201,task]
}
