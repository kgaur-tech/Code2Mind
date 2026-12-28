import { requireUser } from "@/lib/auth/session";
import { WorkspaceShell } from "@/components/workspace-shell";

export const dynamic = "force-dynamic";

export default async function AuthenticatedLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  return <WorkspaceShell email={user.email}>{children}</WorkspaceShell>;
}
