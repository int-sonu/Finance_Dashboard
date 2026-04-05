import { type FormEvent, useEffect, useState } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useFinanceStore } from "@/stores/finance-store"
import type { Transaction } from "@/types"
import { TRANSACTION_CATEGORIES } from "@/types"

type TransactionDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  mode: "create" | "edit"
  initial: Transaction | null
}

const emptyForm = {
  date: new Date().toISOString().slice(0, 10),
  amount: "",
  category: "Food",
  type: "expense" as const,
  description: "",
}

export function TransactionDialog({
  open,
  onOpenChange,
  mode,
  initial,
}: TransactionDialogProps) {
  const addTransaction = useFinanceStore((s) => s.addTransaction)
  const updateTransaction = useFinanceStore((s) => s.updateTransaction)

  const [date, setDate] = useState(emptyForm.date)
  const [amount, setAmount] = useState(emptyForm.amount)
  const [category, setCategory] = useState(emptyForm.category)
  const [type, setType] = useState<"income" | "expense">(emptyForm.type)
  const [description, setDescription] = useState(emptyForm.description)

  useEffect(() => {
    if (!open) return
    if (mode === "edit" && initial) {
      setDate(initial.date.slice(0, 10))
      setAmount(String(initial.amount))
      setCategory(initial.category)
      setType(initial.type)
      setDescription(initial.description)
    } else {
      setDate(emptyForm.date)
      setAmount(emptyForm.amount)
      setCategory(emptyForm.category)
      setType(emptyForm.type)
      setDescription(emptyForm.description)
    }
  }, [open, mode, initial])

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const n = Number.parseFloat(amount)
    if (Number.isNaN(n) || n <= 0) {
      toast.error("Enter a positive amount.")
      return
    }
    const payload = {
      date: new Date(date).toISOString().slice(0, 10),
      amount: n,
      category,
      type,
      description: description.trim() || "—",
    }
    if (mode === "edit" && initial) {
      updateTransaction(initial.id, payload)
      toast.success("Transaction updated.")
    } else {
      addTransaction(payload)
      toast.success("Transaction added.")
    }
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>
              {mode === "create" ? "Add transaction" : "Edit transaction"}
            </DialogTitle>
            <DialogDescription>
              Mock data only — changes stay in this browser (localStorage).
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-3 py-2">
            <div className="space-y-2">
              <Label htmlFor="tx-date">Date</Label>
              <Input
                id="tx-date"
                type="date"
                value={date}
                onChange={(ev) => setDate(ev.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tx-amount">Amount</Label>
              <Input
                id="tx-amount"
                type="number"
                min={0}
                step="0.01"
                value={amount}
                onChange={(ev) => setAmount(ev.target.value)}
                required
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Type</Label>
                <Select
                  value={type}
                  onValueChange={(v) => {
                    if (v === "income" || v === "expense") setType(v)
                  }}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="income">Income</SelectItem>
                    <SelectItem value="expense">Expense</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {TRANSACTION_CATEGORIES.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="tx-desc">Description</Label>
              <Input
                id="tx-desc"
                value={description}
                onChange={(ev) => setDescription(ev.target.value)}
                placeholder="What was this for?"
              />
            </div>
          </div>
          <div className="flex flex-col-reverse justify-end gap-2 pt-2 sm:flex-row">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Save</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
