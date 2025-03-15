'use client'
import { type ReactNode, type FC } from 'react'
import { Layout} from 'antd'
const {Content } = Layout

export const AppShell: FC<{ children: ReactNode }> = ({ children }) => {
	return (
			<Layout style={{ padding: '0 24px 24px', minHeight: '100vh'}}>
						<Content style={{ margin: '24px 16px 0', overflow: 'initial' }}>
							{children}
						</Content>
		</Layout>
	)
}
