export type UserRole = "viewer" | "admin"

export interface AuthUser {
  id: string
  email: string
  displayName: string
  role: UserRole
}

export interface RegisteredAccount {
  id: string
  email: string
  password: string
  displayName: string
  role: UserRole
}

export interface Transaction {
  id: string
  date: string
  amount: number
  category: string
  type: "income" | "expense"
  description: string
}

export const TRANSACTION_CATEGORIES = [
  "Food",
  "Transport",
  "Housing",
  "Entertainment",
  "Utilities",
  "Health",
  "Salary",
  "Freelance",
  "Other",
] as const
