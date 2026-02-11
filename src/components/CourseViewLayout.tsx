'use client'

import { useState, useEffect } from 'react'
import { FileText, Video, PlayCircle, Layers, CheckCircle, Menu, Info, ChevronRight, Download, Presentation } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import { Button } from '@/components/ui/button'

interface Chapter {
    id: number
    title: string
    description: string
    videoUrl: string
    pdfUrl: string
    pptUrl: string
}

interface Content {
    id: number
    title: string
    description?: string
    type: string
    courseType: { name: string }
    createdAt: string
    chapters?: Chapter[]
}

export default function CourseViewLayout({ content }: { content: Content }) {
    const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(content.chapters?.[0] || null)
    const [activeTab, setActiveTab] = useState<'VIDEO' | 'PDF' | 'PPT'>('VIDEO')
    const [isSidebarOpen, setIsSidebarOpen] = useState(false) // Mobile sidebar state

    if (!content.chapters || content.chapters.length === 0) {
        return <div className="p-8 text-center text-gray-500">暂无章节内容</div>
    }

    // Auto-select tab logic
    useEffect(() => {
        if (!selectedChapter) return

        const isVideoAvailable = !!selectedChapter.videoUrl
        const isPdfAvailable = !!selectedChapter.pdfUrl
        const isPptAvailable = !!selectedChapter.pptUrl

        // If current tab is empty, try to switch
        if (activeTab === 'VIDEO' && !isVideoAvailable) {
            if (isPptAvailable) setActiveTab('PPT') // Prioritize PPT if Doc type usually implies it
            else if (isPdfAvailable) setActiveTab('PDF')
        } else if (activeTab === 'PDF' && !isPdfAvailable) {
            if (isVideoAvailable) setActiveTab('VIDEO')
            else if (isPptAvailable) setActiveTab('PPT')
        } else if (activeTab === 'PPT' && !isPptAvailable) {
            if (isVideoAvailable) setActiveTab('VIDEO')
            else if (isPdfAvailable) setActiveTab('PDF')
        }
    }, [selectedChapter, activeTab])

    // Effect to switch tab when chapter changes if the current tab content is missing
    const handleChapterChange = (chapter: Chapter) => {
        setSelectedChapter(chapter)

        const isVideoAvailable = !!chapter.videoUrl
        const isPdfAvailable = !!chapter.pdfUrl
        const isPptAvailable = !!chapter.pptUrl

        if (activeTab === 'VIDEO' && !isVideoAvailable) {
            if (isPdfAvailable) setActiveTab('PDF')
            else if (isPptAvailable) setActiveTab('PPT')
        } else if (activeTab === 'PDF' && !isPdfAvailable) {
            if (isVideoAvailable) setActiveTab('VIDEO')
            else if (isPptAvailable) setActiveTab('PPT')
        } else if (activeTab === 'PPT' && !isPptAvailable) {
            if (isVideoAvailable) setActiveTab('VIDEO')
            else if (isPdfAvailable) setActiveTab('PDF')
        }
    }

    const hasVideo = selectedChapter?.videoUrl
    const hasPdf = selectedChapter?.pdfUrl
    const hasPpt = selectedChapter?.pptUrl

    return (
        <div className="flex-1 bg-gray-50/50 overflow-y-auto h-[calc(100vh-64px)]">
            <div className="container max-w-7xl mx-auto p-4 md:p-6 space-y-6">

                {/* 1. Course Info & Description */}
                <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-sm">
                    <div className="space-y-4">
                        <div>
                            <div className="flex items-center gap-3 text-sm text-gray-500 mb-2">
                                <span className="px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-600 font-medium border border-purple-100 text-xs">综合课程</span>
                                <span className="bg-gray-100/50 px-2 py-0.5 rounded text-xs">{content.courseType.name}</span>
                                <span>•</span>
                                <span>{new Date(content.createdAt).toLocaleDateString()}</span>
                            </div>
                            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">{content.title}</h1>
                        </div>

                        {content.description && (
                            <div className="prose prose-sm prose-gray max-w-none border-t border-gray-100 pt-4">
                                <ReactMarkdown>{content.description}</ReactMarkdown>
                            </div>
                        )}
                    </div>
                </div>

                {/* 2. Main Content Area (Flex: Player + Sidebar) */}
                <div className="flex flex-col lg:flex-row gap-6 items-start">

                    {/* Left Column: Chapter Header + Player */}
                    <div className="flex-1 w-full min-w-0 space-y-4">

                        {/* Chapter Header Card */}
                        {selectedChapter && (
                            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                                <div className="p-4">
                                    <h2 className="font-bold text-lg text-gray-900">{selectedChapter.title}</h2>
                                    {selectedChapter.description && (
                                        <p className="text-sm text-muted-foreground mt-1">{selectedChapter.description}</p>
                                    )}
                                </div>

                                {(selectedChapter.videoUrl || selectedChapter.pdfUrl || selectedChapter.pptUrl) && (
                                    <div className="bg-gray-50/50 px-4 py-3 border-t border-gray-100 flex items-center justify-between">
                                        <span className="text-xs text-gray-400 font-medium tracking-wide">资源切换</span>
                                        <div className="flex bg-white p-1 rounded-lg border border-gray-200 shadow-sm">
                                            {selectedChapter.videoUrl && (
                                                <button
                                                    onClick={() => setActiveTab('VIDEO')}
                                                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${activeTab === 'VIDEO'
                                                        ? 'bg-blue-50 text-blue-600 shadow-sm ring-1 ring-blue-100'
                                                        : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                                                        }`}
                                                >
                                                    <Video size={14} /> 视频
                                                </button>
                                            )}
                                            {selectedChapter.pdfUrl && (
                                                <button
                                                    onClick={() => setActiveTab('PDF')}
                                                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${activeTab === 'PDF'
                                                        ? 'bg-red-50 text-red-600 shadow-sm ring-1 ring-red-100'
                                                        : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                                                        }`}
                                                >
                                                    <FileText size={14} /> 文档
                                                </button>
                                            )}
                                            {selectedChapter.pptUrl && (
                                                <button
                                                    onClick={() => setActiveTab('PPT')}
                                                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${activeTab === 'PPT'
                                                        ? 'bg-orange-50 text-orange-600 shadow-sm ring-1 ring-orange-100'
                                                        : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                                                        }`}
                                                >
                                                    <Presentation size={14} /> PPT
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Player Container - Enforce 16:9 Aspect Ratio */}
                        <div className="w-full bg-black rounded-xl overflow-hidden shadow-lg border border-gray-900 relative aspect-video group">
                            {selectedChapter ? (
                                <>
                                    {/* Video Player */}
                                    {activeTab === 'VIDEO' && selectedChapter.videoUrl && (
                                        <div className="w-full h-full flex items-center justify-center bg-black">
                                            {selectedChapter.videoUrl.match(/\.(mp4|webm|ogg)$/i) || selectedChapter.videoUrl.startsWith('/') ? (
                                                <video
                                                    src={selectedChapter.videoUrl}
                                                    controls
                                                    className="w-full h-full"
                                                >
                                                    您的浏览器不支持 HTML5 视频播放。
                                                </video>
                                            ) : (
                                                <iframe
                                                    src={selectedChapter.videoUrl}
                                                    className="w-full h-full border-none"
                                                    allowFullScreen
                                                />
                                            )}
                                        </div>
                                    )}

                                    {/* PPT Viewer (Action Only) */}
                                    {activeTab === 'PPT' && selectedChapter.pptUrl && (
                                        <div className="w-full h-full flex flex-col items-center justify-center bg-gray-900 text-white gap-4">
                                            <div className="p-4 bg-orange-500/10 rounded-full text-orange-500">
                                                <Presentation size={48} />
                                            </div>
                                            <div className="text-center space-y-2">
                                                <h3 className="text-lg font-medium">演示文稿资源</h3>
                                                <p className="text-sm text-gray-400">点击下方按钮下载或在本地查看</p>
                                            </div>
                                            <a
                                                href={selectedChapter.pptUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-full font-medium transition-colors"
                                            >
                                                <Download size={16} /> 下载 PPT
                                            </a>
                                        </div>
                                    )}

                                    {/* PDF Viewer */}
                                    {activeTab === 'PDF' && selectedChapter.pdfUrl && (
                                        <div className="w-full h-full bg-white">
                                            <iframe
                                                src={selectedChapter.pdfUrl}
                                                className="w-full h-full border-none"
                                                title={selectedChapter.title}
                                            />
                                            {/* Download Button Overlay */}
                                            <a
                                                href={selectedChapter.pdfUrl}
                                                download
                                                className="absolute top-4 right-4 p-2 bg-white/90 text-gray-700 hover:text-primary rounded-lg shadow-sm border border-gray-200 transition-all opacity-0 group-hover:opacity-100 z-20"
                                                title="下载文档"
                                            >
                                                <Download size={18} />
                                            </a>
                                        </div>
                                    )}

                                    {/* Empty State */}
                                    {((activeTab === 'VIDEO' && !selectedChapter.videoUrl) || (activeTab === 'PDF' && !selectedChapter.pdfUrl)) && (
                                        <div className="w-full h-full flex flex-col items-center justify-center text-white/40 gap-3">
                                            <div className="p-4 bg-white/5 rounded-full">
                                                <Info size={32} />
                                            </div>
                                            <p>该章节暂无此内容</p>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-white/50">
                                    请选择章节
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Column: Sidebar (Sticky) */}
                    <div className="w-full lg:w-[320px] shrink-0 lg:sticky lg:top-6 bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden flex flex-col h-[600px] lg:h-[calc(100vh-200px)] min-h-[500px]">
                        <div className="p-4 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
                            <div>
                                <h3 className="font-bold text-gray-900 flex items-center gap-2">
                                    <Layers size={18} className="text-primary" /> 课程目录
                                </h3>
                                <p className="text-xs text-muted-foreground mt-0.5">共 {content.chapters.length} 讲</p>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
                            {content.chapters.map((chapter, index) => {
                                const isSelected = selectedChapter?.id === chapter.id
                                return (
                                    <button
                                        key={chapter.id}
                                        onClick={() => handleChapterChange(chapter)}
                                        className={`w-full text-left p-3 rounded-xl text-sm transition-all duration-200 group flex items-start gap-3 border border-transparent ${isSelected
                                            ? 'bg-primary/5 text-primary border-primary/10'
                                            : 'hover:bg-gray-50 text-gray-700 hover:border-gray-100'
                                            }`}
                                    >
                                        <div className={`mt-0.5 min-w-[20px] h-[20px] rounded-full flex items-center justify-center text-[10px] font-bold border transition-colors ${isSelected
                                            ? 'border-primary bg-primary text-white'
                                            : 'border-gray-200 text-gray-400 group-hover:border-primary/50 group-hover:text-primary'
                                            }`}>
                                            {index + 1}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className={`font-medium truncate ${isSelected ? 'text-primary' : 'text-gray-900'}`}>
                                                {chapter.title}
                                            </div>
                                            {chapter.description && (
                                                <div className="text-xs text-muted-foreground/80 truncate mt-0.5">{chapter.description}</div>
                                            )}
                                            <div className="flex items-center gap-2 mt-2">
                                                {chapter.videoUrl && (
                                                    <span className={`flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded ${isSelected ? 'bg-blue-100/50 text-blue-600' : 'bg-gray-100 text-gray-500'}`}>
                                                        <Video size={10} /> 视频
                                                    </span>
                                                )}
                                                {chapter.pdfUrl && (
                                                    <span className={`flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded ${isSelected ? 'bg-red-100/50 text-red-600' : 'bg-gray-100 text-gray-500'}`}>
                                                        <FileText size={10} /> 文档
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        {isSelected && <ChevronRight size={14} className="text-primary mt-1" />}
                                    </button>
                                )
                            })}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}
