
import { NextRequest, NextResponse } from 'next/server'
import { readFile, stat } from 'fs/promises'
import path from 'path'
import { Stats } from 'fs'

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ slug: string[] }> }
) {
    const { slug } = await params
    const filename = slug.join('/')
    const filePath = path.join(process.cwd(), 'data/uploads', filename)

    try {
        const stats: Stats = await stat(filePath)
        if (!stats.isFile()) {
            return new NextResponse('Not found', { status: 404 })
        }

        const fileBuffer = await readFile(filePath)

        // Determine content type
        let contentType = 'application/octet-stream'
        const ext = path.extname(filename).toLowerCase()
        if (ext === '.pdf') contentType = 'application/pdf'
        else if (ext === '.mp4') contentType = 'video/mp4'
        else if (ext === '.png') contentType = 'image/png'
        else if (ext === '.jpg' || ext === '.jpeg') contentType = 'image/jpeg'
        else if (ext === '.ppt' || ext === '.pptx') contentType = 'application/vnd.ms-powerpoint'

        const headers = new Headers()
        headers.set('Content-Type', contentType)
        headers.set('Content-Length', stats.size.toString())

        // Only set cache headers for immutable content if needed, but for now keep it simple
        headers.set('Cache-Control', 'public, max-age=31536000, immutable')

        return new NextResponse(fileBuffer, { status: 200, headers })
    } catch (error) {
        console.error('Error serving file:', error)
        return new NextResponse('File not found', { status: 404 })
    }
}
