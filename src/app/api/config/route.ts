import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
    try {
        const configs = await prisma.platformConfig.findMany()
        // Convert to Key:Value map for easier frontend consumption
        const configMap = configs.reduce((acc, curr) => {
            acc[curr.key] = curr.value
            return acc
        }, {} as Record<string, string>)

        return NextResponse.json(configMap)
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch config' }, { status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json() // Expects { key: value, key2: value2 }

        // Loop through keys and upsert
        const updatePromises = Object.entries(body).map(([key, value]) => {
            return prisma.platformConfig.upsert({
                where: { key },
                update: { value: String(value) },
                create: { key, value: String(value), type: 'text' } // Default type text for now
            })
        })

        await prisma.$transaction(updatePromises)

        return NextResponse.json({ message: 'Config updated' })
    } catch (error) {
        console.error('Config update error:', error)
        return NextResponse.json({ error: 'Failed to update config' }, { status: 500 })
    }
}
