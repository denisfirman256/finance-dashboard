import LayoutWithSidebar from "@/app/layout-with-sidebar"

export default function VendorsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <LayoutWithSidebar>{children}</LayoutWithSidebar>
}
