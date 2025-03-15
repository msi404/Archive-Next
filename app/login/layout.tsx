import type { Metadata } from 'next'
import { AppShell } from '@/app/_shared/ui';
import '@ant-design/v5-patch-for-react-19'
import '../_shared/styles/globals.css'

export const metadata: Metadata = {
	title: 'برنامج المراقب',
	description: 'برنامج المراقب الخاص بادارة العملية الانتخابية.'
}

export default function RootLayout({
	children
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<AppShell>
			<section>{children}</section>
		</AppShell>
	)
}
