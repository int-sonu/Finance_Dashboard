import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Transaction } from "@/types"
import { createSeedTransactions } from "@/data/seed-transactions"

export type SortKey = "date" | "amount"
export type SortDir = "asc" | "desc"
export type TypeFilter = "all" | "income" | "expense"

type FinanceState = {
  transactions: Transaction[]
  dataInitialized: boolean
  search: string
  categoryFilter: string
  typeFilter: TypeFilter
  sortKey: SortKey
  sortDir: SortDir
  bootstrapData: () => void
  setSearch: (v: string) => void
  setCategoryFilter: (v: string) => void
  setTypeFilter: (v: TypeFilter) => void
  setSort: (key: SortKey, dir: SortDir) => void
  toggleSort: (key: SortKey) => void
  addTransaction: (t: Omit<Transaction, "id">) => void
  updateTransaction: (id: string, patch: Partial<Omit<Transaction, "id">>) => void
  deleteTransaction: (id: string) => void
  resetToSampleData: () => void
}

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set, get) => ({
      transactions: [],
      dataInitialized: false,
      search: "",
      categoryFilter: "all",
      typeFilter: "all",
      sortKey: "date",
      sortDir: "desc",

      bootstrapData: () => {
        const { dataInitialized, transactions } = get()
        if (dataInitialized) return
        if (transactions.length === 0) {
          set({
            transactions: createSeedTransactions(),
            dataInitialized: true,
          })
        } else {
          set({ dataInitialized: true })
        }
      },

      setSearch: (v) => set({ search: v }),
      setCategoryFilter: (v) => set({ categoryFilter: v }),
      setTypeFilter: (v) => set({ typeFilter: v }),
      setSort: (key, dir) => set({ sortKey: key, sortDir: dir }),
      toggleSort: (key) =>
        set((s) => {
          if (s.sortKey !== key) return { sortKey: key, sortDir: "desc" }
          return { sortDir: s.sortDir === "desc" ? "asc" : "desc" }
        }),

      addTransaction: (t) =>
        set((s) => ({
          transactions: [
            { ...t, id: crypto.randomUUID() },
            ...s.transactions,
          ],
          dataInitialized: true,
        })),

      updateTransaction: (id, patch) =>
        set((s) => ({
          transactions: s.transactions.map((x) =>
            x.id === id ? { ...x, ...patch } : x
          ),
        })),

      deleteTransaction: (id) =>
        set((s) => ({
          transactions: s.transactions.filter((x) => x.id !== id),
        })),

      resetToSampleData: () =>
        set({
          transactions: createSeedTransactions(),
          dataInitialized: true,
        }),
    }),
    {
      name: "finance-data",
      partialize: (s) => ({
        transactions: s.transactions,
        dataInitialized: s.dataInitialized,
      }),
    }
  )
)
