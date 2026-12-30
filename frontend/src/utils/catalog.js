export function normalizeSearch(value) {
  return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}

export function filterCatalog(items, category, query) {
  const term = normalizeSearch(query.trim())
  return items.filter(item =>
    (!category || item.name === category) &&
    normalizeSearch([item.name, ...item.skills].join(' ')).includes(term),
  )
}
