
import { Metadata } from 'next'
import HomePageClient from './HomePageClient'

export const metadata: Metadata = {
  title: '首页',
}

export default function HomePage() {
  return <HomePageClient />
}
