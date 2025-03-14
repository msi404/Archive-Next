'use client'
import {type FC} from 'react'
import { createStyles } from 'antd-style'
import { Table as AntTable } from 'antd'

export const Table: FC<TableProps> = ({dataSource, columns}) =>
{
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
		<AntTable<DataType>
			bordered
			className={styles.customTable}
			scroll={{ x: 'max-content' }}
			columns={columns}
			dataSource={dataSource}
		/>
	)
}
