import { AdminSidebar } from '@/components/layout/AdminSidebar'
import { Metadata } from 'next'

export const metadata: Metadata = {
    title: '后台管理',
}

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex h-screen bg-gray-100">
            <AdminSidebar />
            <main className="flex-1 overflow-auto p-8">
                {children}
            </main>
        </div>
    )
}
