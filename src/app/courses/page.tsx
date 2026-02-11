
import { Metadata } from 'next'
import CoursesPageClient from './CoursesPageClient'

export const metadata: Metadata = {
    title: '学习平台',
}

export default function CoursesPage() {
    return <CoursesPageClient />
}
