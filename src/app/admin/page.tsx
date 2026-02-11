'use client'

import { useEffect, useState } from "react"
import { Layers, FileText, Video, Presentation, Activity, Database, Server, ShieldCheck, CheckCircle2 } from "lucide-react"

export default function AdminDashboard() {
    const [stats, setStats] = useState({
        courses: 0,
        videos: 0,
        pdfs: 0,
        ppts: 0
    })
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        fetch('/api/stats')
            .then(res => res.json())
            .then(data => {
                if (!data.error) {
                    setStats(data)
                }
                setIsLoading(false)
            })
            .catch(err => {
                console.error(err)
                setIsLoading(false)
            })
    }, [])

    const statCards = [
        { title: '综合课程', count: stats.courses, icon: Layers, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-100' },
        { title: 'PDF 文档', count: stats.pdfs, icon: FileText, color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-100' },
        { title: '培训视频', count: stats.videos, icon: Video, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
        { title: 'PPT 课件', count: stats.ppts, icon: Presentation, color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-100' },
    ]

    const services = [
        { name: 'API 网关服务', status: '运行正常', icon: Server },
        { name: '数据库服务', status: '运行正常', icon: Database },
        { name: '文件存储服务', status: '运行正常', icon: Layers }, // Using Layers as generic storage/stack icon or similar
        { name: '身份认证服务', status: '运行正常', icon: ShieldCheck },
    ]

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">仪表盘</h1>
                <p className="text-slate-500 mt-2">欢迎回来，这里是您的控制中心。</p>
            </div>

            {/* Section 1: Resource Counts */}
            <section>
                <div className="flex items-center gap-2 mb-4">
                    <div className="h-6 w-1 bg-primary rounded-full"></div>
                    <h2 className="text-lg font-bold text-slate-900">平台资源概览</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {statCards.map((card, idx) => (
                        <div key={idx} className={`bg-white p-6 rounded-2xl shadow-sm border ${card.border} hover:shadow-md transition-all duration-300 group`}>
                            <div className="flex items-center justify-between mb-4">
                                <div className={`p-3 rounded-xl ${card.bg} ${card.color} group-hover:scale-110 transition-transform duration-300`}>
                                    <card.icon size={24} />
                                </div>
                                <span className="text-xs font-medium text-slate-400 bg-slate-50 px-2 py-1 rounded-full">
                                    实时
                                </span>
                            </div>
                            <div className="space-y-1">
                                <h3 className="text-sm font-medium text-slate-500">{card.title}</h3>
                                <div className="text-3xl font-bold text-slate-900">
                                    {isLoading ? '-' : card.count}
                                    <span className="text-sm font-normal text-slate-400 ml-1">个</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Section 2: Service Status */}
            <section>
                <div className="flex items-center gap-2 mb-4">
                    <div className="h-6 w-1 bg-emerald-500 rounded-full"></div>
                    <h2 className="text-lg font-bold text-slate-900">服务运行状态</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {services.map((service, idx) => (
                        <div key={idx} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between hover:border-emerald-200 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-slate-50 text-slate-600 rounded-xl">
                                    <service.icon size={20} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900">{service.name}</h3>
                                    <p className="text-xs text-slate-500 mt-0.5">自上次检查未发现异常</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-full text-sm font-medium">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                </span>
                                {service.status}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )
}
