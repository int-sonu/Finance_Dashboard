import { useEffect } from "react"
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import { DashboardPage } from "@/pages/DashboardPage"
import { LandingPage } from "@/pages/LandingPage"
import { LoginPage } from "@/pages/LoginPage"
import { RegisterPage } from "@/pages/RegisterPage"
import { ProtectedRoute } from "@/routes/ProtectedRoute"
import { useUIStore } from "@/stores/ui-store"

function ThemeHydration() {
  useEffect(() => {
    return useUIStore.persist.onFinishHydration(() => {
      const t = useUIStore.getState().theme
      document.documentElement.classList.toggle("dark", t === "dark")
    })
  }, [])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeHydration />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
