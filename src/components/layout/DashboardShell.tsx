import { type ReactNode } from "react"
import { Link, useNavigate } from "react-router-dom"
import { LogOut, Moon, SunMedium } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import {
  useAuthStore,
  useEffectiveRole,
} from "@/stores/auth-store"
import { useUIStore } from "@/stores/ui-store"
import type { UserRole } from "@/types"
import { cn } from "@/lib/utils"

type DashboardShellProps = {
  children: ReactNode
}

type DemoRoleValue = "account" | UserRole

export function DashboardShell({ children }: DashboardShellProps) {
  const navigate = useNavigate()
  const session = useAuthStore((s) => s.session)
  const logout = useAuthStore((s) => s.logout)
  const demoRoleOverride = useAuthStore((s) => s.demoRoleOverride)
  const setDemoRoleOverride = useAuthStore((s) => s.setDemoRoleOverride)
  const effectiveRole = useEffectiveRole()
  const theme = useUIStore((s) => s.theme)
  const setTheme = useUIStore((s) => s.setTheme)

  const demoSelectValue: DemoRoleValue = demoRoleOverride ?? "account"

  function handleDemoRole(v: DemoRoleValue) {
    if (v === "account") setDemoRoleOverride(null)
    else setDemoRoleOverride(v)
  }

  return (
    <div className="bg-muted/20 min-h-svh">
      <header className="bg-background/80 border-b border-border backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Link
              to="/dashboard"
              className="text-lg font-semibold tracking-tight"
            >
              Finance<span className="text-primary">Desk</span>
            </Link>
            <Badge variant="outline" className="font-normal">
              Signed in as {session?.displayName ?? "—"}
            </Badge>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:justify-end">
             
              
               

          

            <div className="flex items-center gap-2 border-l border-border pl-3">
              <SunMedium className="text-muted-foreground size-4" />
              <Switch
                checked={theme === "dark"}
                onCheckedChange={(c) => setTheme(c ? "dark" : "light")}
                aria-label="Toggle dark mode"
              />
              <Moon className="text-muted-foreground size-4" />
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger
                className={cn(
                  "border-input bg-background inline-flex h-8 items-center rounded-lg border px-3 text-sm font-medium outline-none transition-colors",
                  "hover:bg-muted focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                )}
              >
              Logout
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
               
               
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  variant="destructive"
                  onClick={() => {
                    logout()
                    navigate("/", { replace: true })
                  }}
                >
                  <LogOut className="size-4" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-8">{children}</div>
    </div>
  )
}
