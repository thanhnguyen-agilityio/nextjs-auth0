import { redirect } from 'next/navigation';
import { Button } from '@radix-ui/themes';

import { auth0 } from '@/lib/auth0';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth0.getSession();

  if (!session) {
    redirect('/login');
  }

  return (
    <div className="flex h-screen">
      <aside className="w-64 border-r flex flex-col">
        {/* Sidebar nav — build out with @radix-ui/themes components */}
      </aside>
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-14 border-b flex items-center justify-between px-6">
          {/* Topbar */}
          <a href="/auth/logout">
            <Button variant="soft" color="gray" size="2">
              Sign out
            </Button>
          </a>
        </header>
        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>
    </div>
  );
}
