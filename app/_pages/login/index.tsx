'use client'
import { Formik, Form } from 'formik'
import { Card, Col, Flex,Typography, Button } from 'antd'
import { TextField } from '@/app/_shared/ui'

export const LoginPage = () => {
	return (
		<Flex justify='center' align='center' style={{minHeight: '90vh'}}>
				<Col span={7} style={{minWidth: '400px'}}>
				<Card>
					<Flex vertical gap={40}>
					<Typography.Title level={3}>تسجيل الدخول</Typography.Title>
					<Formik onSubmit={ () => { } } initialValues={ { password: '', email: '' } }>
					<Form>
						<Flex vertical gap={40}>
							<TextField
								placeholder="email@example.com"
								name="email"
								label="اسم المستخدم"
							/>
							<TextField
								placeholder="******"
								type="password"
								name="passwrod"
								label="كلمة المرور"
							/>
							<Button>تسجيل الدخول</Button>
						</Flex>
					</Form>
				</Formik>
				</Flex>
			</Card>
		</Col>
		</Flex>
	)
}
