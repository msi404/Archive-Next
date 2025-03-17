'use client'
import { type FC } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import {
	selectCurrentPage,
	selectPageSize,
	selectTotalPages,
	setCurrentPage,
	setPageSize
} from '@/app/_shared/lib/features/paginationSlice'
import { LoadingOutlined } from '@ant-design/icons'
import { createStyles } from 'antd-style'
import {EditableProTable} from '@ant-design/pro-components'
import {EditableCell} from '@/app/_shared/widgets/editable-cell'
import {tatweerApi} from '@/app/_shared/lib/features/apiSlice'

export const EditableTable: FC<TableProps> = ( { dataSource, columns, loading} ) =>
{
	const dispatch = useDispatch()
	const currentPage = useSelector(selectCurrentPage)
	const pageSize = useSelector(selectPageSize)
	const pageTotal = useSelector( selectTotalPages )

		// Handle Pagination & Page Size Change
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const onTableChange = (pagination: any) => {
			dispatch(setCurrentPage(pagination.current)); // Update current page
			dispatch(setPageSize(pagination.pageSize)); // Update page size
		};

	const useStyle = createStyles(({ css, token }) => {
		// eslint-disable-next-line @typescript-eslint/ban-ts-comment
		//@ts-expect-error
		const { antCls } = token
		return {
			customTable: css`
				${antCls}-table {
					${antCls}-table-container {
						${antCls}-table-body,
						${antCls}-table-content {
							scrollbar-width: thin;
							scrollbar-color: #eaeaea transparent;
							scrollbar-gutter: stable;
						}
					}
				}
			`
		}
	})
	const { styles } = useStyle()
	return (
		<EditableProTable<DataType>
			bordered
			className={ styles.customTable }
			components={ {
				body: {cell: EditableCell}
			}}
			scroll={ { x: 'max-content',  y: 50 * 9} }
			rowKey='id'
			columns={ columns }
			rowClassName="editable-row"
			dataSource={ dataSource }
			pagination={ { current: currentPage, total: pageTotal * pageSize, pageSize } }
			loading={ {
				spinning: loading,
				indicator: <LoadingOutlined spin/>
			}}
			onChange={onTableChange}
		/>
	)
}
