'use client'
import { useState, type ReactNode, type FC, type CSSProperties } from 'react'
import { useMounted } from '@mantine/hooks'
import type { MenuProps } from 'antd'
import {LogoutOutlined, UserOutlined} from '@ant-design/icons'
import { Layout, Menu, Avatar, Dropdown, Typography, Space } from 'antd'
import { Show } from '@/app/_shared/ui'
import { items } from '@/app/_shared/config/sidebar.constants'
import { TatweerLogo } from '@/app/_shared/ui/TatweerLogo'
const { Header, Sider, Content } = Layout

const siderStyle: CSSProperties = {
	overflow: 'auto',
	height: '100vh',
	position: 'sticky',
	insetInlineStart: 0,
	top: 0,
	bottom: 0,
	scrollbarWidth: 'thin',
	scrollbarGutter: 'stable'
}

const userItems: MenuProps['items'] = [
	{
		label: (
			<Space>
				<UserOutlined/>
				<Typography>
					 الملف الشخصي
				</Typography>
			</Space>
		),
		key: '0'
	},
	{
		type: 'divider'
	},
	{
		label: (
			<Space>
				<LogoutOutlined/>
				<Typography>
					تسجيل الخروج
				</Typography>
			</Space>
		),
		key: '1'
	},
]

export const DashboardShell: FC<{ children: ReactNode }> = ({ children }) => {
	const mounted = useMounted()
	const [collapsed, setCollapsed] = useState(false)
	return (
		<Layout>
			<Header dir="ltr" style={{ display: 'flex', alignItems: 'center' }}>
				<TatweerLogo />
				<Dropdown
					className="hover:cursor-pointer"
					menu={{ items: userItems }}
					trigger={['click']}
				>
					<Avatar style={{ backgroundColor: '#87d068' }} size={50}>
						المحرر
					</Avatar>
				</Dropdown>
			</Header>
			<Layout>
				<Sider
					style={siderStyle}
					collapsible
					collapsed={collapsed}
					onCollapse={(value) => setCollapsed(value)}
				>
					<Menu
						mode="inline"
						defaultSelectedKeys={['1']}
						style={{ height: '100%', borderRight: 0 }}
						theme="dark"
						items={items}
					/>
				</Sider>
				<Show when={mounted}>
					<Layout style={{ padding: '0 24px 24px' }}>
						<Content style={{ margin: '24px 16px 0', overflow: 'initial' }}>
							{children}
						</Content>
					</Layout>
				</Show>
			</Layout>
		</Layout>
	)
}
