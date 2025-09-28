import LayoutWithSidebar from "@/app/layout-with-sidebar"

export default function InvestmentsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <LayoutWithSidebar>{children}</LayoutWithSidebar>
}
