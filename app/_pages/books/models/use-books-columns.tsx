/* eslint-disable @typescript-eslint/ban-ts-comment */
'use client'
import type { TableColumnsType } from 'antd'
import {
	ShareAltOutlined,
	DeleteOutlined,
	EditOutlined
} from '@ant-design/icons'
import { Space, Popconfirm } from 'antd'
import { type ReturnDocument } from '@/app/_shared/api/archiveApi'
import { useSearchTable } from '@/app/_shared/models'
import { Show } from '@/app/_shared/ui'

export const useBooksColumns = () =>
{
	//review
	//@ts-expect-error
	const columns: ReturnDocument[] = [
		{
			title: 'الموضوع',
			key: '1',
			dataIndex: 'titleName',
			fixed: 'left',
			width: 100,
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true
		},
		{
			title: 'تصنيف الكتاب',
			dataIndex: 'bookKind',
			fixed: 'left',
			key: 'bookKind',
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true
		},
		{
			title: 'نوع الكتاب',
			dataIndex: 'type',
			with: 100,
			key: '2', // eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: ( a: any, b: any ) => a.name.localeCompare( b.name ),
			filters: [
				{
					text: 'وارد',
					value: 0
				},
				{
					text: 'صادر',
					value: 1
				}
			],
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			onFilter: (value: number, record: any) => record.type === value,
			render: (type: number) => (
				<Space style={{width: 100}}>
					<Show when={type === 1} fallback={<h1 className='text-green-500'>وارد</h1>}>
						<h1 className='text-blue-500'>صادر</h1>
					</Show>
				</Space>
			)
		},
		{
			// fix
			title: 'من / الى',
			dataIndex: 'destination',
			key: '3', 
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a?.name?.localeCompare(b.name),
			// searchable: true
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			render: (text: any) => (
				<Space style={{width: 100}}>
					<h1 className='text-blue-500'>{text?.name}</h1>
				</Space>
			)
		},
		{
			title: 'الشخص المعني',
			dataIndex: 'to',
			key: '4', // eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true
		},
		{
			title: 'المعرف',
			dataIndex: 'id',
			key: '5', // eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true
		},
		{
			title: 'الجهة',
			dataIndex: 'dest',
			key: '6', // eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true
		},
		{
			title: 'المرفقات',
			dataIndex: 'files',
			key: '7', // eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true
		},
		{
			title: 'رقم الوارد الداخلي',
			dataIndex: 'interNumber',
			key: '8',
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true
		},
		{
			title: 'تاريخ الوارد الداخلي',
			dataIndex: 'interDate',
			key: '9',
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true
		},
		{
			title: 'العمر',
			dataIndex: 'age',
			key: '10',
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true
		},
		{
			title: 'تاريخ الكتاب',
			dataIndex: 'date',
			key: '11',
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true
		},
		{
			title: 'تاريخ الانشاء',
			dataIndex: 'createdAt',
			key: '12',
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true
		},
		{
			title: 'اضيف بواسطة',
			dataIndex: 'addedBy',
			key: '13',
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true
		},
		{
			// eslint-disable-next-line @typescript-eslint/ban-ts-comment
			//@ts-expect-error
			title: 'الاجرائات',
			key: '14',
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
