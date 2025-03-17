'use client'
import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Form } from 'antd'
import {
	selectCurrentPage,
	selectPageSize,
	selectTotalPages,
	setTotalPages
} from '@/app/_shared/lib/features/paginationSlice'
import { useLazyGetApiDocumentQuery, useGetApiDocumentQuery } from '@/app/_shared/api'
import { useBooksColumns } from '@/app/_pages/books/models'
import { EditableTable } from '@/app/_shared/widgets'

export const AllBooksTable = () => {
	const dispatch = useDispatch()
	const currentPage = useSelector(selectCurrentPage)
	const pageSize = useSelector( selectPageSize )
	const totalPages = useSelector(selectTotalPages)
	const [fetch, {data: lazyData,isSuccess: lazyIsSuccess }] = useLazyGetApiDocumentQuery()
	const { data, isLoading, isFetching } = useGetApiDocumentQuery( {
		pageIndex: currentPage,
		pageSize
	})
	const { tableColumns, form } = useBooksColumns()

	useEffect(() => {
		if (!isLoading) {
			dispatch(setTotalPages(Math.ceil(data!.count! / pageSize)))
		}
	}, [ data, dispatch, isLoading, pageSize ] )
	
	const request = async (params:{pageSize: number, current: number}) =>
	{
		await fetch({pageIndex: params.current, pageSize: params.pageSize})
		return {data: lazyData?.result, success: lazyIsSuccess, total: totalPages}
	}

	return (
		//review
		<Form form={form} component={false}>
			<EditableTable
				params={{lazyPageSize: pageSize, current: currentPage}}
				loading={ isLoading || isFetching }
				request={request}
				// eslint-disable-next-line @typescript-eslint/ban-ts-comment
				//@ts-expect-error
				dataSource={data?.result}
				columns={tableColumns}
			/>
		</Form>
	)
}
