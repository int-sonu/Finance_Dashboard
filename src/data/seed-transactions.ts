import type { Transaction } from "@/types"

function id() {
  return crypto.randomUUID()
}

/** Deterministic mock data for charts and demos */
export function createSeedTransactions(): Transaction[] {
  const base = new Date()
  const monthsAgo = (m: number) => {
    const d = new Date(base)
    d.setMonth(d.getMonth() - m)
    return d.toISOString().slice(0, 10)
  }

  return [
    {
      id: id(),
      date: monthsAgo(0),
      amount: 4200,
      category: "Salary",
      type: "income",
      description: "Monthly salary",
    },
    {
      id: id(),
      date: monthsAgo(0),
      amount: 650,
      category: "Freelance",
      type: "income",
      description: "Design contract",
    },
    {
      id: id(),
      date: monthsAgo(0),
      amount: 120,
      category: "Food",
      type: "expense",
      description: "Groceries",
    },
    {
      id: id(),
      date: monthsAgo(0),
      amount: 45,
      category: "Transport",
      type: "expense",
      description: "Transit pass",
    },
    {
      id: id(),
      date: monthsAgo(0),
      amount: 180,
      category: "Entertainment",
      type: "expense",
      description: "Concert tickets",
    },
    {
      id: id(),
      date: monthsAgo(1),
      amount: 4100,
      category: "Salary",
      type: "income",
      description: "Monthly salary",
    },
    {
      id: id(),
      date: monthsAgo(1),
      amount: 95,
      category: "Food",
      type: "expense",
      description: "Dining out",
    },
    {
      id: id(),
      date: monthsAgo(1),
      amount: 1100,
      category: "Housing",
      type: "expense",
      description: "Rent share",
    },
    {
      id: id(),
      date: monthsAgo(1),
      amount: 60,
      category: "Utilities",
      type: "expense",
      description: "Internet",
    },
    {
      id: id(),
      date: monthsAgo(2),
      amount: 4100,
      category: "Salary",
      type: "income",
      description: "Monthly salary",
    },
    {
      id: id(),
      date: monthsAgo(2),
      amount: 200,
      category: "Food",
      type: "expense",
      description: "Groceries",
    },
    {
      id: id(),
      date: monthsAgo(2),
      amount: 320,
      category: "Health",
      type: "expense",
      description: "Pharmacy & checkup",
    },
    {
      id: id(),
      date: monthsAgo(2),
      amount: 40,
      category: "Transport",
      type: "expense",
      description: "Rideshare",
    },
  ]
}
