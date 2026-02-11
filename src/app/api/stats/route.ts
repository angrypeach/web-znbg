
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
    try {
        const contents = await prisma.content.findMany({
            select: {
                type: true,
                fileUrl: true
            }
        })

        let courseCount = 0
        let videoCount = 0
        let pdfCount = 0
        let pptCount = 0

        contents.forEach(item => {
            if (item.type === 'COURSE') {
                courseCount++
            } else if (item.type === 'VIDEO') {
                videoCount++
            } else if (item.type === 'PDF') {
                // Check extension for PPT
                if (item.fileUrl && /\.(ppt|pptx)$/i.test(item.fileUrl)) {
                    pptCount++
                } else {
                    pdfCount++
                }
            }
        })

        return NextResponse.json({
            courses: courseCount,
            videos: videoCount,
            pdfs: pdfCount,
            ppts: pptCount
        })

    } catch (error) {
        console.error('Stats fetch error:', error)
        return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 })
    }
}
