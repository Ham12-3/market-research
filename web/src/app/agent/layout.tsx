/**
 * Standalone Agent workspace layout — no app sidebar (Dashboard, Research, etc.).
 * Full-page agent UI only.
 */
export default function AgentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-screen min-h-screen w-full flex bg-background-dark text-slate-100 overflow-hidden">
      {children}
    </div>
  );
}
