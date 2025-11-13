"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import { Button } from "@/components/ui/button"

export default function Home() {
  const { isAuthenticated, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading) {
      if (isAuthenticated) {
        router.push("/dashboard")
      }
    }
  }, [isAuthenticated, loading, router])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading...</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="text-center space-y-6">
        <div>
          <h1 className="text-5xl font-bold text-white mb-4">Welcome</h1>
          <p className="text-xl text-slate-400 max-w-2xl">
            Secure role-based authentication system with admin and user dashboards
          </p>
        </div>
        <div className="flex gap-4 justify-center">
          <Button onClick={() => router.push("/login")} size="lg">
            Login
          </Button>
          <Button onClick={() => router.push("/signup")} size="lg" variant="outline">
            Sign Up
          </Button>
        </div>
      </div>
    </div>
  )
}
