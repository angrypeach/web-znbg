import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id: idString } = await params
        const id = parseInt(idString)
        const content = await prisma.content.findUnique({
            where: { id },
            include: {
                courseType: true,
                chapters: {
                    orderBy: { id: 'asc' }
                }
            }
        })

        if (!content) {
            return NextResponse.json({ error: 'Content not found' }, { status: 404 })
        }

        return NextResponse.json(content)
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch content' }, { status: 500 })
    }
}

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id: idString } = await params
        const id = parseInt(idString)
        const body = await request.json()
        const { title, description, type, fileUrl, courseTypeId, status, chapters } = body

        const updatedContent = await prisma.content.update({
            where: { id },
            data: {
                title,
                description,
                type,
                fileUrl,
                courseTypeId: courseTypeId ? parseInt(courseTypeId.toString()) : undefined,
                status,
                chapters: chapters ? {
                    deleteMany: {},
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

        return NextResponse.json(updatedContent)
    } catch (error: any) {
        console.error("Update error detailed:", error)
        return NextResponse.json({ error: `Failed to update content: ${error.message || error}` }, { status: 500 })
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id: idString } = await params
        const id = parseInt(idString)
        await prisma.content.delete({
            where: { id },
        })

        return NextResponse.json({ message: 'Content deleted successfully' })
    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete content' }, { status: 500 })
    }
}
