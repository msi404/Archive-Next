'use client'
import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Form } from 'antd'
import {
	selectCurrentPage,
	selectPageSize,
	setTotalPages
} from '@/app/_shared/lib/features/paginationSlice'
import { useGetApiDocumentQuery } from '@/app/_shared/api'
import { useBooksColumns } from '@/app/_pages/books/models'
import { EditableTable } from '@/app/_shared/widgets'

export const AllBooksTable = () => {
	const dispatch = useDispatch()
	const currentPage = useSelector(selectCurrentPage)
	const pageSize = useSelector(selectPageSize)
	const { data, isLoading, isFetching } = useGetApiDocumentQuery({
		pageIndex: currentPage,
		pageSize: pageSize
	})
	const { tableColumns, form } = useBooksColumns()

	useEffect(() => {
		if (!isLoading && data && data.count !== undefined) {
			dispatch(setTotalPages(Math.ceil(data!.count! / pageSize)))
		}
	}, [data, dispatch, isLoading, pageSize])

	return (
		//review
		<Form form={form} component={false}>
			<EditableTable
				loading={isLoading || isFetching}
				// eslint-disable-next-line @typescript-eslint/ban-ts-comment
				//@ts-expect-error
				dataSource={data?.result}
				columns={tableColumns}
			/>
		</Form>
	)
}
