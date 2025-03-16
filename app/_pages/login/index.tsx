'use client'
import { Formik, Form } from 'formik'
import { redirect } from 'next/navigation'
import { useSelector } from 'react-redux'
import { selectToken } from '@/app/_shared/lib/features/authSlice'
import { useLogin } from '@/app/_pages/login/models'
import { loginValidationSchema } from '@/app/_pages/login/models/validation'
import { Card, Col, Flex, Button, Spin } from 'antd'
import { LoadingOutlined } from '@ant-design/icons'
import { TextField, SecureField } from '@/app/_shared/ui'
import { TatweerLogo } from '@/app/_shared/ui'
export const LoginPage = () => {
	const token = useSelector(selectToken)
	const { onSubmit, initialValues, isLoading } = useLogin()

	if (token) redirect('/')
	return (
		<div className="grid min-h-svh lg:grid-cols-2">
			<div className="flex bg-white flex-col gap-4 p-6 md:p-10">
				<div className="flex flex-col flex-1 items-center justify-center">
					<div className="w-full max-w-xs">
						<Flex justify="center" align="center" style={{ minHeight: '90vh' }}>
							<Spin
								spinning={isLoading}
								indicator={<LoadingOutlined spin />}
								size="large"
							>
								<Col span={7} style={{ minWidth: '400px' }}>
									<Card title="تسجيل الدخول" variant="borderless">
										<Flex vertical gap={40}>
											<Formik
												validationSchema={loginValidationSchema}
												onSubmit={onSubmit}
												initialValues={initialValues}
											>
												<Form>
													<Flex vertical gap={40}>
														<TextField
															disabled={isLoading}
															placeholder="email@example.com"
															name="loginDto.email"
															label="اسم المستخدم"
														/>
														<SecureField
															disabled={isLoading}
															placeholder="******"
															type="password"
															name="loginDto.password"
															label="كلمة المرور"
														/>
														<Button disabled={isLoading} htmlType="submit">
															تسجيل الدخول
														</Button>
													</Flex>
												</Form>
											</Formik>
										</Flex>
									</Card>
								</Col>
							</Spin>
						</Flex>
					</div>
					<div className="flex justify-center gap-2 md:justify-start translate-y-40">
						<div className="flex items-center justify-center rounded-md text-primary-foreground">
							<TatweerLogo />
							<span className="text-slate-400">Powered By</span>
						</div>
					</div>
				</div>
			</div>
			<div className="relative hidden lg:block">
				<div
					className="absolute inset-0 left-1/3 right-1/3 top-1/3 translate-y-1/3 h-1/3 w-1/3 object-cover 
					brightness-[0.2] grayscale"
				>
					<div className="flex flex-col justify-center items-center gap-2 md:justify-start">
						<div className="flex items-center justify-center rounded-md text-primary-foreground">
							<TatweerLogo width={500} />
						</div>
						<span className="text-slate-400">نظام الارشيف</span>
					</div>
				</div>
			</div>
		</div>
	)
}
