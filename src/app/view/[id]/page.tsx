import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import { ArrowLeft, FileText, Download, Video, Layers } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import CourseViewLayout from '@/components/CourseViewLayout'

// This is a Server Component
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const content = await prisma.content.findUnique({
        where: { id: parseInt(id) }
    })

    return {
        title: content ? `${content.title} - 课程详情` : '课程详情',
    }
}

export default async function ViewContentPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    if (!id) return notFound()

    const content = await prisma.content.findUnique({
        where: { id: parseInt(id) },
        include: {
            courseType: true,
            chapters: {
                orderBy: { id: 'asc' }
            }
        }
    })

    if (!content) return notFound()

    if (!content) return notFound()

    // Normalize content for CourseViewLayout
    // If it's a single file (PDF/VIDEO/PPT) without chapters, create a synthetic chapter
    const normalizedContent = {
        ...content,
        chapters: content.chapters && content.chapters.length > 0 ? content.chapters : [{
            id: content.id,
            title: content.title,
            description: content.description || '',
            videoUrl: content.type === 'VIDEO' ? content.fileUrl : '',
            pdfUrl: (content.type === 'PDF' || content.type === 'DOCUMENT') && !content.fileUrl.match(/\.(ppt|pptx)$/i) ? content.fileUrl : '',
            pptUrl: (content.type === 'PDF' || content.type === 'DOCUMENT' || content.type === 'PPT') && content.fileUrl.match(/\.(ppt|pptx)$/i) ? content.fileUrl : ''
        }]
    }

    return (
        <div className="min-h-screen bg-transparent font-sans flex flex-col">
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>

            <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-white/70 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60">
                <div className="container max-w-7xl mx-auto flex h-16 items-center justify-between px-4">
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="p-2 rounded-lg bg-gray-100 group-hover:bg-primary/10 transition-colors">
                            <ArrowLeft size={18} className="text-gray-600 group-hover:text-primary transition-colors" />
                        </div>
                        <span className="font-medium text-gray-700 group-hover:text-primary transition-colors">返回学习中心</span>
                    </Link>
                    <div className="flex items-center gap-2">
                        <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${content.type === 'VIDEO' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                            content.type === 'COURSE' ? 'bg-purple-50 text-purple-700 border-purple-100' :
                                'bg-red-50 text-red-700 border-red-100'
                            }`}>
                            {content.type === 'VIDEO' ? <Video size={12} /> :
                                content.type === 'COURSE' ? <Layers size={12} /> :
                                    <FileText size={12} />}
                            {content.type === 'COURSE' ? '综合课程' : (content.type === 'DOCUMENT' || content.type === 'PDF') ? '文档' : content.type}
                        </span>
                        <span className="text-sm font-medium text-muted-foreground bg-gray-100/50 px-3 py-1 rounded-full">{content.courseType.name}</span>
                    </div>
                </div>
            </header>

            <CourseViewLayout content={normalizedContent as any} />
        </div>
    )
}
