import { Sidebar } from '@/components/Sidebar';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className='flex min-h-screen bg-gray-50'>
      <Sidebar />
      <main className='flex-1 p-8 flex flex-col'>
        <DashboardHeader />
        <div className='flex-1'>{children}</div>
      </main>
    </div>
  );
}
