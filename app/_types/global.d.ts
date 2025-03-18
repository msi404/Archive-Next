/* eslint-disable @typescript-eslint/no-explicit-any */
import {type ReactElement} from 'react'
import type { TableColumnsType } from 'antd'

declare global
{

	type User = {
		id: string;
		name: string;
		email: string
		token: string;
		role: string;
	}

	type DataType = 
		{
		key: string
		[key: string]: any;
	 }
	
	type TableProps =  {
		dataSource: DataType[]
		columns: TableColumnsType<DataType>
		loading: boolean,
		request: any,
		params: any,
		Modal?: ReactElement,
		Action?: ReactElement
	 }
}