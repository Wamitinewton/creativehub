import type { ReactNode } from 'react'
import { Navbar } from './Navbar'
import { Footer } from './Footer'

interface PageWrapperProps {
  children: ReactNode
}

export function PageWrapper({ children }: PageWrapperProps) {
  return (
    <div className="min-h-screen flex flex-col bg-cloud-dancer">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
