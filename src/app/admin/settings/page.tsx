'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea' // Assuming we might add text area or just use Input for now
import { Loader2, Save, Plus, Trash2, LayoutTemplate } from 'lucide-react'

interface Feature {
    title: string
    description: string
    icon: string
}

export default function SettingsPage() {
    const [isLoading, setIsLoading] = useState(true)
    const [isSaving, setIsSaving] = useState(false)

    // Config State
    const [heroTitle, setHeroTitle] = useState('')
    const [heroSubtitle, setHeroSubtitle] = useState('')
    const [heroImage, setHeroImage] = useState('')
    const [features, setFeatures] = useState<Feature[]>([])

    // Fetch existing config
    useEffect(() => {
        const fetchConfig = async () => {
            try {
                const res = await fetch('/api/config')
                if (res.ok) {
                    const data = await res.json()
                    setHeroTitle(data['hero.title'] || '')
                    setHeroSubtitle(data['hero.subtitle'] || '')
                    setHeroImage(data['hero.image'] || '')

                    if (data['features']) {
                        try {
                            setFeatures(JSON.parse(data['features']))
                        } catch (e) {
                            console.error('Failed to parse features JSON', e)
                        }
                    } else {
                        // Default features if empty
                        setFeatures([
                            { title: '海量资源', description: '汇聚优质学习资料，全面覆盖', icon: 'Library' },
                            { title: '高效学习', description: '智能推荐算法，助力快速成长', icon: 'Zap' },
                            { title: '云端同步', description: '随时随地，多端同步学习进度', icon: 'Cloud' }
                        ])
                    }
                }
            } catch (error) {
                console.error('Failed to fetch config', error)
            } finally {
                setIsLoading(false)
            }
        }
        fetchConfig()
    }, [])

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSaving(true)

        try {
            const res = await fetch('/api/config', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    'hero.title': heroTitle,
                    'hero.subtitle': heroSubtitle,
                    'hero.image': heroImage,
                    'features': JSON.stringify(features)
                })
            })

            if (res.ok) {
                alert('设置保存成功！')
            } else {
                alert('保存失败')
            }
        } catch (error) {
            console.error(error)
            alert('保存出错')
        } finally {
            setIsSaving(false)
        }
    }

    const addFeature = () => {
        setFeatures([...features, { title: '', description: '', icon: '' }])
    }

    const removeFeature = (index: number) => {
        const newFeatures = [...features]
        newFeatures.splice(index, 1)
        setFeatures(newFeatures)
    }

    const updateFeature = (index: number, field: keyof Feature, value: string) => {
        const newFeatures = [...features]
        newFeatures[index][field] = value
        setFeatures(newFeatures)
    }

    if (isLoading) {
        return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" /></div>
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-purple-100 text-purple-600 rounded-xl">
                    <LayoutTemplate size={24} />
                </div>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900">平台配置</h1>
                    <p className="text-muted-foreground">自定义首页的标语、背景以及特色功能介绍。</p>
                </div>
            </div>

            <form onSubmit={handleSave} className="space-y-8">

                {/* Hero Section Config */}
                <div className="bg-white/60 backdrop-blur-xl rounded-2xl shadow-sm border border-white/20 p-8 space-y-6">
                    <h2 className="text-xl font-bold border-b pb-4 border-gray-100 flex items-center gap-2">
                        首页 Hero 区域
                    </h2>

                    <div className="space-y-2">
                        <Label>主标题 (Hero Title)</Label>
                        <Input
                            value={heroTitle}
                            onChange={(e) => setHeroTitle(e.target.value)}
                            placeholder="例如：探索知识的无限可能"
                            className="text-lg font-medium"
                        />
                        <p className="text-xs text-muted-foreground">首页最醒目的大标题。</p>
                    </div>

                    <div className="space-y-2">
                        <Label>副标题 (Hero Subtitle)</Label>
                        <Input
                            value={heroSubtitle}
                            onChange={(e) => setHeroSubtitle(e.target.value)}
                            placeholder="例如：打造您的专属个人知识库..."
                        />
                    </div>

                    <div className="space-y-2">
                        <Label>背景图片 URL (Hero Image)</Label>
                        <Input
                            value={heroImage}
                            onChange={(e) => setHeroImage(e.target.value)}
                            placeholder="https://..."
                        />
                        <p className="text-xs text-muted-foreground">留空则使用默认渐变背景。</p>
                    </div>
                </div>

                {/* Features Config */}
                <div className="bg-white/60 backdrop-blur-xl rounded-2xl shadow-sm border border-white/20 p-8 space-y-6">
                    <div className="flex items-center justify-between border-b pb-4 border-gray-100">
                        <h2 className="text-xl font-bold flex items-center gap-2">
                            平台特色 (Features)
                        </h2>
                        <Button type="button" variant="outline" size="sm" onClick={addFeature}>
                            <Plus size={16} className="mr-2" /> 添加特色
                        </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {features.map((feature, idx) => (
                            <div key={idx} className="bg-white/50 border border-gray-100 rounded-xl p-4 space-y-3 relative group">
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    className="absolute top-2 right-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                    onClick={() => removeFeature(idx)}
                                >
                                    <Trash2 size={16} />
                                </Button>

                                <div>
                                    <Label className="text-xs text-gray-500">标题</Label>
                                    <Input
                                        value={feature.title}
                                        onChange={(e) => updateFeature(idx, 'title', e.target.value)}
                                        className="h-8"
                                    />
                                </div>
                                <div>
                                    <Label className="text-xs text-gray-500">描述</Label>
                                    <Input
                                        value={feature.description}
                                        onChange={(e) => updateFeature(idx, 'description', e.target.value)}
                                        className="h-8"
                                    />
                                </div>
                                <div>
                                    <Label className="text-xs text-gray-500">图标 (Lucide Icon Name)</Label>
                                    <Input
                                        value={feature.icon}
                                        onChange={(e) => updateFeature(idx, 'icon', e.target.value)}
                                        placeholder="Library, Zap, Cloud..."
                                        className="h-8"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Save Button */}
                <div className="fixed bottom-6 right-6 z-50">
                    <Button
                        type="submit"
                        size="lg"
                        className="shadow-2xl shadow-primary/40 bg-primary hover:bg-primary/90 rounded-full px-8 py-6 text-lg"
                        disabled={isSaving}
                    >
                        {isSaving ? <Loader2 className="animate-spin mr-2" /> : <Save className="mr-2" />}
                        {isSaving ? '保存中...' : '保存配置'}
                    </Button>
                </div>
            </form>
        </div>
    )
}
