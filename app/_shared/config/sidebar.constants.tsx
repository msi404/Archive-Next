'use client';
import type { MenuProps } from 'antd'
import {
	HomeOutlined,
	ShoppingCartOutlined,
	BookOutlined,
	ShareAltOutlined,
	SendOutlined,
	UserOutlined
} from '@ant-design/icons'
	
 type MenuItem = Required<MenuProps>['items'][number];

 function getItem(
	label: React.ReactNode,
	key: React.Key,
	icon?: React.ReactNode,
	children?: MenuItem[],
 ): MenuItem {
	return {
	  key,
	  icon,
	  children,
	  label,
	} as MenuItem;
 }
 
export const items: MenuItem[] = [
	getItem('الرئيسية', '1', <HomeOutlined />),
	getItem('السلة', '2', <ShoppingCartOutlined />),
	getItem('الكتب', '3', <BookOutlined />),
	getItem('المشاركة معي', '4', <ShareAltOutlined />),
	getItem('الكتب المرسلة', '5', <SendOutlined />),
	getItem('المستخدمين', '6', <UserOutlined />),
 ];