import { useMemo, useState } from "react"
import { Download, Pencil, Plus, Search, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { downloadTextFile, transactionsToCsv } from "@/lib/export-csv"
import { formatCurrency, formatDate } from "@/lib/format"
import { useFinanceStore } from "@/stores/finance-store"
import { useIsAdmin } from "@/stores/auth-store"
import type { Transaction } from "@/types"
import { TRANSACTION_CATEGORIES } from "@/types"
import { TransactionDialog } from "@/components/dashboard/TransactionDialog"
import { cn } from "@/lib/utils"

export function TransactionsPanel() {
  const isAdmin = useIsAdmin()
  const transactions = useFinanceStore((s) => s.transactions)
  const search = useFinanceStore((s) => s.search)
  const setSearch = useFinanceStore((s) => s.setSearch)
  const categoryFilter = useFinanceStore((s) => s.categoryFilter)
  const setCategoryFilter = useFinanceStore((s) => s.setCategoryFilter)
  const typeFilter = useFinanceStore((s) => s.typeFilter)
  const setTypeFilter = useFinanceStore((s) => s.setTypeFilter)
  const sortKey = useFinanceStore((s) => s.sortKey)
  const sortDir = useFinanceStore((s) => s.sortDir)
  const toggleSort = useFinanceStore((s) => s.toggleSort)
  const deleteTransaction = useFinanceStore((s) => s.deleteTransaction)
  const resetToSampleData = useFinanceStore((s) => s.resetToSampleData)

  const [dialogOpen, setDialogOpen] = useState(false)
  const [dialogMode, setDialogMode] = useState<"create" | "edit">("create")
  const [editing, setEditing] = useState<Transaction | null>(null)

  const filtered = useMemo(() => {
    let rows = [...transactions]
    const q = search.trim().toLowerCase()
    if (q) {
      rows = rows.filter(
        (t) =>
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      )
    }
    if (categoryFilter !== "all") {
      rows = rows.filter((t) => t.category === categoryFilter)
    }
    if (typeFilter !== "all") {
      rows = rows.filter((t) => t.type === typeFilter)
    }
    rows.sort((a, b) => {
      const dir = sortDir === "asc" ? 1 : -1
      if (sortKey === "amount") {
        return (a.amount - b.amount) * dir
      }
      return (new Date(a.date).getTime() - new Date(b.date).getTime()) * dir
    })
    return rows
  }, [
    transactions,
    search,
    categoryFilter,
    typeFilter,
    sortKey,
    sortDir,
  ])

  function exportCsv() {
    const csv = transactionsToCsv(filtered)
    downloadTextFile("transactions.csv", csv)
    toast.success("CSV downloaded.")
  }

  function openCreate() {
    setDialogMode("create")
    setEditing(null)
    setDialogOpen(true)
  }

  function openEdit(t: Transaction) {
    setDialogMode("edit")
    setEditing(t)
    setDialogOpen(true)
  }

  function handleDelete(t: Transaction) {
    if (!window.confirm(`Delete “${t.description}”?`)) return
    deleteTransaction(t.id)
    toast.success("Transaction removed.")
  }

  return (
    <>
      <Card className="shadow-sm">
        <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <CardTitle className="text-base">Transactions</CardTitle>
            <p className="text-muted-foreground text-sm">
              Filter and sort your activity.{" "}
              {isAdmin ? "You can add or edit rows." : "View-only mode."}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={exportCsv}>
              <Download className="size-3.5" />
              Export CSV
            </Button>
            {isAdmin && (
              <Button size="sm" onClick={openCreate}>
                <Plus className="size-3.5" />
                Add
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-end">
            <div className="min-w-[200px] flex-1 space-y-2">
              <label className="text-muted-foreground text-xs font-medium" htmlFor="search-tx">
                Search
              </label>
              <div className="relative">
                <Search className="text-muted-foreground absolute top-1/2 left-2.5 size-4 -translate-y-1/2" />
                <Input
                  id="search-tx"
                  className="pl-9"
                  placeholder="Description or category…"
                  value={search}
                  onChange={(ev) => setSearch(ev.target.value)}
                />
              </div>
            </div>
            <div className="space-y-2">
              <span className="text-muted-foreground text-xs font-medium">Category</span>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All categories</SelectItem>
                  {TRANSACTION_CATEGORIES.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <span className="text-muted-foreground text-xs font-medium">Type</span>
              <Select
                value={typeFilter}
                onValueChange={(v) => {
                  if (v === "all" || v === "income" || v === "expense") {
                    setTypeFilter(v)
                  }
                }}
              >
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="income">Income</SelectItem>
                  <SelectItem value="expense">Expense</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2">
              <Button
                type="button"
                variant={sortKey === "date" ? "secondary" : "outline"}
                size="sm"
                onClick={() => toggleSort("date")}
              >
                Date {sortKey === "date" ? (sortDir === "desc" ? "↓" : "↑") : ""}
              </Button>
              <Button
                type="button"
                variant={sortKey === "amount" ? "secondary" : "outline"}
                size="sm"
                onClick={() => toggleSort("amount")}
              >
                Amount {sortKey === "amount" ? (sortDir === "desc" ? "↓" : "↑") : ""}
              </Button>
            </div>
          </div>

          {transactions.length === 0 ? (
            <div className="bg-muted/40 text-muted-foreground rounded-xl border border-dashed p-10 text-center text-sm">
              <p className="mb-3">No transactions yet.</p>
              <Button size="sm" variant="secondary" onClick={() => resetToSampleData()}>
                Load sample data
              </Button>
            </div>
          ) : filtered.length === 0 ? (
            <div className="bg-muted/40 text-muted-foreground rounded-xl border border-dashed p-10 text-center text-sm">
              No rows match your filters. Try clearing search or filters.
            </div>
          ) : (
            <div className="overflow-x-auto rounded-lg border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    {isAdmin && <TableHead className="w-[100px]"> </TableHead>}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((t) => (
                    <TableRow key={t.id}>
                      <TableCell className="whitespace-nowrap text-sm">
                        {formatDate(t.date)}
                      </TableCell>
                      <TableCell className="max-w-[200px] truncate text-sm">
                        {t.description}
                      </TableCell>
                      <TableCell>{t.category}</TableCell>
                      <TableCell>
                        <Badge
                          variant={t.type === "income" ? "secondary" : "outline"}
                          className={cn(
                            t.type === "income" &&
                              "border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200"
                          )}
                        >
                          {t.type}
                        </Badge>
                      </TableCell>
                      <TableCell
                        className={cn(
                          "text-right font-medium tabular-nums",
                          t.type === "income"
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-foreground"
                        )}
                      >
                        {t.type === "income" ? "+" : "−"}
                        {formatCurrency(t.amount)}
                      </TableCell>
                      {isAdmin && (
                        <TableCell>
                          <div className="flex justify-end gap-1">
                            <Button
                              size="icon-xs"
                              variant="ghost"
                              className="size-7"
                              onClick={() => openEdit(t)}
                              aria-label="Edit"
                            >
                              <Pencil className="size-3.5" />
                            </Button>
                            <Button
                              size="icon-xs"
                              variant="ghost"
                              className="text-destructive size-7"
                              onClick={() => handleDelete(t)}
                              aria-label="Delete"
                            >
                              <Trash2 className="size-3.5" />
                            </Button>
                          </div>
                        </TableCell>
                      )}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <TransactionDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        mode={dialogMode}
        initial={editing}
      />
    </>
  )
}
