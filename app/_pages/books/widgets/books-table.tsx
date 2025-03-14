'use client'
import { useBooksColumns } from '@/app/_pages/books/models'
import { dataSource } from '@/app/_pages/books/config'
import {Table} from '@/app/_shared/widgets'

export const BooksTable = () =>
{
	const {tableColumns} = useBooksColumns()
	return (
		<Table dataSource={dataSource} columns={tableColumns}/>
	)
}
