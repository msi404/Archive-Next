'use client'
import { type FC, Fragment } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import {
	selectCurrentPage,
	selectPageSize,
	selectTotalPages,
	setCurrentPage,
	setPageSize
} from '@/app/_shared/lib/features/paginationSlice'
import { LoadingOutlined } from '@ant-design/icons'
import {EditableProTable} from '@ant-design/pro-components'
import { createStyles } from 'antd-style'
import { ProTable } from '@ant-design/pro-components'
import { EditableCell } from '@/app/_shared/widgets/editable-cell'

export const EditableTable: FC<TableProps> = ({
	dataSource,
	columns,
	loading,
	request,
	params
}) => {
	const dispatch = useDispatch()
	const currentPage = useSelector(selectCurrentPage)
	const pageSize = useSelector(selectPageSize)
	const pageTotal = useSelector(selectTotalPages)

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	const onTableChange = (pagination: any) => {
		dispatch(setCurrentPage(pagination.current))
		dispatch(setPageSize(pagination.pageSize))
	}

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
		<Fragment>
			<ProTable<DataType>
				bordered
				params={ params }
				request={request}
				className={styles.customTable}
				components={{
					body: { cell: EditableCell }
				}}
				showHeader={dataSource?.length > 0}
				scroll={{ x: 'max-content', y: 50 * 9 }}
				rowKey="id"
				defaultSize='large'
				// eslint-disable-next-line @typescript-eslint/ban-ts-comment
				//@ts-expect-error
				columns={columns}
				rowClassName="editable-row"
				dataSource={dataSource}
				pagination={{
					current: currentPage,
					total: pageTotal * pageSize,
					pageSize
				}}
				loading={{
					spinning: loading,
					indicator: <LoadingOutlined spin />
				}}
				onChange={ onTableChange }
			/>
		</Fragment>
	)
}
