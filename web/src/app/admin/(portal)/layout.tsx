import { CmsShell } from "@/components/admin/CmsShell";

export default function AdminPortalLayout({ children }: { children: React.ReactNode }) {
  return <CmsShell>{children}</CmsShell>;
}
