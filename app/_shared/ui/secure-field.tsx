'use client'
import { type FC } from 'react'
import { useField } from 'formik'
import { Input, Typography, Flex} from 'antd'
import { EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons/lib/icons';

interface TextFieldProps {
	label: string
	name: string
	type?: string
	placeholder?: string
	disabled?: boolean
}

export const SecureField: FC<TextFieldProps> = ({
	label,
	name,
	type = 'text',
	placeholder,
	disabled
} ) =>
{
	const [field, meta] = useField(name)
	return (
		<Flex vertical gap={10}>
			<Typography.Text>{label}</Typography.Text>
				<Input.Password
					{...field}
					type={type}
					disabled={disabled}
					status={meta.touched && meta.error ? 'error' : ''}
					placeholder={meta.error || placeholder}
					iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}

				/>
		</Flex>
	)
}
