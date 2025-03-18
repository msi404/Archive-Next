'use client'
import { useEffect} from 'react'
import { useSelector, useDispatch } from 'react-redux'
import {Form} from 'antd'
import {
	selectCurrentPage,
	selectPageSize,
	selectTotalPages,
	setTotalPages
} from '@/app/_shared/lib/features/paginationSlice'
import { useLazyGetApiDocumentQuery } from '@/app/_shared/api'
import { useBooksColumns } from '@/app/_pages/books/models'
import { EditableTable } from '@/app/_shared/widgets'

export const OutgoingBooksTable = () => {
	const dispatch = useDispatch()
	const currentPage = useSelector(selectCurrentPage)
	const pageSize = useSelector(selectPageSize)
	const totalPages = useSelector( selectTotalPages )

	const [fetch, { data, isSuccess: lazyIsSuccess, isFetching, isLoading }] =
		useLazyGetApiDocumentQuery()

	const { tableColumns, form } = useBooksColumns()

	useEffect(() => {
		if (!isLoading && data) {
			dispatch(setTotalPages(Math.ceil(data!.count! / pageSize)))
		}
	}, [data, dispatch, isLoading, pageSize])

	const request = async (params: {
		pageSize: number
		current: number
		bookKind: string
	}) => {
		const { current, pageSize, bookKind } = params
		await fetch({ pageIndex: current, pageSize, bookKind, type: 0 })
		return { data: data?.result, success: lazyIsSuccess, total: totalPages }
	}

	return (
		//review
		<Form form={form} component={false}>
			<EditableTable
				params={{ lazyPageSize: pageSize, current: currentPage }}
				loading={isLoading || isFetching}
				request={request}
				// eslint-disable-next-line @typescript-eslint/ban-ts-comment
				//@ts-expect-error
				dataSource={data?.result}
				columns={tableColumns}
			/>
		</Form>
	)
}
