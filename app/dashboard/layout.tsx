import LayoutWithSidebar from "@/app/layout-with-sidebar"

import "@/app/dashboard/theme.css"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <LayoutWithSidebar>{children}</LayoutWithSidebar>
}
