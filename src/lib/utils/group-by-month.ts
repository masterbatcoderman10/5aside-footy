export interface MonthGroup<T> {
  key: string
  label: string
  items: T[]
}

export function groupByMonth<T extends { date: Date }>(items: T[]): MonthGroup<T>[] {
  const formatter = new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  })

  const sortedItems = [...items].sort((a, b) => b.date.getTime() - a.date.getTime())
  const groups = new Map<string, MonthGroup<T>>()

  sortedItems.forEach((item) => {
    const year = item.date.getFullYear()
    const month = item.date.getMonth()
    const key = `${year}-${month}`

    if (!groups.has(key)) {
      const label = formatter.format(new Date(year, month, 1))
      groups.set(key, { key, label, items: [] })
    }

    groups.get(key)?.items.push(item)
  })

  return Array.from(groups.values())
}
