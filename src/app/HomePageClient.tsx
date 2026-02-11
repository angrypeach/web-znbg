'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import * as LucideIcons from 'lucide-react'

interface PlatformConfig {
    'hero.title': string
    'hero.subtitle': string
    'hero.image': string
    'features': string // JSON string
}

interface CourseType {
    id: number
    name: string
    description?: string
    icon?: string
}

export default function HomePageClient() {
    // Config State
    const [config, setConfig] = useState<PlatformConfig>({
        'hero.title': '探索知识的无限可能',
        'hero.subtitle': '打造您的专属个人知识库，开启高效学习之旅',
        'hero.image': '',
        'features': '[]'
    })

    const [courseTypes, setCourseTypes] = useState<CourseType[]>([])

    useEffect(() => {
        // Fetch Config
        fetch('/api/config').then(res => res.json()).then((configData) => {
            if (configData && !configData.error) {
                setConfig(prev => ({ ...prev, ...configData }))
            }
        })

        // Fetch Course Types
        fetch('/api/types').then(res => res.json()).then(data => {
            if (Array.isArray(data)) {
                setCourseTypes(data)
            }
        })
    }, [])

    const isImageUrl = (url?: string) => {
        if (!url) return false
        return url.startsWith('/') || url.startsWith('http')
    }

    const renderIcon = (iconNameOrUrl?: string) => {
        if (!iconNameOrUrl) return <LucideIcons.Library size={24} />

        if (isImageUrl(iconNameOrUrl)) {
            return <img src={iconNameOrUrl} alt="icon" className="w-10 h-10 object-contain" />
        }

        // Attempt to render Lucide Icon
        const IconComponent = (LucideIcons as any)[iconNameOrUrl]
        if (IconComponent) {
            return <IconComponent size={24} />
        }

        // Fallback if it's text/emoji
        return <span className="text-2xl">{iconNameOrUrl}</span>
    }

    return (

        <div className="min-h-screen bg-slate-50 font-sans selection:bg-indigo-500/20">
            {/* Top Header - Glass & Tech */}
            <header className="fixed top-0 w-full z-50 bg-white/60 backdrop-blur-xl border-b border-indigo-100/50 shadow-[0_4px_30px_rgba(0,0,0,0.03)] transition-all duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                    <div className="flex flex-col justify-center">
                        <div className="flex flex-wrap items-center gap-x-3 text-sm font-bold text-slate-800 leading-tight tracking-tight">
                            <span>国防科技大学计算机学院</span>
                            <span className="hidden md:inline w-1 h-1 rounded-full bg-slate-300"></span>
                            <span>启元实验室</span>
                            <span className="hidden md:inline w-1 h-1 rounded-full bg-slate-300"></span>
                            <span>XXXXXX大队</span>
                        </div>
                    </div>

                    <Link href="/courses" className="group relative px-6 py-2.5 rounded-full bg-slate-900 text-white font-medium text-sm overflow-hidden shadow-lg hover:shadow-[0_0_20px_rgba(15,23,42,0.3)] hover:-translate-y-0.5 transition-all duration-300">
                        <span className="relative z-10 flex items-center gap-2">
                            进入学习平台 <LucideIcons.ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </span>
                        <div className="absolute inset-0 z-0 bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </Link>
                </div>
            </header>

            {/* Main Content - Single Page Layout */}
            <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
                {/* Tech Background */}
                <div className="absolute inset-0 -z-20 overflow-hidden">
                    {config['hero.image'] ? (
                        <div
                            className="absolute inset-0 bg-cover bg-center opacity-30 blur-sm scale-105 animate-in fade-in duration-1000"
                            style={{ backgroundImage: `url(${config['hero.image']})` }}
                        />
                    ) : (
                        <div className="absolute inset-0 bg-slate-50">
                            {/* Aurora Orbs - Subtle & Modern */}
                            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-400/10 blur-[100px] animate-pulse" />
                            <div className="absolute top-[30%] right-[-5%] w-[30%] h-[50%] rounded-full bg-indigo-500/10 blur-[100px] animate-pulse delay-700" />

                            {/* Tech Grid & Beams */}
                            <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />

                            <div className="absolute top-0 left-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-indigo-500/20 to-transparent" />
                            <div className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-indigo-500/20 to-transparent" />

                            {/* Floating Circuit Accents */}
                            <svg className="absolute top-32 left-10 w-64 h-64 opacity-[0.05]" viewBox="0 0 100 100">
                                <path d="M10 10 H 50 V 50 H 90" fill="none" stroke="currentColor" strokeWidth="1" />
                                <circle cx="10" cy="10" r="2" fill="currentColor" />
                                <circle cx="90" cy="50" r="2" fill="currentColor" />
                            </svg>
                        </div>
                    )}
                </div>

                {/* Content Container */}
                <div className="container px-4 text-center relative z-10 max-w-6xl flex flex-col items-center gap-12 pt-10">

                    {/* Text Area */}
                    <div className="space-y-8 flex flex-col items-center">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-200 bg-white/50 backdrop-blur-sm text-sm text-indigo-800 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
                            <span className="flex h-2 w-2 rounded-full bg-indigo-600 mr-2 animate-pulse"></span>
                            全新学习平台上线
                        </div>

                        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 drop-shadow-sm animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200 text-balance leading-tight">
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-indigo-800 to-slate-900">
                                {config['hero.title'] || '探索知识的无限可能'}
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto font-normal leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
                            {config['hero.subtitle'] || '构建新一代智能化个人知识库体系，赋能高效学习与科研创新'}
                        </p>
                    </div>

                    {/* Cards Grid - Modern Cards */}
                    {courseTypes.length > 0 ? (
                        <div className={`w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-${Math.min(courseTypes.length, 4)} gap-6 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500`}>
                            {courseTypes.map((type, idx) => (
                                <Link
                                    key={type.id}
                                    href={`/courses?category=${type.name}`}
                                    className="group relative bg-white rounded-2xl p-6 shadow-[0_2px_10px_rgba(0,0,0,0.04)] border border-slate-100 hover:border-indigo-100 hover:shadow-[0_10px_40px_rgba(79,70,229,0.1)] hover:-translate-y-1 transition-all duration-300 text-left flex flex-col items-start overflow-hidden"
                                >
                                    <div className="h-12 w-12 rounded-xl bg-slate-50 text-slate-600 flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 shadow-inner group-hover:shadow-lg group-hover:shadow-indigo-500/30">
                                        {renderIcon(type.icon)}
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-indigo-700 transition-colors">{type.name}</h3>
                                    <p className="text-sm text-slate-500 line-clamp-2">
                                        {type.description || '暂无描述'}
                                    </p>

                                    {/* Tech Corner Accent */}
                                    <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-transparent via-transparent to-indigo-50/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="text-slate-500 animate-in fade-in delay-500">
                            正在加载课程分类...
                        </div>
                    )}

                </div>
            </section>
        </div>
    )
}
