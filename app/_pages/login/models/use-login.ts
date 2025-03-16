'use client';
import {App} from 'antd'
import { usePostApiAuthLoginMutation } from '@/app/_shared/api'
import { PostApiAuthLoginApiArg } from '@/app/_shared/api/archiveApi';

const initialValues: PostApiAuthLoginApiArg = {
	loginDto: {
		email: '',
		password: ''
	}
}

export const useLogin = () =>
{
	const {message} = App.useApp()
	const [ login, {isLoading} ] = usePostApiAuthLoginMutation()
	
	const onSubmit = async ( values: PostApiAuthLoginApiArg ) =>
	{
		try
		{
			await login( values ).unwrap()
			message.success('تم تسجيل الدخول بنجاح')
		} catch ( error )
		{
			console.error( error )
			message.error('البريد الالكتروني او كلمة المرور غير صحيحة.')
		}
	}

	return {
		onSubmit,
		initialValues,
		isLoading
	}
}