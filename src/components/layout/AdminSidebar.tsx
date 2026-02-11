import Link from 'next/link'
import { LayoutDashboard, FileVideo, Tags, Home } from 'lucide-react'

export function AdminSidebar() {
    return (
        <div className="w-64 bg-gray-900 min-h-screen text-white flex flex-col">
            <div className="p-6 border-b border-gray-800">
                <h1 className="text-2xl font-bold">管理后台</h1>
            </div>
            <nav className="flex-1 p-4 space-y-2">
                <Link href="/admin" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded-lg transition-colors">
                    <LayoutDashboard size={20} />
                    <span>仪表盘</span>
                </Link>
                <Link href="/admin/types" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded-lg transition-colors">
                    <Tags size={20} />
                    <span>课程分类</span>
                </Link>
                <Link href="/admin/contents" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded-lg transition-colors">
                    <FileVideo size={20} />
                    <span>内容管理</span>
                </Link>
                <div className="border-t border-gray-800 my-4 pt-4">
                    <Link href="/" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white">
                        <Home size={20} />
                        <span>返回首页</span>
                    </Link>
                </div>
            </nav>
        </div>
    )
}
