'use client'
import type { TableColumnsType } from 'antd'
import {
	ShareAltOutlined,
	DeleteOutlined,
	EditOutlined
} from '@ant-design/icons'
import { Space, Popconfirm } from 'antd'
import { useSearchTable } from '@/app/_shared/models'

export const useBooksColumns = () => {
	const columns = [
		{
			title: 'الموضوع',
			width: 100,
			dataIndex: 'name',
			key: 'name',
			fixed: 'left',
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true
		},
		{
			title: 'تصنيف الكتاب',
			width: 100,
			dataIndex: 'rank',
			key: 'type',
			fixed: 'left',
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true
		},
		{
			title: 'نوع الكتاب',
			dataIndex: 'type',
			key: '1', // eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true
		},
		{
			title: 'من / الى',
			dataIndex: 'fromTo',
			key: '2', // eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true
		},
		{
			title: 'الشخص المعني',
			dataIndex: 'to',
			key: '3', // eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true
		},
		{
			title: 'المعرف',
			dataIndex: 'id',
			key: '4', // eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true
		},
		{
			title: 'الجهة',
			dataIndex: 'dest',
			key: '5', // eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true
		},
		{
			title: 'المرفقات',
			dataIndex: 'files',
			key: '6', // eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true
		},
		{
			title: 'رقم الوارد الداخلي',
			dataIndex: 'interNumber',
			key: '7',
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true
		},
		{
			title: 'تاريخ الوارد الداخلي',
			dataIndex: 'interDate',
			key: '8',
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true
		},
		{
			title: 'العمر',
			dataIndex: 'age',
			key: '9',
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true
		},
		{
			title: 'تاريخ الكتاب',
			dataIndex: 'date',
			key: '10',
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true
		},
		{
			title: 'تاريخ الانشاء',
			dataIndex: 'createdAt',
			key: '11',
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true
		},
		{
			title: 'اضيف بواسطة',
			dataIndex: 'addedBy',
			key: '12',
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true
		},
		{
			// eslint-disable-next-line @typescript-eslint/ban-ts-comment
			//@ts-expect-error
			title: 'الاجرائات',
			key: 'operation',
			fixed: 'right',
			width: 100,
			render: () => (
				<Space>
					<Popconfirm
						title="هل انت متأكد من الحذف؟"
						cancelText="الغاء"
						okText="نعم"
					>
						<DeleteOutlined style={{ fontSize: '20px', color: '#f54b42' }} />
					</Popconfirm>
					<EditOutlined style={{ fontSize: '20px', color: '#545252' }} />
					<ShareAltOutlined style={{ fontSize: '20px', color: '#4287f5' }} />
				</Space>
			)
		}
	] as TableColumnsType<DataType>[]

	// eslint-disable-next-line @typescript-eslint/ban-ts-comment
	//@ts-expect-error
	const { tableColumns } = useSearchTable(columns)

	return {
		tableColumns
	}
}
