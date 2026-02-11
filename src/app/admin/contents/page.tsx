'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Plus, Loader2, FileText, Video, Trash2, Presentation } from 'lucide-react'

// Define types based on our API response
interface Content {
    id: number
    title: string
    description?: string
    type: 'PDF' | 'VIDEO'
    courseType: { name: string }
    createdAt: string
    fileUrl: string
    status: string
}

export default function ContentListPage() {
    const [contents, setContents] = useState<Content[]>([])
    const [isLoading, setIsLoading] = useState(true)

    const fetchContents = async () => {
        try {
            // Include hidden (DRAFT) items for admin view
            const res = await fetch('/api/contents?includeHidden=true')
            if (res.ok) {
                const data = await res.json()
                setContents(data)
            }
        } catch (error) {
            console.error('Failed to fetch contents', error)
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        fetchContents()
    }, [])

    const handleDelete = async (id: number) => {
        if (!confirm('确定要删除此内容吗？此操作无法撤销。')) return;
        try {
            const res = await fetch(`/api/contents/${id}`, { method: 'DELETE' })
            if (res.ok) {
                fetchContents()
            } else {
                alert("删除失败")
            }
        } catch (e) {
            console.error(e)
            alert("删除出错")
        }
    }

    const handleToggleStatus = async (id: number, currentStatus?: string) => {
        const newStatus = currentStatus === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED'
        try {
            const res = await fetch(`/api/contents/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus })
            })
            if (res.ok) {
                fetchContents()
            } else {
                alert("状态更新失败")
            }
        } catch (e) {
            console.error(e)
            alert("状态更新出错")
        }
    }

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900">内容管理</h1>
                    <p className="text-muted-foreground mt-1">管理所有上传的学习资源。</p>
                </div>
                <Link href="/admin/contents/new">
                    <Button className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 transition-all rounded-full px-6">
                        <Plus className="mr-2" size={18} />
                        上传新内容
                    </Button>
                </Link>
            </div>

            <div className="bg-white/60 backdrop-blur-xl rounded-2xl shadow-sm border border-white/20 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50/50">
                        <tr>
                            <th className="p-4 font-medium text-muted-foreground text-xs uppercase tracking-wider">标题</th>
                            <th className="p-4 font-medium text-muted-foreground text-xs uppercase tracking-wider">类型</th>
                            <th className="p-4 font-medium text-muted-foreground text-xs uppercase tracking-wider">状态</th>
                            <th className="p-4 font-medium text-muted-foreground text-xs uppercase tracking-wider">课程分类</th>
                            <th className="p-4 font-medium text-muted-foreground text-xs uppercase tracking-wider">上传时间</th>
                            <th className="p-4 font-medium text-muted-foreground text-xs uppercase tracking-wider text-right">操作</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {isLoading ? (
                            <tr>
                                <td colSpan={6} className="p-12 text-center text-muted-foreground">
                                    <Loader2 className="animate-spin mx-auto text-primary" />
                                </td>
                            </tr>
                        ) : contents.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="p-12 text-center text-muted-foreground">
                                    <div className="flex flex-col items-center gap-2">
                                        <div className="h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center mb-2">
                                            <FileText className="text-gray-400" />
                                        </div>
                                        <p>暂无内容</p>
                                        <Link href="/admin/contents/new" className="text-primary hover:underline text-sm">
                                            立即上传第一个内容
                                        </Link>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            contents.map((content) => (
                                <tr key={content.id} className="hover:bg-blue-50/50 transition-colors group">
                                    <td className="p-4">
                                        <div className="font-medium text-gray-900 group-hover:text-primary transition-colors">{content.title}</div>
                                        <div className="text-xs text-muted-foreground truncate max-w-xs">{content.description || '无描述'}</div>
                                    </td>
                                    <td className="p-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${content.type === 'VIDEO'
                                            ? 'bg-blue-50 text-blue-700 border-blue-100'
                                            : content.fileUrl.match(/\.(ppt|pptx)$/i)
                                                ? 'bg-orange-50 text-orange-700 border-orange-100'
                                                : 'bg-red-50 text-red-700 border-red-100'
                                            }`}>
                                            {content.type === 'VIDEO' ? <Video size={12} className="mr-1.5" /> :
                                                content.fileUrl.match(/\.(ppt|pptx)$/i) ? <Presentation size={12} className="mr-1.5" /> :
                                                    <FileText size={12} className="mr-1.5" />}
                                            {content.type === 'VIDEO' ? 'VIDEO' : content.fileUrl.match(/\.(ppt|pptx)$/i) ? 'PPT' : 'PDF'}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <button
                                            onClick={() => handleToggleStatus(content.id, content.status)}
                                            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border transition-all cursor-pointer hover:opacity-80 ${content.status === 'PUBLISHED'
                                                ? 'bg-green-50 text-green-700 border-green-200'
                                                : 'bg-gray-100 text-gray-600 border-gray-200'
                                                }`}>
                                            <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${content.status === 'PUBLISHED' ? 'bg-green-500' : 'bg-gray-400'}`}></span>
                                            {content.status === 'PUBLISHED' ? '已发布' : '草稿 (下架)'}
                                        </button>
                                    </td>
                                    <td className="p-4">
                                        <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-700">
                                            {content.courseType?.name}
                                        </span>
                                    </td>
                                    <td className="p-4 text-gray-500 text-sm">{new Date(content.createdAt).toLocaleDateString()}</td>
                                    <td className="p-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <Link
                                                href={`/admin/contents/${content.id}/edit`}
                                                className="text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors px-2 py-1"
                                            >
                                                编辑
                                            </Link>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                                                onClick={() => handleDelete(content.id)}
                                            >
                                                <Trash2 size={16} />
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
