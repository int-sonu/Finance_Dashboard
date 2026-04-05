import { type FormEvent, useState } from "react"
import { Link, useNavigate, useLocation } from "react-router-dom"
import { toast } from "sonner"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuthStore } from "@/stores/auth-store"
import { cn } from "@/lib/utils"
import { Eye, EyeOff } from "lucide-react"

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const login = useAuthStore((s) => s.login)
  const from =
    (location.state as { from?: string } | null)?.from ?? "/dashboard"

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setLoading(true)

    setTimeout(() => {
      const result = login(email, password)

      if (!result.ok) {
        toast.error(result.message ?? "Could not sign in.")
        setLoading(false)
        return
      }

      toast.success("Welcome back 👋")
      navigate(from, { replace: true })
    }, 600)
  }

  return (
    <div className="min-h-svh flex items-center justify-center p-4 
                    bg-gradient-to-br from-blue-100 via-white to-blue-200">

      <Card className="w-full max-w-md rounded-2xl shadow-2xl 
                       bg-white/90 backdrop-blur border border-blue-100">

        <CardHeader className="space-y-3 text-center">
          <CardTitle className="text-2xl font-semibold text-gray-900">
            Welcome back
          </CardTitle>

         
        </CardHeader>

        <CardContent>

          <form
            onSubmit={handleSubmit}
            className="space-y-5 border border-blue-100 rounded-xl p-6 
                       bg-white shadow-sm focus-within:ring-2 focus-within:ring-blue-200"
          >

            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-900">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                className="text-gray-900 placeholder:text-gray-400 
                           border border-gray-300 
                           focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-900">
                Password
              </Label>

              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  className="text-gray-900 placeholder:text-gray-400 
                             border border-gray-300 
                             focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-2 flex items-center text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex justify-end text-sm">
              <Link
                to="#"
                className="text-blue-600 hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2 rounded-lg 
                         font-medium hover:bg-blue-700 transition 
                         flex items-center justify-center gap-2"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="text-gray-600 mt-5 text-center text-sm">
            New here?{" "}
            <Link
              to="/register"
              className="text-blue-600 font-medium hover:underline"
            >
              Create an account
            </Link>
          </p>

          <p className="mt-2 text-center">
            <Link
              to="/"
              className="text-gray-500 hover:underline text-sm"
            >
              Back to home
            </Link>
          </p>

        </CardContent>
      </Card>
    </div>
  )
}