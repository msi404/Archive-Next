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
		key: React.Key
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		[key: string]: any;
	 }
	
	type TableProps =  {
		dataSource: DataType[]
		columns: TableColumnsType<DataType>
	 }
}