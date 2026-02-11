'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Loader2, UploadCloud, FileText, Video, Layers, Trash2, Plus, Link as LinkIcon, File, Pencil, Presentation, ChevronDown } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '@/components/ui/custom-dialog'
import dynamic from 'next/dynamic'
import 'easymde/dist/easymde.min.css'

const SimpleMDE = dynamic(() => import('react-simplemde-editor'), {
    ssr: false,
    loading: () => (
        <div className="h-[200px] bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-center text-gray-400">
            <Loader2 className="animate-spin mr-2 h-5 w-5" />
            加载编辑器...
        </div>
    )
})

interface Chapter {
    id: number // temp id for list key
    title: string
    description: string
    videoUrl: string
    pdfUrl: string
    pptUrl: string
}

export default function NewContentPage() {
    const router = useRouter()
    const [courseTypes, setCourseTypes] = useState<{ id: number; name: string }[]>([])

    // Main Content State
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [courseTypeId, setCourseTypeId] = useState('')
    const [contentType, setContentType] = useState<'PDF' | 'VIDEO' | 'COURSE'>('PDF')

    // Single File Content State (Legacy for simple PDF/VIDEO)
    const [videoSource, setVideoSource] = useState<'UPLOAD' | 'LINK'>('UPLOAD')
    const [videoLink, setVideoLink] = useState('')
    const [file, setFile] = useState<File | null>(null)

    // Course Chapters State
    const [chapters, setChapters] = useState<Chapter[]>([])
    const [isAddingChapter, setIsAddingChapter] = useState(false)

    // New Chapter Form State
    const [newChapterTitle, setNewChapterTitle] = useState('')
    const [newChapterDesc, setNewChapterDesc] = useState('')

    const [newChapterVideoSource, setNewChapterVideoSource] = useState<'UPLOAD' | 'LINK'>('LINK')
    const [newChapterVideoLink, setNewChapterVideoLink] = useState('')
    const [newChapterVideoFile, setNewChapterVideoFile] = useState<File | null>(null)

    // Editing State
    const [editingChapterId, setEditingChapterId] = useState<number | null>(null)

    const [newChapterPdfSource, setNewChapterPdfSource] = useState<'UPLOAD' | 'LINK'>('UPLOAD') // Default PDF to upload
    const [newChapterPdfLink, setNewChapterPdfLink] = useState('') // Just in case
    const [newChapterPdfFile, setNewChapterPdfFile] = useState<File | null>(null)

    const [newChapterPptSource, setNewChapterPptSource] = useState<'UPLOAD' | 'LINK'>('UPLOAD')
    const [newChapterPptLink, setNewChapterPptLink] = useState('')
    const [newChapterPptFile, setNewChapterPptFile] = useState<File | null>(null)

    const [chapterUploadLoading, setChapterUploadLoading] = useState(false)

    const [isUploading, setIsUploading] = useState(false)

    useEffect(() => {
        fetch('/api/types')
            .then(res => {
                if (!res.ok) throw new Error('Failed to fetch types');
                return res.json();
            })
            .then(data => {
                if (Array.isArray(data)) {
                    setCourseTypes(data)
                } else {
                    console.error('Invalid types data:', data)
                    setCourseTypes([])
                }
            })
            .catch(err => {
                console.error('Error fetching types:', err)
                setCourseTypes([])
            })
    }, [])

    const handleUploadFile = async (fileToUpload: File) => {
        const formData = new FormData()
        formData.append('file', fileToUpload)
        const uploadRes = await fetch('/api/upload', {
            method: 'POST',
            body: formData
        })
        if (!uploadRes.ok) {
            const text = await uploadRes.text();
            throw new Error(`Upload failed: ${text}`);
        }
        const data = await uploadRes.json()
        return data.fileUrl
    }

    const handleAddChapter = async () => {
        if (!newChapterTitle) return

        let videoUrl = ''
        let pdfUrl = ''
        let pptUrl = ''
        setChapterUploadLoading(true)

        try {
            // Handle Video
            if (newChapterVideoSource === 'UPLOAD' && newChapterVideoFile) {
                videoUrl = await handleUploadFile(newChapterVideoFile)
            } else {
                videoUrl = newChapterVideoLink
            }

            // Handle PDF
            if (newChapterPdfSource === 'UPLOAD' && newChapterPdfFile) {
                pdfUrl = await handleUploadFile(newChapterPdfFile)
            } else {
                pdfUrl = newChapterPdfLink
            }

            // Handle PPT
            if (newChapterPptSource === 'UPLOAD' && newChapterPptFile) {
                pptUrl = await handleUploadFile(newChapterPptFile)
            } else {
                pptUrl = newChapterPptLink
            }

            if (editingChapterId) {
                // Update existing chapter
                setChapters(chapters.map(c => c.id === editingChapterId ? {
                    ...c,
                    title: newChapterTitle,
                    description: newChapterDesc,
                    videoUrl: videoUrl || c.videoUrl, // Keep existing if not changed/re-uploaded
                    pdfUrl: pdfUrl || c.pdfUrl,
                    pptUrl: pptUrl || c.pptUrl
                } : c))
                setEditingChapterId(null)
            } else {
                // Add new chapter
                setChapters([...chapters, {
                    id: Date.now(),
                    title: newChapterTitle,
                    description: newChapterDesc,
                    videoUrl: videoUrl,
                    pdfUrl: pdfUrl,
                    pptUrl: pptUrl
                }])
            }

            // Reset form
            setNewChapterTitle('')
            setNewChapterDesc('')
            setNewChapterVideoLink('')
            setNewChapterVideoFile(null)
            setNewChapterPdfLink('')
            setNewChapterPdfFile(null)
            setNewChapterPptLink('')
            setNewChapterPptFile(null)
            setIsAddingChapter(false)
            setNewChapterVideoSource('LINK') // Reset to default
            setNewChapterPdfSource('UPLOAD') // Reset to default
            setNewChapterPptSource('UPLOAD') // Reset to default
        } catch (error) {
            console.error(error)
            alert('上传失败，请重试')
        } finally {
            setChapterUploadLoading(false)
        }
    }

    const handleEditChapter = (chapter: Chapter) => {
        setEditingChapterId(chapter.id)
        setNewChapterTitle(chapter.title)
        setNewChapterDesc(chapter.description)

        // Handle Video Pre-fill
        if (chapter.videoUrl) {
            setNewChapterVideoSource('LINK')
            setNewChapterVideoLink(chapter.videoUrl)
        } else {
            setNewChapterVideoSource('LINK')
            setNewChapterVideoLink('')
        }

        // Handle PDF Pre-fill
        if (chapter.pdfUrl) {
            setNewChapterPdfSource('LINK') // Treat existing as link to preserve
            setNewChapterPdfLink(chapter.pdfUrl)
        } else {
            setNewChapterPdfSource('UPLOAD')
            setNewChapterPdfLink('')
        }

        // Handle PPT Pre-fill
        if (chapter.pptUrl) {
            setNewChapterPptSource('LINK')
            setNewChapterPptLink(chapter.pptUrl)
        } else {
            setNewChapterPptSource('UPLOAD')
            setNewChapterPptLink('')
        }

        setIsAddingChapter(true)
    }

    const removeChapter = (id: number) => {
        setChapters(chapters.filter(c => c.id !== id))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!courseTypeId) return

        // Validation per type
        if (contentType === 'PDF' && !file) return
        if (contentType === 'VIDEO') {
            if (videoSource === 'UPLOAD' && !file) return
            if (videoSource === 'LINK' && !videoLink) return
        }
        if (contentType === 'COURSE' && chapters.length === 0) {
            alert("请至少添加一个章节")
            return
        }

        setIsUploading(true)
        try {
            let mainFileUrl = ''

            // Single file upload logic
            if (contentType !== 'COURSE') {
                if ((contentType === 'PDF' || (contentType === 'VIDEO' && videoSource === 'UPLOAD')) && file) {
                    mainFileUrl = await handleUploadFile(file)
                } else if (contentType === 'VIDEO' && videoSource === 'LINK') {
                    mainFileUrl = videoLink
                }
            }

            const payload: any = {
                title,
                description,
                type: contentType,
                fileUrl: mainFileUrl,
                courseTypeId,
                chapters: undefined
            }

            if (contentType === 'COURSE') {
                payload.chapters = chapters
            } else {
                // For Video/Document types, automatically create a single chapter
                let pdfUrl = ''
                let pptUrl = ''
                let videoUrl = ''

                if (contentType === 'PDF') {
                    // Check extension for PPT
                    const lower = mainFileUrl.toLowerCase()
                    if (lower.endsWith('.ppt') || lower.endsWith('.pptx')) {
                        pptUrl = mainFileUrl
                    } else {
                        pdfUrl = mainFileUrl
                    }
                } else if (contentType === 'VIDEO') {
                    videoUrl = mainFileUrl
                }

                payload.chapters = [{
                    title: title,
                    description: description,
                    videoUrl,
                    pdfUrl,
                    pptUrl
                }]
            }

            const contentRes = await fetch('/api/contents', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            })

            if (!contentRes.ok) {
                const text = await contentRes.text();
                throw new Error(`Creation failed: ${text}`);
            }

            router.push('/admin/contents')
            router.refresh()
        } catch (error) {
            console.error(error)
            alert('操作失败，请重试')
        } finally {
            setIsUploading(false)
        }
    }

    return (
        <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="pb-2">
                <h1 className="text-3xl font-bold tracking-tight text-gray-900">上传内容</h1>
                <p className="text-muted-foreground mt-2 text-lg">添加新的内容到知识库</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8 bg-white/60 backdrop-blur-xl p-10 rounded-3xl border border-white/20 shadow-xl">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                        <Label className="text-base font-semibold">内容类型</Label>
                        <div className="grid grid-cols-3 gap-2 p-1.5 bg-gray-100/50 rounded-xl border border-gray-200/50">
                            {[
                                { id: 'PDF', icon: FileText, label: '文档' },
                                { id: 'VIDEO', icon: Video, label: '视频' },
                                { id: 'COURSE', icon: Layers, label: '综合课程' }
                            ].map(type => (
                                <button
                                    key={type.id}
                                    type="button"
                                    onClick={() => setContentType(type.id as any)}
                                    className={`flex items-center justify-center gap-2 py-3 px-2 rounded-lg text-sm font-semibold transition-all duration-200 ${contentType === type.id
                                        ? 'bg-white shadow-md text-primary ring-1 ring-black/5'
                                        : 'text-gray-500 hover:text-gray-900 hover:bg-white/50'
                                        }`}
                                >
                                    <type.icon size={16} />
                                    {type.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-3">
                        <Label className="text-base font-semibold">数据类型 (分类)</Label>
                        <div className="relative group">
                            <select
                                className="w-full h-[52px] px-4 pr-10 rounded-xl border border-gray-200 bg-white/50 backdrop-blur-sm text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none cursor-pointer hover:bg-white hover:border-blue-300 shadow-sm"
                                value={courseTypeId}
                                onChange={(e) => setCourseTypeId(e.target.value)}
                                required
                            >
                                <option value="" disabled>选择所属分类...</option>
                                {courseTypes.map(t => (
                                    <option key={t.id} value={t.id}>{t.name}</option>
                                ))}
                            </select>
                            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-blue-500 transition-colors pointer-events-none" size={18} />
                        </div>
                    </div>
                </div>

                <div className="space-y-3">
                    <Label className="text-base font-semibold">标题</Label>
                    <Input
                        required
                        placeholder="请输入内容标题"
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        className="h-12 px-4 rounded-xl bg-white/50 border-gray-200 focus:bg-white transition-all text-base"
                    />
                </div>

                {/* Chapter Editor for COURSE type */}
                {contentType === 'COURSE' && (
                    <div className="space-y-4 pt-4 border-t border-gray-100">
                        <div className="flex items-center justify-between">
                            <Label className="text-base font-semibold">课程章节 ({chapters.length})</Label>
                            {!isAddingChapter && (
                                <Button type="button" onClick={() => {
                                    setEditingChapterId(null)
                                    setNewChapterTitle('')
                                    setNewChapterDesc('')
                                    setNewChapterVideoLink('')
                                    setNewChapterPdfLink('')
                                    setNewChapterPptLink('')
                                    setIsAddingChapter(true)
                                }} size="sm" variant="outline" className="gap-2">
                                    <Plus size={16} /> 添加章节
                                </Button>
                            )}
                        </div>

                        {/* List of Chapters */}
                        <div className="space-y-3">
                            {chapters.map((chapter, index) => (
                                <div key={chapter.id} className="p-4 bg-white/80 rounded-xl border border-gray-100 shadow-sm flex items-start gap-4">
                                    <div className="h-6 w-6 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500 mt-1">
                                        {index + 1}
                                    </div>
                                    <div className="flex-1 space-y-1">
                                        <div className="flex items-center justify-between">
                                            <div className="font-medium text-gray-900">{chapter.title}</div>
                                            <div className="flex items-center gap-1">
                                                <button type="button" onClick={() => handleEditChapter(chapter)} className="p-1 text-gray-400 hover:text-blue-500 transition-colors">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-pencil"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" /><path d="m15 5 4 4" /></svg>
                                                </button>
                                                <button type="button" onClick={() => removeChapter(chapter.id)} className="p-1 text-gray-400 hover:text-red-500 transition-colors">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </div>
                                        <div className="text-xs text-muted-foreground line-clamp-1">{chapter.description}</div>
                                        <div className="flex gap-2 mt-2">
                                            {chapter.videoUrl && <span className="text-[10px] px-2 py-0.5 bg-blue-50 text-blue-600 rounded">视频</span>}
                                            {chapter.pdfUrl && <span className="text-[10px] px-2 py-0.5 bg-red-50 text-red-600 rounded">PDF</span>}
                                            {chapter.pptUrl && <span className="text-[10px] px-2 py-0.5 bg-orange-50 text-orange-600 rounded">PPT</span>}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <Dialog open={isAddingChapter} onOpenChange={setIsAddingChapter}>
                            <DialogContent className="max-w-2xl bg-white rounded-2xl p-0 overflow-hidden">
                                <DialogHeader>
                                    <DialogTitle>{editingChapterId ? '编辑章节' : '添加新章节'}</DialogTitle>
                                    <DialogClose onClick={() => setIsAddingChapter(false)} />
                                </DialogHeader>

                                <div className="p-6 space-y-6">
                                    <div className="space-y-3">
                                        <Label className="text-sm font-semibold">章节基本信息</Label>
                                        <Input
                                            placeholder="章节标题"
                                            value={newChapterTitle}
                                            onChange={e => setNewChapterTitle(e.target.value)}
                                            className="bg-gray-50 h-10"
                                        />
                                        <Input
                                            placeholder="章节描述 (简短说明)"
                                            value={newChapterDesc}
                                            onChange={e => setNewChapterDesc(e.target.value)}
                                            className="bg-gray-50 h-10"
                                        />
                                    </div>

                                    <div className="flex flex-col gap-6">
                                        {/* Video Section */}
                                        <div className="space-y-3 p-4 bg-gray-50 rounded-xl border border-gray-100">
                                            <div className="flex items-center justify-between">
                                                <Label className="text-sm font-semibold flex items-center gap-2 text-gray-700"><Video size={14} /> 视频资源 (可选)</Label>
                                                <div className="flex text-xs bg-white rounded-lg shadow-sm p-1 border border-gray-200 gap-1">
                                                    <button type="button" onClick={() => setNewChapterVideoSource('LINK')} className={`px-3 py-1 rounded-md transition-all font-medium ${newChapterVideoSource === 'LINK' ? 'bg-gray-900 text-white shadow-sm' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}>链接</button>
                                                    <button type="button" onClick={() => setNewChapterVideoSource('UPLOAD')} className={`px-3 py-1 rounded-md transition-all font-medium ${newChapterVideoSource === 'UPLOAD' ? 'bg-gray-900 text-white shadow-sm' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}>上传</button>
                                                </div>
                                            </div>

                                            {newChapterVideoSource === 'LINK' ? (
                                                <Input placeholder="视频链接..." className="h-10 text-sm bg-white border-gray-200" value={newChapterVideoLink} onChange={e => setNewChapterVideoLink(e.target.value)} />
                                            ) : (
                                                <div className="bg-white border border-dashed border-gray-300 rounded-lg p-4 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-gray-50/50 transition-colors relative">
                                                    <input type="file" accept="video/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={e => setNewChapterVideoFile(e.target.files?.[0] || null)} />
                                                    <div className="p-2 bg-gray-100 rounded-full text-gray-500"><UploadCloud size={16} /></div>
                                                    <span className="text-xs text-gray-500">{newChapterVideoFile ? newChapterVideoFile.name : '点击上传视频文件'}</span>
                                                </div>
                                            )}
                                        </div>

                                        {/* PDF Section */}
                                        <div className="space-y-3 p-4 bg-gray-50 rounded-xl border border-gray-100">
                                            <div className="flex items-center justify-between">
                                                <Label className="text-sm font-semibold flex items-center gap-2 text-gray-700"><FileText size={14} /> 文档资源 (可选)</Label>
                                                <div className="flex text-xs bg-white rounded-lg shadow-sm p-1 border border-gray-200 gap-1">
                                                    <button type="button" onClick={() => setNewChapterPdfSource('UPLOAD')} className={`px-3 py-1 rounded-md transition-all font-medium ${newChapterPdfSource === 'UPLOAD' ? 'bg-gray-900 text-white shadow-sm' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}>上传</button>
                                                    <button type="button" onClick={() => setNewChapterPdfSource('LINK')} className={`px-3 py-1 rounded-md transition-all font-medium ${newChapterPdfSource === 'LINK' ? 'bg-gray-900 text-white shadow-sm' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}>链接</button>
                                                </div>
                                            </div>
                                            {newChapterPdfSource === 'LINK' ? (
                                                <Input placeholder="文档链接..." className="h-10 text-sm bg-white border-gray-200" value={newChapterPdfLink} onChange={e => setNewChapterPdfLink(e.target.value)} />
                                            ) : (
                                                <div className="bg-white border border-dashed border-gray-300 rounded-lg p-4 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-gray-50/50 transition-colors relative">
                                                    <input type="file" accept=".pdf,.ppt,.pptx" className="absolute inset-0 opacity-0 cursor-pointer" onChange={e => setNewChapterPdfFile(e.target.files?.[0] || null)} />
                                                    <div className="p-2 bg-gray-100 rounded-full text-gray-500"><UploadCloud size={16} /></div>
                                                    <span className="text-xs text-gray-500">{newChapterPdfFile ? newChapterPdfFile.name : '点击上传 PDF 文件'}</span>
                                                </div>
                                            )}
                                        </div>

                                        {/* PPT Section */}
                                        <div className="space-y-3 p-4 bg-gray-50 rounded-xl border border-gray-100">
                                            <div className="flex items-center justify-between">
                                                <Label className="text-sm font-semibold flex items-center gap-2 text-gray-700"><Presentation size={14} /> PPT 资源 (可选)</Label>
                                                <div className="flex text-xs bg-white rounded-lg shadow-sm p-1 border border-gray-200 gap-1">
                                                    <button type="button" onClick={() => setNewChapterPptSource('UPLOAD')} className={`px-3 py-1 rounded-md transition-all font-medium ${newChapterPptSource === 'UPLOAD' ? 'bg-gray-900 text-white shadow-sm' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}>上传</button>
                                                    <button type="button" onClick={() => setNewChapterPptSource('LINK')} className={`px-3 py-1 rounded-md transition-all font-medium ${newChapterPptSource === 'LINK' ? 'bg-gray-900 text-white shadow-sm' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}>链接</button>
                                                </div>
                                            </div>
                                            {newChapterPptSource === 'LINK' ? (
                                                <Input placeholder="PPT 链接..." className="h-10 text-sm bg-white border-gray-200" value={newChapterPptLink} onChange={e => setNewChapterPptLink(e.target.value)} />
                                            ) : (
                                                <div className="bg-white border border-dashed border-gray-300 rounded-lg p-4 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-gray-50/50 transition-colors relative">
                                                    <input type="file" accept=".ppt,.pptx" className="absolute inset-0 opacity-0 cursor-pointer" onChange={e => setNewChapterPptFile(e.target.files?.[0] || null)} />
                                                    <div className="p-2 bg-gray-100 rounded-full text-gray-500"><UploadCloud size={16} /></div>
                                                    <span className="text-xs text-gray-500">{newChapterPptFile ? newChapterPptFile.name : '点击上传 PPT 文件'}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <DialogFooter>
                                    <Button type="button" variant="ghost" onClick={() => setIsAddingChapter(false)} disabled={chapterUploadLoading}>取消</Button>
                                    <Button type="button" onClick={handleAddChapter} disabled={!newChapterTitle || chapterUploadLoading}>
                                        {chapterUploadLoading ? <Loader2 className="animate-spin w-4 h-4" /> : (editingChapterId ? '确认修改' : '确认添加')}
                                    </Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </div>
                )}

                <div className="space-y-3">
                    <Label className="text-base font-semibold">简介 (支持富文本)</Label>
                    <div className="prose-editor-wrapper">
                        <SimpleMDE
                            value={description}
                            onChange={setDescription}
                            options={{
                                spellChecker: false,
                                placeholder: "请输入内容简介...",
                                status: false,
                                autosave: { enabled: false, uniqueId: "new-content-desc", delay: 1000 },
                            }}
                            className="rounded-xl overflow-hidden"
                        />
                    </div>
                </div>

                {contentType !== 'COURSE' && (
                    <>
                        {contentType === 'VIDEO' && (
                            <div className="space-y-3">
                                <Label className="text-base font-semibold">视频来源</Label>
                                <div className="flex gap-4">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input type="radio" name="videoSource" checked={videoSource === 'UPLOAD'} onChange={() => setVideoSource('UPLOAD')} className="w-4 h-4 text-primary" />
                                        <span className="text-sm font-medium">本地上传</span>
                                    </label>
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input type="radio" name="videoSource" checked={videoSource === 'LINK'} onChange={() => setVideoSource('LINK')} className="w-4 h-4 text-primary" />
                                        <span className="text-sm font-medium">外部链接</span>
                                    </label>
                                </div>
                            </div>
                        )}

                        <div className="space-y-3">
                            {contentType === 'VIDEO' && videoSource === 'LINK' ? (
                                <>
                                    <Label className="text-base font-semibold">视频链接 URL</Label>
                                    <Input
                                        placeholder="例如: https://example.com/video.mp4"
                                        value={videoLink}
                                        onChange={e => setVideoLink(e.target.value)}
                                        required={contentType === 'VIDEO' && videoSource === 'LINK'}
                                        className="h-12 px-4 rounded-xl bg-white/50 border-gray-200 focus:bg-white transition-all text-base"
                                    />
                                </>
                            ) : (
                                <>
                                    <Label className="text-base font-semibold">文件上传</Label>
                                    <div className={`relative border-2 border-dashed rounded-2xl p-10 text-center transition-all duration-300 group ${file ? 'border-primary/50 bg-primary/5' : 'border-gray-200 hover:border-primary/30 hover:bg-gray-50/50'
                                        }`}>
                                        <input
                                            type="file"
                                            id="file-upload"
                                            className="hidden"
                                            accept={contentType === 'PDF' ? ".pdf,.ppt,.pptx" : "video/*"}
                                            onChange={(e) => setFile(e.target.files?.[0] || null)}
                                            required={contentType === 'PDF' || (contentType === 'VIDEO' && videoSource === 'UPLOAD')}
                                        />
                                        <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center gap-4 w-full h-full">
                                            <div className={`p-4 rounded-full transition-all duration-300 ${file ? 'bg-primary/20 text-primary' : 'bg-gray-100 text-gray-400 group-hover:scale-110 group-hover:text-primary group-hover:bg-primary/10'
                                                }`}>
                                                <UploadCloud size={40} />
                                            </div>

                                            <div className="space-y-1">
                                                <span className={`text-lg font-semibold transition-colors ${file ? 'text-primary' : 'text-gray-700 group-hover:text-primary'}`}>
                                                    {file ? file.name : "点击选择或拖拽文件"}
                                                </span>
                                                <p className="text-sm text-muted-foreground">
                                                    {contentType === 'PDF' ? '支持 PDF, PPT 格式文档' : '支持 MP4, WebM 等常见视频格式'}
                                                </p>
                                            </div>
                                        </label>

                                        {file && (
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    setFile(null);
                                                }}
                                                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-red-500 transition-colors"
                                            >
                                                <Trash2 size={20} />
                                            </button>
                                        )}
                                    </div>
                                </>
                            )}
                        </div>
                    </>
                )}

                <div className="pt-6">
                    <Button
                        type="submit"
                        className="w-full h-14 text-lg font-semibold bg-primary hover:bg-primary/90 shadow-xl shadow-primary/25 rounded-xl transition-all hover:scale-[1.01] active:scale-[0.99]"
                        disabled={isUploading}
                    >
                        {isUploading ? (
                            <>
                                <Loader2 className="animate-spin mr-3 h-6 w-6" />
                                正在处理...
                            </>
                        ) : (
                            "确认创建内容"
                        )}
                    </Button>
                </div>

            </form>
        </div>
    )
}
