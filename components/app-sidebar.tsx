"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { useSession } from "@/lib/auth-client"
import {
  IconCamera,
  IconChartBar,
  IconDashboard,
  IconDatabase,
  IconFileAi,
  IconFileDescription,
  IconFileWord,
  IconFolder,
  IconHelp,
  IconListDetails,
  IconReport,
  IconSearch,
  IconSettings,
  IconUsers,
  IconReceipt,
  IconBuilding,
  IconTrendingUp,
  IconChartPie,
  IconFileText,
} from "@tabler/icons-react"

import { NavDocuments } from "@/components/nav-documents"
import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { UserProvider } from "@/components/user-provider"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const staticData = {
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: IconDashboard,
    },
    {
      title: "Transactions",
      url: "/transactions",
      icon: IconReceipt,
    },
    {
      title: "Assets",
      url: "/assets",
      icon: IconBuilding,
    },
    {
      title: "Investments",
      url: "/investments",
      icon: IconTrendingUp,
    },
    {
      title: "Reports",
      url: "/reports",
      icon: IconChartPie,
    },
  ],
  navClouds: [
    {
      title: "Categories",
      icon: IconListDetails,
      isActive: true,
      url: "/categories",
      items: [
        {
          title: "Income Categories",
          url: "/categories?type=income",
        },
        {
          title: "Expense Categories",
          url: "/categories?type=expense",
        },
        {
          title: "Asset Categories",
          url: "/categories?type=asset",
        },
        {
          title: "Investment Categories",
          url: "/categories?type=investment",
        },
      ],
    },
    {
      title: "Vendors",
      icon: IconUsers,
      url: "/vendors",
      items: [
        {
          title: "All Vendors",
          url: "/vendors",
        },
        {
          title: "Add Vendor",
          url: "/vendors/new",
        },
      ],
    },
    {
      title: "Customers",
      icon: IconFileDescription,
      url: "/customers",
      items: [
        {
          title: "All Customers",
          url: "/customers",
        },
        {
          title: "Add Customer",
          url: "/customers/new",
        },
      ],
    },
  ],
  navSecondary: [
    {
      title: "Settings",
      url: "#",
      icon: IconSettings,
    },
    {
      title: "Get Help",
      url: "#",
      icon: IconHelp,
    },
    {
      title: "Search",
      url: "#",
      icon: IconSearch,
    },
  ],
  documents: [
    {
      name: "Chart of Accounts",
      url: "/accounts",
      icon: IconDatabase,
    },
    {
      name: "Financial Reports",
      url: "/reports",
      icon: IconReport,
    },
    {
      name: "Audit Logs",
      url: "/audit-logs",
      icon: IconFileText,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { data: session } = useSession()
  
  const userData = session?.user ? {
    name: session.user.name || "User",
    email: session.user.email,
    avatar: session.user.image || "/codeguide-logo.png",
  } : {
    name: "Guest",
    email: "guest@example.com", 
    avatar: "/codeguide-logo.png",
  }

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <Link href="/">
                <Image src="/codeguide-logo.png" alt="CodeGuide" width={32} height={32} className="rounded-lg" />
                <span className="text-base font-semibold font-parkinsans">CodeGuide</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={staticData.navMain} />
        <NavDocuments items={staticData.documents} />
        <NavSecondary items={staticData.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <UserProvider />
      </SidebarFooter>
    </Sidebar>
  )
}
