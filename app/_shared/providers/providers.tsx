'use client'
import { type ReactNode, type FC } from 'react'
import { Provider } from 'react-redux'
import { AntdRegistry } from '@ant-design/nextjs-registry'
import arEG from 'antd/lib/locale/ar_EG'; // Import English Locale
import { ConfigProvider, App } from 'antd'
import enUS from 'antd/es/locale/en_US'
import { DirectionProvider } from '@radix-ui/react-direction'
import { AbilityProvider } from '@/app/_shared/providers/ability-provider'
import { store } from '@/app/_shared/lib/store'

type ProvidersType = {
	children: ReactNode
}

export const Providers: FC<ProvidersType> = ({ children }) => {
	return (
		<Provider store={store}>
			<AbilityProvider>
				<DirectionProvider dir="rtl">
					<AntdRegistry>
						<ConfigProvider
							locale={arEG}
							direction="rtl"
							theme={{ token: { fontFamily: 'var(--font-noto)' } }}
						>
							<App>{children}</App>
						</ConfigProvider>
					</AntdRegistry>
				</DirectionProvider>
			</AbilityProvider>
		</Provider>
	)
}
