'use client'
import { useState, type ReactNode, type FC, type CSSProperties } from 'react'
import { useDispatch } from 'react-redux'
import { useMounted } from '@mantine/hooks'
import { logout } from '@/app/_shared/lib/features/authSlice'
import type { MenuProps } from 'antd'
import { LogoutOutlined, UserOutlined } from '@ant-design/icons'
import { Layout, Menu, Avatar, Dropdown, Typography, Space, App } from 'antd'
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

export const DashboardShell: FC<{ children: ReactNode }> = ({ children }) => {
	const { message } = App.useApp()
	const dispatch = useDispatch()
	const mounted = useMounted()
	const [collapsed, setCollapsed] = useState(false)

	const onLogout = () => {
		dispatch(logout())
		message.success('تم تسجيل الخروج بنجاح')
	}

	const userItems: MenuProps['items'] = [
		{
			label: (
				<Space>
					<UserOutlined />
					<Typography>الملف الشخصي</Typography>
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
					<LogoutOutlined />
					<Typography>تسجيل الخروج</Typography>
				</Space>
			),
			key: '1',
			onClick: onLogout
		}
	]
	return (
		<Layout>
			<Header
				dir="ltr"
				style={{
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'space-between'
				}}
			>
				<Dropdown
					className="hover:cursor-pointer"
					menu={{ items: userItems }}
					trigger={['click']}
				>
					<Avatar style={{ backgroundColor: '#87d068' }} size={40}>
						Mo
					</Avatar>
				</Dropdown>
				<TatweerLogo />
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
