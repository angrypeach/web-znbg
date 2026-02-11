'use client'

import { useEffect, useState, Suspense } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { LayoutGrid, Loader2 } from 'lucide-react'
import CourseCard from '@/components/CourseCard'

interface CourseType {
    id: number
    name: string
    icon?: string | null
    _count: { contents: number }
}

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

function CoursesContent() {
    const searchParams = useSearchParams()
    const categoryParam = searchParams.get('category')

    const [types, setTypes] = useState<CourseType[]>([])
    const [contents, setContents] = useState<Content[]>([])
    const [selectedType, setSelectedType] = useState<number | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [typesRes, contentsRes] = await Promise.all([
                    fetch('/api/types'),
                    fetch('/api/contents')
                ])

                const typesData = await typesRes.json()
                const contentsData = await contentsRes.json()

                if (Array.isArray(typesData)) {
                    setTypes(typesData)
                    // Handle Type Filter from URL only if we have valid types
                    if (categoryParam) {
                        const matchedType = typesData.find(t => t.name === categoryParam)
                        if (matchedType) {
                            setSelectedType(matchedType.id)
                        }
                    }
                } else {
                    console.error('Types data is not an array:', typesData)
                    setTypes([])
                }

                if (Array.isArray(contentsData)) {
                    setContents(contentsData)
                } else {
                    console.error('Contents data is not an array:', contentsData)
                    setContents([])
                }

            } catch (error) {
                console.error('Failed to fetch data:', error)
                setTypes([])
                setContents([])
            } finally {
                setIsLoading(false)
            }
        }

        fetchData()
    }, [categoryParam])

    const filteredContents = selectedType
        ? contents.filter(c => c.courseTypeId === selectedType)
        : contents

    // Filter out DRAFT content for public view
    const displayContents = filteredContents.filter(c => c.status === 'PUBLISHED')

    return (
        <div className="min-h-screen bg-background font-sans">

            {/* Top Navigation - Classification Table */}
            <header className="sticky top-0 z-50 border-b border-white/20 bg-white/70 backdrop-blur-2xl supports-[backdrop-filter]:bg-white/60 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row items-center justify-between h-auto md:h-20 py-4 gap-4">

                        {/* Construction Units */}
                        <div className="flex items-center gap-3 self-start md:self-auto">
                            <Link href="/" className="flex flex-col justify-center gap-1 hover:opacity-80 transition-opacity">
                                <div className="flex flex-wrap items-center gap-x-3 text-sm md:text-base font-bold text-slate-900 leading-tight">
                                    <span>国防科技大学计算机学院</span>
                                    <span className="hidden md:inline w-1 h-1 rounded-full bg-slate-300"></span>
                                    <span>启元实验室</span>
                                    <span className="hidden md:inline w-1 h-1 rounded-full bg-slate-300"></span>
                                    <span>XXXXXX大队</span>
                                </div>
                            </Link>
                        </div>

                        {/* Horizontal Scrollable Categories */}
                        <div className="w-full md:w-auto overflow-x-auto no-scrollbar pb-2 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => setSelectedType(null)}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${selectedType === null
                                        ? 'bg-primary text-white shadow-md shadow-primary/25'
                                        : 'bg-white/50 text-gray-600 hover:bg-white hover:text-gray-900 border border-transparent hover:border-gray-200'
                                        }`}
                                >
                                    <LayoutGrid size={16} />
                                    全部课程
                                </button>

                                {types.map(type => (
                                    <button
                                        key={type.id}
                                        onClick={() => setSelectedType(type.id)}
                                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${selectedType === type.id
                                            ? 'bg-primary text-white shadow-md shadow-primary/25'
                                            : 'bg-white/50 text-gray-600 hover:bg-white hover:text-gray-900 border border-transparent hover:border-gray-200'
                                            }`}
                                    >
                                        {/* Use icon logic if available, or default */}
                                        <span>{type.name}</span>
                                        <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${selectedType === type.id ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-600'}`}>
                                            {type._count?.contents || 0}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </header>


            {/* Main Content Area */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

                {/* Header Section */}
                <div className="mb-10 animate-in fade-in-50 slide-in-from-bottom-2 duration-500">
                    <div className="flex flex-col gap-2">
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                            {selectedType ? types.find(t => t.id === selectedType)?.name : '课程库'}
                        </h2>
                        <p className="text-muted-foreground">
                            共找到 {displayContents.length} 个相关学习资源
                        </p>
                    </div>
                </div>

                {isLoading ? (
                    <div className="flex flex-col items-center justify-center py-32 space-y-4">
                        <Loader2 className="animate-spin text-primary" size={48} />
                        <p className="text-muted-foreground animate-pulse">正在加载精彩内容...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {displayContents.map((content, idx) => (
                            <CourseCard key={content.id} content={content} index={idx} />
                        ))}
                    </div>
                )}
            </main>
        </div>
    )
}

export default function CoursesPageClient() {
    return (
        <Suspense fallback={
            <div className="flex items-center justify-center min-h-screen">
                <Loader2 className="animate-spin" />
            </div>
        }>
            <CoursesContent />
        </Suspense>
    )
}
