import { create } from "zustand"
import { persist } from "zustand/middleware"

type Theme = "light" | "dark"

type UIState = {
  theme: Theme
  setTheme: (t: Theme) => void
  toggleTheme: () => void
}

function applyThemeClass(theme: Theme) {
  const root = document.documentElement
  root.classList.toggle("dark", theme === "dark")
}

export const useUIStore = create<UIState>()(
  persist(
    (set, get) => ({
      theme: "light",
      setTheme: (theme) => {
        applyThemeClass(theme)
        set({ theme })
      },
      toggleTheme: () => {
        const next: Theme = get().theme === "dark" ? "light" : "dark"
        applyThemeClass(next)
        set({ theme: next })
      },
    }),
    {
      name: "finance-ui",
      onRehydrateStorage: () => (state) => {
        if (state?.theme) applyThemeClass(state.theme)
      },
    }
  )
)
