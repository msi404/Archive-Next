'use client';
import Link from 'next/link'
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
	getItem(<Link href='/'>الرئيسية</Link>, '1', <HomeOutlined />),
	getItem(<Link href='/cart'>السلة</Link>, '2', <ShoppingCartOutlined />),
	getItem(<Link href='/books'>الكتب</Link>, '3', <BookOutlined />),
	getItem(<Link href='/shared-with-me'>المشاركة معي</Link>, '4', <ShareAltOutlined />),
	getItem(<Link href='/sent-books'>الكتب المرسلة</Link>, '5', <SendOutlined />),
	getItem(<Link href='/users'>المستخدمين</Link>, '6', <UserOutlined />),
 ];