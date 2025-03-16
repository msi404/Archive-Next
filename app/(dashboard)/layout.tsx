import type { Metadata } from 'next'
import { Protected } from '@/app/_shared/ui'
import { DashboardShell } from '@/app/_shared/ui'
import '../_shared/styles/globals.css'

export const metadata: Metadata = {
	title: 'الارشفة الالكترونية',
	description: 'نظام الارشفة الالكترونة من شركة تطوير'
}

export default async function RootLayout({
	children
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<Protected>
			<DashboardShell>
				<section>{children}</section>
			</DashboardShell>
		</Protected>
	)
}
