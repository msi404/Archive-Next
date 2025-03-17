/* eslint-disable @typescript-eslint/ban-ts-comment */
'use client'
import { useState, type Key } from 'react'
import { useSelector } from 'react-redux'
import { App } from 'antd'
import {
	usePutApiDocumentByIdMutation,
	useDeleteApiDocumentByIdMutation,
	useGetApiDocumentQuery
} from '@/app/_shared/api'
import {
	selectCurrentPage,
	selectPageSize
} from '@/app/_shared/lib/features/paginationSlice'
import type { TableColumnsType } from 'antd'
import { Space, Popconfirm, Form, Typography } from 'antd'
import { useSearchTable } from '@/app/_shared/models'
import { Show } from '@/app/_shared/ui'

export const useBooksColumns = () => {
	const { message } = App.useApp()
	const currentPage = useSelector(selectCurrentPage)
	const pageSize = useSelector(selectPageSize)
	const { refetch } = useGetApiDocumentQuery({
		pageIndex: currentPage,
		pageSize: pageSize
	})
	const [form] = Form.useForm()
	const [updateDocumentById] = usePutApiDocumentByIdMutation()
	const [deleteDocumentById] = useDeleteApiDocumentByIdMutation()

	const [editingKey, setEditingKey] = useState<string | number | bigint>('')

	const isEditing = (record: DataType) => record.id === editingKey

	const edit = (record: Partial<DataType> & { key: Key }) => {
		form.setFieldsValue({ titleName: '', ...record })
		setEditingKey(record.id)
	}

	const cancel = () => {
		setEditingKey('')
	}

	const remove = async (id: string) => {
		deleteDocumentById( { id } )
		refetch()
		message.success('.تم حذف الكتاب بنجاح')
	}

	const save = async (id: string) => {
		try {
			const row = (await form.validateFields()) as DataType
			// @ts-expect-error
			await updateDocumentById({ id, updateDocument: row })
			setEditingKey( '' )
			refetch()
			message.success('تم انشاء كتاب بنجاح.')
		} catch (errInfo) {
			console.log('Validate Failed:', errInfo)
		}
	}

	const columns = [
		{
			title: 'الموضوع',
			key: '1',
			dataIndex: 'titleName',
			width: 100,
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a?.name?.localeCompare(b?.name || ''),
			searchable: true,
			editable: true,
			render: (text: string | null) => (
				<Space style={{ width: 100 }}>
					<h1>{text || 'غير متوفر'}</h1>
				</Space>
			)
		},
		{
			title: 'تصنيف الكتاب',
			dataIndex: 'bookKind',
			key: 'bookKind',
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true,
			editable: true
		},
		{
			title: 'نوع الكتاب',
			dataIndex: 'type',
			with: 100,
			key: '2',
			editable: true,
			render: (type: number) => (
				<Space style={{ width: 100 }}>
					<Show when={type === 1} fallback={<h1>وارد</h1>}>
						<h1>صادر</h1>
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
			editable: true,
			// searchable: true
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			render: (text: any) => (
				<Space style={{ width: 100 }}>
					<h1>{text?.name}</h1>
				</Space>
			)
		},
		{
			title: 'الشخص المعني',
			dataIndex: 'concernedPerson',
			key: '4', // eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a?.name?.localeCompare(b?.name),
			editable: true,
			searchable: true
		},
		{
			title: 'المعرف',
			dataIndex: 'referencePerson',
			key: '5', // eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true,
			editable: true
		},
		{
			title: 'الجهة',
			dataIndex: 'point',
			key: '6',
			width: 200,
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true,
			editable: true
		},
		{
			title: 'المرفقات',
			dataIndex: 'documentAttachmentsCount',
			with: 300,
			key: '7', // eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true,
			className: 'custom-cell',
			editable: true
		},
		{
			title: 'رقم الوارد الداخلي',
			dataIndex: 'internalIncoming',
			key: '8',
			with: 200,
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true
		},
		{
			title: 'تاريخ الوارد الداخلي',
			dataIndex: 'internalIncomingDate',
			key: '9',
			with: 250,
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true,
			editable: true
		},
		{
			title: 'العدد',
			dataIndex: 'number',
			key: '10',
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true,
			editable: true
		},
		{
			title: 'تاريخ الكتاب',
			dataIndex: 'date',
			key: '11',
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true,
			editable: true
		},
		{
			title: 'تاريخ الانشاء',
			dataIndex: 'created',
			key: '12',
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			searchable: true,
			editable: true
		},
		{
			title: 'اضيف بواسطة',
			dataIndex: 'user',
			key: '13',
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			sorter: (a: any, b: any) => a.name.localeCompare(b.name),
			// searchable: true,
			editable: true,
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			render: (text: any) => (
				<Space style={{ width: 100 }}>
					<h1>{text?.name}</h1>
				</Space>
			)
		},
		{
			//@ts-expect-error
			title: 'الاجرائات',
			key: '14',
			fixed: 'right',
			dataIndex: 'operation',
			width: 100,
			render: (_: unknown, record: DataType) => {
				const editable = isEditing(record)
				return (
					<Show
						when={editable}
						fallback={
							<Space style={{ width: 140 }}>
								<Popconfirm
									title="هل انت متأكد من الحذف؟"
									cancelText="الغاء"
									okText="نعم"
									onConfirm={() => remove(record.id)}
								>
									<Typography.Link disabled={editingKey !== ''}>
										حذف
									</Typography.Link>
								</Popconfirm>
								<Typography.Link
									disabled={editingKey !== ''}
									onClick={() => edit(record)}
								>
									تعديل
								</Typography.Link>
								<Typography.Link disabled={editingKey !== ''}>
									مشاركة
								</Typography.Link>
							</Space>
						}
					>
						<Space style={{ width: 100 }}>
							<Popconfirm
								title="هل انت متأكد من من الالغاء؟"
								cancelText="الغاء"
								okText="نعم"
								onConfirm={cancel}
							>
								<Typography.Link>الغاء</Typography.Link>
							</Popconfirm>
							<Typography.Link onClick={() => save(record.id)}>
								حفظ
							</Typography.Link>
						</Space>
					</Show>
				)
			}
		}
	] as TableColumnsType<DataType>[]

	//@ts-expect-error
	const mergedColumns: TableProps<DataType>['columns'] = columns.map((col) => {
		//@ts-expect-error
		if (!col.editable) {
			return col
		}
		return {
			...col,
			onCell: (record: DataType) => ({
				record,
				inputType: 'text',
				//@ts-expect-error
				dataIndex: col.dataIndex,
				//@ts-expect-error
				title: col.title,
				editing: isEditing(record)
			})
		}
	})

	const { tableColumns } = useSearchTable(mergedColumns)

	return {
		form,
		tableColumns
	}
}
