import React from 'react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F7F3EB] flex font-sans">
      <AdminSidebar />
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto max-h-screen">
        {children}
      </main>
    </div>
  );
}
