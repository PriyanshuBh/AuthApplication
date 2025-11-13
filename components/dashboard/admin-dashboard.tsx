"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/context/auth-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"

interface ItemWithUser {
  id: string
  title: string
  description: string | null
  createdAt: string
  user: {
    id: string
    name: string
    email: string
  }
}

export function AdminDashboard() {
  const { user, logout, token } = useAuth()
  const { toast } = useToast()
  const [items, setItems] = useState<ItemWithUser[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchAllItems()
  }, [])

  const fetchAllItems = async () => {
    setLoading(true)
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/items/admin/all`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setItems(data.items)
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch items",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl text-white font-bold">Welcome, {user?.name} (Admin)</h1>
          <p className="text-slate-400 mt-1">{user?.email}</p>
        </div>
        <Button variant="outline" onClick={logout}>
          Logout
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{items.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{new Set(items.map((i) => i.user.id)).size}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">Active</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Items</CardTitle>
          <CardDescription>View all items created by users</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-slate-400">Loading...</p>
          ) : items.length === 0 ? (
            <p className="text-slate-400">No items found</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2 px-4 font-semibold">Title</th>
                    <th className="text-left py-2 px-4 font-semibold">Description</th>
                    <th className="text-left py-2 px-4 font-semibold">User</th>
                    <th className="text-left py-2 px-4 font-semibold">Created</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id} className="border-b hover:bg-slate-50 dark:hover:bg-slate-900">
                      <td className="py-2 px-4">{item.title}</td>
                      <td className="py-2 px-4 text-sm text-slate-600 dark:text-slate-400">
                        {item.description || "-"}
                      </td>
                      <td className="py-2 px-4">
                        <div>
                          <p className="font-medium">{item.user.name}</p>
                          <p className="text-sm text-slate-500">{item.user.email}</p>
                        </div>
                      </td>
                      <td className="py-2 px-4 text-sm">{new Date(item.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
