import { Link } from "react-router-dom"
import { ArrowRight, BarChart3, LineChart, Shield, Wallet } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"

const features = [
  {
    title: "Overview at a glance",
    description:
      "Get a real-time snapshot of your financial health with balances, income, expenses, and trend indicators—all in one unified view.",
    icon: Wallet,
  },
  {
    title: "Spending patterns",
    description:
      "Analyze your spending behavior with interactive charts, category breakdowns, and time-based insights to identify saving opportunities.",
    icon: LineChart,
  },
  {
    title: "Role-aware workspace",
    description:
      "Experience dynamic UI behavior with role-based access—switch between admin and viewer modes to explore permissions and data visibility.",
    icon: Shield,
  },
  {
    title: "Transactions hub",
    description:
      "Manage your financial activity efficiently with advanced filtering, sorting, search, and export capabilities in a centralized dashboard.",
    icon: BarChart3,
  },
]

export function LandingPage() {
  return (
    <div className="min-h-svh bg-gradient-to-b from-blue-50 via-white to-blue-200">
      
      <header className="border-b border-blue-100 bg-white/60 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <span className="text-lg font-semibold tracking-tight text-blue-900">
            Finance<span className="text-blue-600">Desk</span>
          </span>

          <div className="flex items-center gap-2">
            <Link
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "text-black hover:text-gray-800"
              )}
              to="/login"
            >
              Log in
            </Link>

            <Link
              className={cn(buttonVariants({ variant: "default", size: "sm" }))}
              to="/register"
            >
              Register
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-16 sm:py-24">
        <section className="grid items-center gap-12 lg:grid-cols-2">
          
          <div className="text-center lg:text-left">
            <p className="text-muted-foreground mb-3 text-sm uppercase">
              Personal finance dashboard
            </p>

            <h1 className="text-blue-900 mb-4 text-4xl font-semibold leading-tight">
              Understand your money without the noise
            </h1>

            <p className="text-blue-600 mb-4 italic">
              “Every number tells a story — make yours worth reading.”
            </p>

            <p className="text-muted-foreground mb-6 max-w-lg">
              Gain complete visibility into your finances with real-time insights,
              smart categorization, and intuitive dashboards designed to help you
              track spending, monitor trends, and make confident financial decisions.
            </p>

            <div className="mb-8 flex flex-wrap gap-3 justify-center lg:justify-start">
              {["Real-time insights", "Smart tracking", "Charts", "Role-based"].map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-blue-100 text-blue-700 px-3 py-1 text-sm"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="flex gap-3 justify-center lg:justify-start">
              <Link
                className={cn(
                  buttonVariants({ size: "default" }),
                  "inline-flex gap-1.5 text-black"
                )}
                to="/register"
              >
                Create account
                <ArrowRight className="size-4" />
              </Link>

              <Link
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "text-black hover:text-gray-800"
                )}
                to="/login"
              >
                I already have an account
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 bg-gradient-to-r from-blue-200/40 via-white to-blue-300/40 blur-3xl rounded-3xl -z-10" />
            <figure className="bg-white border border-blue-100 rounded-2xl shadow-lg overflow-hidden">
              <img
                src="/landing-hero.svg"
                className="w-full h-auto"
                alt="Finance dashboard preview"
              />
            </figure>
          </div>
        </section>

        <section className="mt-20 grid gap-4 sm:grid-cols-2">
          {features.map(({ title, description, icon: Icon }) => (
            <Card
              key={title}
              className="bg-white border border-blue-100 shadow-sm"
            >
              <CardHeader className="flex flex-row gap-3 items-start">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Icon className="text-blue-700 size-5" />
                </div>
                <div>
                  <CardTitle className="text-blue-900 text-base">
                    {title}
                  </CardTitle>
                  <CardDescription>{description}</CardDescription>
                </div>
              </CardHeader>
            </Card>
          ))}
        </section>
      </main>

      <footer className="bg-gradient-to-t from-blue-100 to-white border-t border-blue-100 py-8 text-center text-sm">
        <div className="space-y-3">
          <p className="text-blue-900 font-medium">
            Finance<span className="text-blue-600">Desk</span>
          </p>
          <p className="text-muted-foreground italic">
            “Smarter insights for better financial decisions.”
          </p>
          <p className="text-muted-foreground">
            Built with React, TypeScript, Tailwind, and shadcn/ui.
          </p>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} FinanceDesk
          </p>
        </div>
      </footer>
    </div>
  )
}