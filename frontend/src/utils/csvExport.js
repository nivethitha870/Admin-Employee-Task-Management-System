export function exportTasksToCsv(tasks = []) {
  const headers = ['Title', 'Priority', 'Status', 'Progress', 'Deadline']
  const lines = tasks.map((t) => [
    t.title,
    t.priority,
    t.status,
    String(t.progress),
    new Date(t.deadline).toISOString(),
  ])

  const csv = [headers, ...lines]
    .map((row) =>
      row
        .map((cell) => {
          const s = String(cell ?? '')
          const escaped = s.replaceAll('"', '""')
          return `"${escaped}"`
        })
        .join(',')
    )
    .join('\n')

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `tasks-${new Date().toISOString().slice(0, 10)}.csv`
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

