import LayoutWithSidebar from "@/app/layout-with-sidebar"

export default function TransactionsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <LayoutWithSidebar>{children}</LayoutWithSidebar>
}
