import LayoutWithSidebar from "@/app/layout-with-sidebar"

export default function AuditLogsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <LayoutWithSidebar>{children}</LayoutWithSidebar>
}
