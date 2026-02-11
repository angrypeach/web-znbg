import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url)
    const typeId = searchParams.get('typeId')
    const type = searchParams.get('type') // "PDF" or "VIDEO"
    const includeHidden = searchParams.get('includeHidden') === 'true'

    try {
        const where: any = {}
        if (typeId) where.courseTypeId = parseInt(typeId)
        if (type) where.type = type

        // Default to showing only PUBLISHED content, unless admin requests hidden
        if (!includeHidden) {
            where.status = 'PUBLISHED'
        }

        const contents = await prisma.content.findMany({
            where,
            orderBy: { createdAt: 'desc' },
            include: {
                courseType: true
            }
        })
        return NextResponse.json(contents)
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch contents' }, { status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { title, description, type, fileUrl, courseTypeId, status, chapters } = body

        if (!title || !type || !courseTypeId) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
        }

        // For non-course types, fileUrl is likely required. For COURSE, it might be optional or strictly relying on chapters. 
        // We'll trust the frontend sends a dummy URL or empty string if not needed, or relax here.

        const newContent = await prisma.content.create({
            data: {
                title,
                description,
                type,
                fileUrl: fileUrl || '', // Allow empty for COURSE if validated elsewhere or passed as empty
                courseTypeId: parseInt(courseTypeId.toString()),
                status: status || 'PUBLISHED',
                chapters: chapters && chapters.length > 0 ? {
                    create: chapters.map((ch: any) => ({
                        title: ch.title,
                        description: ch.description,
                        videoUrl: ch.videoUrl,
                        pdfUrl: ch.pdfUrl,
                        pptUrl: ch.pptUrl
                    }))
                } : undefined
            },
        })

        return NextResponse.json(newContent, { status: 201 })
    } catch (error) {
        return NextResponse.json({ error: `Failed to create content: ${(error as Error).message}` }, { status: 500 })
    }
}
