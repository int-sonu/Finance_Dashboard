import { type FormEvent, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { toast } from "sonner"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useAuthStore } from "@/stores/auth-store"
import type { UserRole } from "@/types"

export function RegisterPage() {
  const navigate = useNavigate()
  const register = useAuthStore((s) => s.register)

  const [displayName, setDisplayName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [role, setRole] = useState<UserRole>("viewer")

  function handleSubmit(e: FormEvent) {
    e.preventDefault()

    if (password !== confirm) {
      toast.error("Passwords do not match.")
      return
    }

    if (password.length < 4) {
      toast.error("Use at least 4 characters for the password (demo only).")
      return
    }

    const result = register({
      email,
      password,
      displayName,
      role,
    })

    if (!result.ok) {
      toast.error(result.message ?? "Registration failed.")
      return
    }

    toast.success(`Welcome — you are registered as ${role}.`)
    navigate("/dashboard", { replace: true })
  }

  return (
    <div className="min-h-svh flex items-center justify-center p-4 
                    bg-gradient-to-br from-blue-50 via-white to-blue-100">
      
      <Card className="w-full max-w-md rounded-2xl shadow-xl border border-blue-100 bg-white">
        
        <CardHeader className="space-y-2 text-center">
          <CardTitle className="text-2xl font-semibold text-gray-900">
            Create account
          </CardTitle>

          
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">

            <div className="space-y-2">
              <Label htmlFor="name" className="text-gray-900">
                Full name
              </Label>
              <Input
                id="name"
                className="border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-gray-900"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-900">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                className="border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-gray-900"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="role" className="text-gray-900">
                Account role
              </Label>
              <Select
                value={role}
                onValueChange={(v) => {
                  if (v === "viewer" || v === "admin") setRole(v)
                }}
              >
                <SelectTrigger className="border border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-100">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="viewer">
                    Viewer
                  </SelectItem>
                  <SelectItem value="admin">
                    Admin
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-900">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                className="border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-gray-900"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirm" className="text-gray-900">
                Confirm password
              </Label>
              <Input
                id="confirm"
                type="password"
                className="border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-gray-900"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white rounded-lg py-2 font-medium hover:bg-blue-700 transition"
            >
              Create account
            </button>
          </form>

          <p className="mt-4 text-center text-sm text-gray-600">
            Already registered?{" "}
            <Link
              to="/login"
              className="text-blue-600 font-medium hover:underline"
            >
              Log in
            </Link>
          </p>

          <p className="mt-2 text-center">
            <Link
              to="/"
              className="text-gray-500 hover:underline"
            >
              Back to home
            </Link>
          </p>

        </CardContent>
      </Card>
    </div>
  )
}