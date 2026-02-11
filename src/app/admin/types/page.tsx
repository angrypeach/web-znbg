'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Trash2, Plus, Loader2, Pencil, UploadCloud, ImageIcon } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '@/components/ui/custom-dialog'

interface CourseType {
    id: number
    name: string
    description?: string
    icon?: string
    _count: { contents: number }
}

export default function CourseTypesPage() {
    const [types, setTypes] = useState<CourseType[]>([])
    const [isLoading, setIsLoading] = useState(true)

    // Create State
    const [newTypeName, setNewTypeName] = useState('')
    const [newTypeDesc, setNewTypeDesc] = useState('')
    const [newTypeIcon, setNewTypeIcon] = useState('')
    const [newTypeFile, setNewTypeFile] = useState<File | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)

    // Edit State
    const [editingType, setEditingType] = useState<CourseType | null>(null)
    const [editTypeName, setEditTypeName] = useState('')
    const [editTypeDesc, setEditTypeDesc] = useState('')
    const [editTypeIcon, setEditTypeIcon] = useState('')
    const [editTypeFile, setEditTypeFile] = useState<File | null>(null)
    const [isEditing, setIsEditing] = useState(false)

    const fetchTypes = async () => {
        try {
            const res = await fetch('/api/types')
            if (res.ok) {
                const data = await res.json()
                setTypes(data)
            }
        } catch (error) {
            console.error('Failed to fetch types', error)
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        fetchTypes()
    }, [])

    const handleUploadFile = async (fileToUpload: File) => {
        const formData = new FormData()
        formData.append('file', fileToUpload)
        const uploadRes = await fetch('/api/upload', {
            method: 'POST',
            body: formData
        })
        if (!uploadRes.ok) throw new Error('Upload failed')
        const data = await uploadRes.json()
        return data.fileUrl
    }

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!newTypeName.trim()) return

        setIsSubmitting(true)
        try {
            let iconUrl = newTypeIcon

            if (newTypeFile) {
                iconUrl = await handleUploadFile(newTypeFile)
            }

            const res = await fetch('/api/types', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: newTypeName,
                    description: newTypeDesc,
                    icon: iconUrl
                }),
            })

            if (res.ok) {
                setNewTypeName('')
                setNewTypeDesc('')
                setNewTypeIcon('')
                setNewTypeFile(null)
                fetchTypes()
            } else {
                alert('创建失败')
            }
        } catch (error) {
            console.error(error)
            alert('创建出错')
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleUpdate = async () => {
        if (!editingType || !editTypeName.trim()) return

        setIsSubmitting(true)
        try {
            let iconUrl = editTypeIcon

            if (editTypeFile) {
                iconUrl = await handleUploadFile(editTypeFile)
            }

            const res = await fetch(`/api/types/${editingType.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: editTypeName,
                    description: editTypeDesc,
                    icon: iconUrl
                }),
            })

            if (res.ok) {
                setIsEditing(false)
                setEditingType(null)
                fetchTypes()
            } else {
                alert('更新失败')
            }
        } catch (error) {
            console.error(error)
            alert('更新出错')
        } finally {
            setIsSubmitting(false)
        }
    }

    const openEditDialog = (type: CourseType) => {
        setEditingType(type)
        setEditTypeName(type.name)
        setEditTypeDesc(type.description || '')
        setEditTypeIcon(type.icon || '')
        setEditTypeFile(null)
        setIsEditing(true)
    }

    const handleDelete = async (id: number) => {
        if (!confirm('确定要删除吗？这将删除该分类及其关联内容。')) return

        try {
            const res = await fetch(`/api/types/${id}`, { method: 'DELETE' })
            if (res.ok) {
                fetchTypes()
            } else {
                alert("删除失败")
            }
        } catch (e) {
            console.error(e)
            alert("删除出错")
        }
    }

    const isImageUrl = (url?: string) => {
        if (!url) return false
        return url.startsWith('/') || url.startsWith('http')
    }

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight text-gray-900">数据类型管理</h1>
                <p className="text-muted-foreground">在这里创建和管理您的数据类别（如：课程、文档集等）。</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* List Section */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="bg-white/60 backdrop-blur-xl rounded-2xl shadow-sm border border-white/20 overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50/50">
                                <tr>
                                    <th className="p-4 font-medium text-muted-foreground text-xs uppercase tracking-wider">名称</th>
                                    <th className="p-4 font-medium text-muted-foreground text-xs uppercase tracking-wider">描述</th>
                                    <th className="p-4 font-medium text-muted-foreground text-xs uppercase tracking-wider">图标</th>
                                    <th className="p-4 font-medium text-muted-foreground text-xs uppercase tracking-wider">内容数量</th>
                                    <th className="p-4 font-medium text-muted-foreground text-xs uppercase tracking-wider text-right">操作</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {isLoading ? (
                                    <tr>
                                        <td colSpan={5} className="p-12 text-center text-muted-foreground">
                                            <Loader2 className="animate-spin mx-auto text-primary" />
                                        </td>
                                    </tr>
                                ) : types.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="p-12 text-center text-muted-foreground">暂无分类，请在右侧创建！</td>
                                    </tr>
                                ) : (
                                    types.map((type) => (
                                        <tr key={type.id} className="hover:bg-blue-50/50 transition-colors group">
                                            <td className="p-4 font-medium text-gray-900">{type.name}</td>
                                            <td className="p-4 text-gray-500 text-sm">{type.description || '-'}</td>
                                            <td className="p-4">
                                                {isImageUrl(type.icon) ? (
                                                    <img src={type.icon} alt="icon" className="w-8 h-8 object-contain rounded-md bg-gray-100" />
                                                ) : (
                                                    <span className="text-xl">{type.icon || '-'}</span>
                                                )}
                                            </td>
                                            <td className="p-4">
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                                    {type._count?.contents || 0}
                                                </span>
                                            </td>
                                            <td className="p-4 text-right flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Button variant="ghost" size="icon" className="text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-full" onClick={() => openEditDialog(type)}>
                                                    <Pencil size={16} />
                                                </Button>
                                                <Button variant="ghost" size="icon" className="text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full" onClick={() => handleDelete(type.id)}>
                                                    <Trash2 size={16} />
                                                </Button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Create Section */}
                <div>
                    <div className="bg-white/80 backdrop-blur-xl p-6 rounded-2xl shadow-lg border border-white/20 sticky top-8">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="h-8 w-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                                <Plus size={18} />
                            </div>
                            <h2 className="text-lg font-bold">添加新分类</h2>
                        </div>

                        <form onSubmit={handleCreate} className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">名称</label>
                                <Input
                                    placeholder="例如：高等数学"
                                    value={newTypeName}
                                    onChange={(e) => setNewTypeName(e.target.value)}
                                    required
                                    className="bg-white/50 border-gray-200 focus:bg-white transition-all"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">描述（可选）</label>
                                <Input
                                    placeholder="简短描述..."
                                    value={newTypeDesc}
                                    onChange={(e) => setNewTypeDesc(e.target.value)}
                                    className="bg-white/50 border-gray-200 focus:bg-white transition-all"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">图标</label>
                                <div className="border border-dashed border-gray-300 rounded-lg p-4 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-gray-50/50 transition-colors relative bg-white/50">
                                    <input type="file" accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={e => setNewTypeFile(e.target.files?.[0] || null)} />
                                    {newTypeFile ? (
                                        <div className="flex items-center gap-2 text-primary font-medium">
                                            <ImageIcon size={16} />
                                            <span className="text-xs truncate max-w-[200px]">{newTypeFile.name}</span>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="p-2 bg-gray-100 rounded-full text-gray-500"><UploadCloud size={16} /></div>
                                            <span className="text-xs text-gray-400">点击上传图片 (可选)</span>
                                        </>
                                    )}
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="h-[1px] bg-gray-200 flex-1"></div>
                                    <span className="text-xs text-muted-foreground">或使用 Emoji</span>
                                    <div className="h-[1px] bg-gray-200 flex-1"></div>
                                </div>
                                <Input
                                    placeholder="例如：📚"
                                    value={newTypeIcon}
                                    onChange={(e) => setNewTypeIcon(e.target.value)}
                                    className="bg-white/50 border-gray-200 focus:bg-white transition-all"
                                />
                            </div>
                            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all" disabled={isSubmitting}>
                                {isSubmitting ? <Loader2 className="animate-spin mr-2" /> : null}
                                {isSubmitting ? '创建中有...' : '立即创建'}
                            </Button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Edit Dialog */}
            <Dialog open={isEditing} onOpenChange={setIsEditing}>
                <DialogContent className="sm:max-w-[425px] bg-white rounded-2xl p-0 overflow-hidden">
                    <DialogHeader className="px-6 pt-6 pb-2">
                        <DialogTitle>编辑分类</DialogTitle>
                        <DialogClose onClick={() => setIsEditing(false)} />
                    </DialogHeader>
                    <div className="p-6 space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">名称</label>
                            <Input value={editTypeName} onChange={(e) => setEditTypeName(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">描述</label>
                            <Input value={editTypeDesc} onChange={(e) => setEditTypeDesc(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">图标</label>
                            {/* Existing Icon Preview */}
                            {editTypeIcon && (
                                <div className="flex items-center gap-2 mb-2 p-2 bg-gray-50 rounded-lg">
                                    <span className="text-xs text-gray-500">当前:</span>
                                    {isImageUrl(editTypeIcon) ? (
                                        <img src={editTypeIcon} alt="current" className="w-6 h-6 object-contain" />
                                    ) : (
                                        <span>{editTypeIcon}</span>
                                    )}
                                </div>
                            )}

                            <div className="border border-dashed border-gray-300 rounded-lg p-4 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-gray-50/50 transition-colors relative bg-white">
                                <input type="file" accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={e => setEditTypeFile(e.target.files?.[0] || null)} />
                                {editTypeFile ? (
                                    <div className="flex items-center gap-2 text-primary font-medium">
                                        <ImageIcon size={16} />
                                        <span className="text-xs truncate max-w-[200px]">{editTypeFile.name}</span>
                                    </div>
                                ) : (
                                    <>
                                        <div className="p-2 bg-gray-100 rounded-full text-gray-500"><UploadCloud size={16} /></div>
                                        <span className="text-xs text-gray-400">点击上传新图片</span>
                                    </>
                                )}
                            </div>
                            <div className="text-center text-xs text-gray-400 py-1">- 或 -</div>
                            <Input
                                placeholder="输入 Emoji 或链接"
                                value={editTypeIcon}
                                onChange={(e) => setEditTypeIcon(e.target.value)}
                            />
                        </div>
                    </div>
                    <DialogFooter className="px-6 py-4 bg-gray-50">
                        <Button variant="ghost" onClick={() => setIsEditing(false)}>取消</Button>
                        <Button onClick={handleUpdate} disabled={isSubmitting}>
                            {isSubmitting ? <Loader2 className="animate-spin mr-2 w-4 h-4" /> : null}
                            保存修改
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}
