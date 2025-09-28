"use client"

import { useEffect, useState } from "react"
import { NavUser } from "./nav-user"

interface User {
  name: string
  email: string
  avatar: string
}

export function UserProvider() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Get user data from localStorage or session
    const getUserData = () => {
      try {
        // Try to get user data from various sources
        const userData = localStorage.getItem("user")
        if (userData) {
          const parsedUser = JSON.parse(userData)
          setUser({
            name: parsedUser.name || parsedUser.email || "User",
            email: parsedUser.email || "user@example.com",
            avatar: parsedUser.image || ""
          })
        } else {
          // Fallback user data for demo
          setUser({
            name: "Demo User",
            email: "demo@example.com",
            avatar: ""
          })
        }
      } catch (error) {
        console.error("Error getting user data:", error)
        // Fallback user data
        setUser({
          name: "Demo User",
          email: "demo@example.com",
          avatar: ""
        })
      } finally {
        setLoading(false)
      }
    }

    getUserData()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center gap-2 px-2 py-1.5">
        <div className="h-8 w-8 rounded-full bg-muted animate-pulse"></div>
        <div className="space-y-1">
          <div className="h-4 w-24 bg-muted rounded animate-pulse"></div>
          <div className="h-3 w-32 bg-muted rounded animate-pulse"></div>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="flex items-center gap-2 px-2 py-1.5 text-sm text-muted-foreground">
        <div className="h-8 w-8 rounded-full bg-muted"></div>
        <div>No user</div>
      </div>
    )
  }

  return <NavUser user={user} />
}
