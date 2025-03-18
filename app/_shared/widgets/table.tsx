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
import { createStyles } from 'antd-style'
import { ProTable } from '@ant-design/pro-components'
import { EditableCell } from '@/app/_shared/widgets/editable-cell'
import { Dynamic } from '@/app/_shared/ui'

export const EditableTable: FC<TableProps> = ({
	dataSource,
	columns,
	loading,
	request,
	params,
	Modal,
	Action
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
			<Dynamic component={Modal}/>
			<ProTable<DataType>
				bordered
				cardBordered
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
				columnsState={ {
					persistenceKey: 'pro-table',
					persistenceType: 'localStorage',
				} }
				search={ {
					labelWidth: 'auto'
				} }
				toolBarRender={ () => [
					<Dynamic key='action' component={Action}/>,
				]}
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
