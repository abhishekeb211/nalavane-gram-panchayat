import { requireSession } from "@/lib/session";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireSession();
  return children;
}
