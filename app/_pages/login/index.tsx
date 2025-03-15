'use client'
import { Formik, Form } from 'formik'
import { redirect } from 'next/navigation'
import { useSelector } from 'react-redux'
import { selectToken } from '@/app/_shared/lib/features/authSlice'
import { useLogin } from '@/app/_pages/login/models'
import { loginValidationSchema } from '@/app/_pages/login/models/validation'
import { Card, Col, Flex, Typography, Button } from 'antd'
import { TextField } from '@/app/_shared/ui'

export const LoginPage = () => {
	const token = useSelector(selectToken)
	const { onSubmit, initialValues } = useLogin()

	if (token) redirect('/')
	return (
		<Flex justify="center" align="center" style={{ minHeight: '90vh' }}>
			<Col span={7} style={{ minWidth: '400px' }}>
				<Card>
					<Flex vertical gap={40}>
						<Typography.Title level={3}>تسجيل الدخول</Typography.Title>
						<Formik
							validationSchema={loginValidationSchema}
							onSubmit={onSubmit}
							initialValues={initialValues}
						>
							<Form>
								<Flex vertical gap={40}>
									<TextField
										placeholder="email@example.com"
										name="loginDto.email"
										label="اسم المستخدم"
									/>
									<TextField
										placeholder="******"
										type="password"
										name="loginDto.password"
										label="كلمة المرور"
									/>
									<Button htmlType="submit">تسجيل الدخول</Button>
								</Flex>
							</Form>
						</Formik>
					</Flex>
				</Card>
			</Col>
		</Flex>
	)
}
