import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id: idStr } = await params
        const id = parseInt(idStr)
        if (isNaN(id)) {
            return NextResponse.json({ error: 'Invalid ID' }, { status: 400 })
        }

        // Use transaction to ensure data integrity
        await prisma.$transaction(async (tx) => {
            // 1. Delete all contents associated with this type
            // Note: Chapters are automatically deleted due to Cascade on Content->Chapter relation
            await tx.content.deleteMany({
                where: { courseTypeId: id }
            })

            // 2. Delete the type itself
            await tx.courseType.delete({
                where: { id }
            })
        })

        return NextResponse.json({ message: 'Deleted successfully' })
    } catch (error) {
        console.error('Failed to delete course type:', error)
        return NextResponse.json(
            { error: 'Failed to delete course type' },
            { status: 500 }
        )
    }
}

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id: idStr } = await params
        const id = parseInt(idStr)
        const body = await request.json()
        const { name, description, icon } = body

        if (isNaN(id)) {
            return NextResponse.json({ error: 'Invalid ID' }, { status: 400 })
        }

        const updatedType = await prisma.courseType.update({
            where: { id },
            data: {
                name,
                description,
                icon
            }
        })

        return NextResponse.json(updatedType)
    } catch (error) {
        console.error('Failed to update course type:', error)
        return NextResponse.json(
            { error: 'Failed to update course type' },
            { status: 500 }
        )
    }
}
