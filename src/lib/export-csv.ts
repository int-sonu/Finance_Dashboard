import type { Transaction } from "@/types"

export function transactionsToCsv(rows: Transaction[]): string {
  const header = ["date", "amount", "category", "type", "description"]
  const lines = [
    header.join(","),
    ...rows.map((t) =>
      [
        t.date,
        String(t.amount),
        escapeCsv(t.category),
        t.type,
        escapeCsv(t.description),
      ].join(",")
    ),
  ]
  return lines.join("\n")
}

function escapeCsv(value: string): string {
  if (/[",\n]/.test(value)) {
    return `"${value.replaceAll('"', '""')}"`
  }
  return value
}

export function downloadTextFile(filename: string, content: string): void {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8" })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
