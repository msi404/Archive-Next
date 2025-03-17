/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import {type FC} from 'react'
import { Input, Form } from 'antd';
import { Show } from '@/app/_shared/ui'

interface EditableCellProps extends React.HTMLAttributes<HTMLElement> {
  editing: boolean;
  dataIndex: string;
  title: any;
  inputType: 'number' | 'text';
  record: DataType;
  index: number;
}

export const EditableCell: FC<React.PropsWithChildren<EditableCellProps>> = ({
  editing,
  dataIndex,
  title,
  inputType, // Destructure inputType so it doesn't end up in restProps
  children,
  ...restProps
}) => {
  const inputNode = inputType === 'number' ? <Input type="number" /> : <Input />;

  return (
    <td {...restProps}>
      <Show when={editing} fallback={children}>
        <Form.Item
          name={dataIndex}
          style={{ margin: 0 }}
          rules={[
            {
              required: true,
              message: `Please Input ${title}!`,
            },
          ]}
        >
          {inputNode}
        </Form.Item>
      </Show>
    </td>
  );
};

