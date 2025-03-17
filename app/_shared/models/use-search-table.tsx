'use client';
import {useState, useRef} from 'react'
import type { TableColumnType,InputRef } from 'antd'
import type {FilterDropdownProps} from 'antd/es/table/interface'
import
	{
	SearchOutlined
} from '@ant-design/icons'
import { Space, Input, Button} from 'antd'
import Highlighter from 'react-highlight-words';

export const useSearchTable = (columns: TableColumnType<DataType>[]) =>
{	
	const [ searchText, setSearchText ] = useState( '' );
	const [searchedColumn, setSearchedColumn] = useState('');
	const searchInput = useRef<InputRef>( null );
	
	const onSearch = (selectedKeys: string[],
		confirm: FilterDropdownProps['confirm'],
		dataIndex: string) =>
	{
		confirm()
		setSearchText( selectedKeys[ 0 ] )
		setSearchedColumn(dataIndex)
	}

	const onReset = (clearFilters: VoidFunction) =>
	{
		clearFilters()
		setSearchText('')
	}

	const getColumnSearchProps = (dataIndex: string): TableColumnType<DataType> => ({
		filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters, close }) => (
		  <div style={{ padding: 8 }} onKeyDown={(e) => e.stopPropagation()}>
			 <Input
				ref={searchInput}
				placeholder={`ابحث عن ${dataIndex}`}
				value={selectedKeys[0]}
				onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
				onPressEnter={() => onSearch(selectedKeys as string[], confirm, dataIndex)}
				style={{ marginBottom: 8, display: 'block' }}
			 />
			 <Space>
				<Button
				  type="primary"
				  onClick={() => onSearch(selectedKeys as string[], confirm, dataIndex)}
				  icon={<SearchOutlined />}
				  size="small"
				  style={{ width: 90 }}
				>
				  بحث
				</Button>
				<Button
				  onClick={() => clearFilters && onReset(clearFilters)}
				  size="small"
				  style={{ width: 90 }}
				>
				  اعادة
				</Button>
				<Button
				  type="link"
				  size="small"
				  onClick={() => {
					 confirm({ closeDropdown: false });
					 setSearchText((selectedKeys as string[])[0]);
					 setSearchedColumn(dataIndex);
				  }}
				>
				  تصفية
				</Button>
				<Button
				  type="link"
				  size="small"
				  onClick={() => {
					 close();
				  }}
				>
				  الغاء
				</Button>
			 </Space>
		  </div>
		),
		filterIcon: (filtered: boolean) => (
		  <SearchOutlined style={{ color: filtered ? '#1677ff' : undefined, fontSize: '20px'}} />
		),	 
		onFilter: (value, record) =>
		  record[dataIndex]
			 .toString()
			 .toLowerCase()
			 .includes((value as string).toLowerCase()),
		filterDropdownProps: {
		  onOpenChange(open) {
			 if (open) {
				setTimeout(() => searchInput.current?.select(), 100);
			 }
		  },
		},
		 render: (text) =>
			searchedColumn === dataIndex ? (
			  <Highlighter
				 highlightStyle={{ backgroundColor: "#ffc069", padding: 0 }}
				 searchWords={[searchText]}
				 autoEscape
				 textToHighlight={text ? text.toString() : ""}
			  />
			) : (
			  text
			),
		width: '10%'
	} );

	const tableColumns = columns.map(col => ({
		...col,
		// eslint-disable-next-line @typescript-eslint/ban-ts-comment
		// @ts-expect-error
		...(col.searchable ? getColumnSearchProps(col.dataIndex) : {}),
	 }))
	
	return {
		tableColumns
	}
}
