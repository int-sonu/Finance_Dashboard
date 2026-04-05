import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { AuthUser, RegisteredAccount, UserRole } from "@/types"

type AuthState = {
  session: AuthUser | null
  accounts: RegisteredAccount[]
  demoRoleOverride: UserRole | null
  login: (email: string, password: string) => { ok: boolean; message?: string }
  register: (input: {
    email: string
    password: string
    displayName: string
    role: UserRole
  }) => { ok: boolean; message?: string }
  logout: () => void
  setDemoRoleOverride: (role: UserRole | null) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      session: null,
      accounts: [],
      demoRoleOverride: null,

      login: (email, password) => {
        const normalized = email.trim().toLowerCase()
        const acc = get().accounts.find(
          (a) => a.email.toLowerCase() === normalized && a.password === password
        )
        if (!acc) {
          return { ok: false, message: "Invalid email or password." }
        }
        const user: AuthUser = {
          id: acc.id,
          email: acc.email,
          displayName: acc.displayName,
          role: acc.role,
        }
        set({ session: user, demoRoleOverride: null })
        return { ok: true }
      },

      register: ({ email, password, displayName, role }) => {
        const normalized = email.trim().toLowerCase()
        if (get().accounts.some((a) => a.email.toLowerCase() === normalized)) {
          return { ok: false, message: "An account with this email already exists." }
        }
        const account: RegisteredAccount = {
          id: crypto.randomUUID(),
          email: normalized,
          password,
          displayName: displayName.trim(),
          role,
        }
        set((s) => ({ accounts: [...s.accounts, account] }))
        const user: AuthUser = {
          id: account.id,
          email: account.email,
          displayName: account.displayName,
          role: account.role,
        }
        set({ session: user, demoRoleOverride: null })
        return { ok: true }
      },

      logout: () => set({ session: null, demoRoleOverride: null }),

      setDemoRoleOverride: (role) => set({ demoRoleOverride: role }),
    }),
    { name: "finance-auth" }
  )
)

export function useEffectiveRole(): UserRole {
  const session = useAuthStore((s) => s.session)
  const override = useAuthStore((s) => s.demoRoleOverride)
  if (override) return override
  return session?.role ?? "viewer"
}

export function useIsAdmin(): boolean {
  return useEffectiveRole() === "admin"
}
