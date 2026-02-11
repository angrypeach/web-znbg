import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
    try {
        const types = await prisma.courseType.findMany({
            orderBy: { createdAt: 'desc' },
            include: {
                _count: {
                    select: { contents: true }
                }
            }
        })
        return NextResponse.json(types)
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch course types' }, { status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { name, description, icon } = body

        if (!name) {
            return NextResponse.json({ error: 'Name is required' }, { status: 400 })
        }

        const newType = await prisma.courseType.create({
            data: {
                name,
                description,
                icon,
            },
        })

        return NextResponse.json(newType, { status: 201 })
    } catch (error: any) {
        console.error('Error creating type:', error)
        if (error instanceof Error) {
            console.error('Stack:', error.stack)
        }
        if (error.code === 'P2002') {
            return NextResponse.json({ error: '分类名称已存在 (Name already exists)' }, { status: 409 })
        }
        return NextResponse.json({ error: `创建分类失败: ${error.message}` }, { status: 500 })
    }
}
