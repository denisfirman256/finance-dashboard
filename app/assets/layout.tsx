import LayoutWithSidebar from "@/app/layout-with-sidebar"

export default function AssetsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <LayoutWithSidebar>{children}</LayoutWithSidebar>
}
