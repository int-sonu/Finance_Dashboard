import { useEffect } from "react"
import { useFinanceStore } from "@/stores/finance-store"

/**
 * After zustand persist rehydrates from localStorage, load sample rows once if the dataset is empty.
 */
export function useFinanceBootstrap(): void {
  useEffect(() => {
    const unsub = useFinanceStore.persist.onFinishHydration(() => {
      useFinanceStore.getState().bootstrapData()
    })
    if (useFinanceStore.persist.hasHydrated()) {
      useFinanceStore.getState().bootstrapData()
    }
    return unsub
  }, [])
}
