'use client'
import { useState, type ReactNode,  type FC, type CSSProperties } from 'react'
import { Layout, Menu, theme } from 'antd'
import {items} from '@/app/_shared/config/sidebar.constants'
import { TatweerLogo } from '@/app/_shared/ui/TatweerLogo'
import React from 'react';

const { Header, Sider, Footer, Content } = Layout

const siderStyle: CSSProperties = {
	overflow: 'auto',
	height: '100vh',
	position: 'sticky',
	insetInlineStart: 0,
	top: 0,
	bottom: 0,
	scrollbarWidth: 'thin',
	scrollbarGutter: 'stable',
 };
 
export const AppShell: FC<{children: ReactNode}> = ({children}) =>
{
	const [collapsed, setCollapsed] = useState(false);
	const { token: { colorBgContainer } } = theme.useToken()
	return (
		<Layout style={{minHeight: '100vh'}}>
			<Sider style={siderStyle} collapsible collapsed={collapsed} onCollapse={(value) => setCollapsed(value)}>
				<TatweerLogo />
				<Menu theme='dark' defaultSelectedKeys={ [ '1' ] } mode='inline' items={items} />
			</Sider>
			<Layout>
				<Header style={ { padding: 0, background: colorBgContainer } } />
				<Content style={{ margin: '24px 16px 0', overflow: 'initial' }}>
				{children}
				</Content>
				<Footer style={{ textAlign: 'center' }}>
          Ant Design ©{new Date().getFullYear()} Created by Ant UED
        </Footer>
			</Layout>
		</Layout>
	)
}
