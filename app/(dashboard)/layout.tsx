import type { Metadata } from 'next'
import { DashboardShell } from '@/app/_shared/ui'
import '../_shared/styles/globals.css'

export const metadata: Metadata = {
	title: 'برنامج المراقب',
	description: 'برنامج المراقب الخاص بادارة العملية الانتخابية.'
}

export default async function RootLayout({
	children
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<DashboardShell>
			<section>{children}</section>
		</DashboardShell>
	)
}
