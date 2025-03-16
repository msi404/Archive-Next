'use client'
import { Fragment } from 'react';
import {useMediaQuery} from 'react-responsive'
import {useGetApiDashboardQuery} from '@/app/_shared/api'
import {
	BookOutlined,
	FolderOpenOutlined,
	InboxOutlined
} from '@ant-design/icons'
import { Card, Col, Row, Statistic } from 'antd'

export const Statistics = () =>
{
	const isDesktopOrLaptop = useMediaQuery( { query: '(min-width: 1224px)' } )
	const isTabletOrMobile = useMediaQuery( { query: '(max-width: 1224px)' } )
	const cardWidth = isDesktopOrLaptop ? 6 : isTabletOrMobile ? 20 : 10;
	const cardMargin = isTabletOrMobile ? 10 : 0
	const {data, isLoading} = useGetApiDashboardQuery()
	return (
		<Fragment>
			<Row gutter={16} className="mb-5">
				<Col style={{marginBottom: cardMargin}} span={cardWidth}>
					<Card type='inner' title='الكتب الكلية' loading={isLoading} variant="borderless">
						<Statistic
							value={data?.result?.documents}
							valueStyle={{ color: '#0557e6' }}
							prefix={<BookOutlined />}
						/>
					</Card>
				</Col>
				<Col style={{marginBottom: cardMargin}} span={cardWidth}>
					<Card type='inner' title='المرفقات الكلية' loading={isLoading} variant="borderless">
						<Statistic
							value={data?.result?.documentAttachments}
							valueStyle={{ color: '#0557e6' }}
							prefix={<FolderOpenOutlined />}
						/>
					</Card>
				</Col>
				<Col style={{marginBottom: cardMargin}} span={cardWidth}>
					<Card type='inner' title='الكتب الصادرة' loading={isLoading} variant="borderless">
						<Statistic
							value={data?.result?.outgoingDocuments}
							valueStyle={{ color: '#0557e6' }}
							prefix={<BookOutlined />}
						/>
					</Card>
				</Col>
				<Col style={{marginBottom: cardMargin}} span={cardWidth}>
					<Card type='inner' title='الكتب الواردة' loading={isLoading} variant="borderless">
						<Statistic
							value={data?.result?.incomingDocuments}
							valueStyle={{ color: '#0557e6' }}
							prefix={<BookOutlined />}
						/>
					</Card>
				</Col>
			</Row>
			<Row gutter={16}>
				<Col style={{marginBottom: cardMargin}} span={cardWidth}>
					<Card type='inner' title='المؤرشفة هذا اليوم' loading={isLoading} variant="borderless">
						<Statistic
							value={data?.result?.todayDocuments}
							valueStyle={{ color: '#0557e6' }}
							prefix={<InboxOutlined />}
						/>
					</Card>
				</Col>
				<Col style={{marginBottom: cardMargin}} span={cardWidth}>
					<Card type='inner' title='المؤرشفة هذا الشهر' loading={isLoading} variant="borderless">
						<Statistic
							value={data?.result?.monthDocuments}
							valueStyle={{ color: '#0557e6' }}
							prefix={<InboxOutlined />}
						/>
					</Card>
				</Col>
				<Col style={{marginBottom: cardMargin}} span={cardWidth}>
					<Card type='inner' title='المؤرشفة هذه السنة' loading={isLoading} variant="borderless">
						<Statistic
							value={data?.result?.yearDocuments}
							valueStyle={{ color: '#0557e6' }}
							prefix={<InboxOutlined />}
						/>
					</Card>
				</Col>
				<Col style={{marginBottom: cardMargin}} span={cardWidth}>
					<Card type='inner' title='الكتب المكتملة' loading={isLoading} variant="borderless">
						<Statistic
							value={data?.result?.finishedDouments}
							valueStyle={{ color: '#0557e6' }}
							prefix={<BookOutlined />}
						/>
					</Card>
				</Col>
			</Row>
		</Fragment>
	)
}
