'use client'
import { type FC } from 'react'
import { useField } from 'formik'
import { Input, Typography, Flex } from 'antd'

interface TextFieldProps {
	label: string
	name: string
	type?: string
	placeholder?: string
	disabled?: boolean
}

export const TextField: FC<TextFieldProps> = ({
	label,
	name,
	type = 'text',
	placeholder,
	disabled
}) => {
	const [field, meta] = useField(name)
	return (
		<Flex vertical gap={10}>
			<Typography.Text>{label}</Typography.Text>
			<Input
				{...field}
				type={ type }
				disabled={disabled}
				status={meta.touched && meta.error ? 'error' : ''}
				placeholder={meta.error || placeholder}
			/>
		</Flex>
	)
}
