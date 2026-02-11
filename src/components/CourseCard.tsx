'use client'

import { useState } from 'react'
import Link from 'next/link'
import { FileText, Video, PlayCircle, Layers, Presentation } from 'lucide-react'

// Reuse the interface, or import it if shared (currently defining locally for simplicity as it was in page.tsx)
interface Content {
    id: number
    title: string
    description?: string
    type: 'PDF' | 'VIDEO' | 'COURSE'
    courseTypeId: number
    createdAt: string
    courseType: { name: string }
    fileUrl: string
    status: string
}

interface CourseCardProps {
    content: Content
    index: number
}

export default function CourseCard({ content, index }: CourseCardProps) {
    const [videoError, setVideoError] = useState(false)
    const [isPlaying, setIsPlaying] = useState(false)

    // Helper to determine if we should try to show video
    const showVideo = content.type === 'VIDEO' && !videoError

    return (
        <Link
            href={`/view/${content.id}`}
            className="group block animate-in fade-in-50 slide-in-from-bottom-5 duration-500 fill-mode-backwards"
            style={{ animationDelay: `${index * 50}ms` }}
        >
            <div className="bg-white/60 backdrop-blur-xl rounded-2xl border border-white/40 overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col group-hover:border-primary/20">
                <div className={`h-48 relative overflow-hidden flex items-center justify-center ${showVideo
                    ? 'bg-gradient-to-br from-slate-900 to-slate-800'
                    : content.type === 'COURSE'
                        ? 'bg-gradient-to-br from-violet-50 to-purple-100'
                        : content.fileUrl.match(/\.(ppt|pptx)$/i)
                            ? 'bg-gradient-to-br from-orange-50 to-amber-100'
                            : 'bg-gradient-to-br from-red-50 to-rose-100'
                    }`}>

                    {/* Decorative Pattern */}
                    <div className="absolute inset-0 bg-grid-white/5 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]"></div>

                    {showVideo ? (
                        <>
                            <video
                                src={content.fileUrl}
                                className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                                muted
                                loop
                                playsInline
                                // IMPORTANT: Use metadata to allow checking valid source without downloading full video
                                preload="metadata"
                                onMouseEnter={(e) => {
                                    e.currentTarget.play().catch(() => {
                                        // If play fails (e.g. not loaded), just ignore or handle
                                        setVideoError(true)
                                    })
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.pause()
                                    e.currentTarget.currentTime = 0
                                }}
                                onError={() => setVideoError(true)}
                            />
                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300 pointer-events-none"></div>
                            <div className="relative z-10 text-white opacity-90 group-hover:opacity-0 group-hover:scale-110 transition-all duration-300 shadow-2xl rounded-full bg-black/30 backdrop-blur-sm p-4 ring-1 ring-white/20 pointer-events-none">
                                <PlayCircle size={40} className="fill-white/20" />
                            </div>
                        </>
                    ) : (
                        // Fallback Icons based on type
                        <>
                            {content.type === 'VIDEO' ? (
                                // This is the fallback for VIDEO when videoError is true
                                <div className="relative z-10 text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 shadow-2xl rounded-full bg-white/10 backdrop-blur-sm p-4 ring-1 ring-white/20">
                                    <PlayCircle size={40} className="fill-white/20" />
                                </div>
                            ) : content.type === 'COURSE' ? (
                                <div className="relative z-10 shadow-xl group-hover:scale-105 transition-transform duration-300">
                                    <Layers className="text-purple-500 drop-shadow-lg" size={64} strokeWidth={1.5} />
                                </div>
                            ) : content.fileUrl.match(/\.(ppt|pptx)$/i) ? (
                                <div className="relative z-10 shadow-xl group-hover:scale-105 transition-transform duration-300">
                                    <Presentation className="text-orange-500 drop-shadow-lg" size={64} strokeWidth={1.5} />
                                </div>
                            ) : (
                                <div className="relative z-10 shadow-xl group-hover:scale-105 transition-transform duration-300">
                                    <FileText className="text-red-500 drop-shadow-lg" size={64} strokeWidth={1.5} />
                                </div>
                            )}
                        </>
                    )}

                    <div className="absolute top-3 right-3 z-20">
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full backdrop-blur-md border shadow-sm ${content.type === 'VIDEO'
                            ? 'bg-blue-500/10 border-blue-500/20 text-blue-500'
                            : content.type === 'COURSE'
                                ? 'bg-purple-500/10 border-purple-500/20 text-purple-500'
                                : content.fileUrl.match(/\.(ppt|pptx)$/i)
                                    ? 'bg-orange-500/10 border-orange-500/20 text-orange-500'
                                    : 'bg-red-500/10 border-red-500/20 text-red-500'
                            }`}>
                            {content.type === 'VIDEO' ? 'VIDEO' : content.type === 'COURSE' ? 'COURSE' : content.fileUrl.match(/\.(ppt|pptx)$/i) ? 'PPT' : 'PDF'}
                        </span>
                    </div>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 mb-3">
                        <span className="text-[10px] font-semibold tracking-wide text-primary uppercase bg-primary/5 px-2 py-0.5 rounded-md border border-primary/10">
                            {content.courseType.name}
                        </span>
                        <span className="text-[10px] text-muted-foreground ml-auto">
                            {new Date(content.createdAt).toLocaleDateString()}
                        </span>
                    </div>

                    <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-2 leading-tight group-hover:text-primary transition-colors">
                        {content.title}
                    </h3>

                    <p className="text-sm text-gray-500 line-clamp-2 mb-4 leading-relaxed">
                        {content.description || '暂无描述'}
                    </p>

                    <div className="mt-auto pt-4 border-t border-dashed border-gray-200 flex items-center text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                        {content.type === 'VIDEO' ? '立即观看' : '立即阅读'} →
                    </div>
                </div>
            </div>
        </Link>
    )
}
