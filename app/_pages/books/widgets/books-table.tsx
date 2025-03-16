'use client'
import { useGetApiDocumentQuery } from '@/app/_shared/api'
import { useBooksColumns } from '@/app/_pages/books/models'
import {Table} from '@/app/_shared/widgets'

export const BooksTable = () =>
{
	const {data} = useGetApiDocumentQuery({pageIndex: 1, pageSize: 10})
	const {tableColumns} = useBooksColumns()
	return (
		//review
		// eslint-disable-next-line @typescript-eslint/ban-ts-comment
		//@ts-expect-error
		<Table dataSource={data?.result} columns={tableColumns}/>
	)
}
