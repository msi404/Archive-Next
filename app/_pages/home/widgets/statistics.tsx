import { Fragment } from 'react'
import {
	BookOutlined,
	FolderOpenOutlined,
	InboxOutlined
} from '@ant-design/icons'
import { Card, Col, Row, Statistic } from 'antd'

export const Statistics = () => {
	return (
		<Fragment>
			<Row gutter={16} className="mb-5">
				<Col span={6}>
					<Card variant="borderless">
						<Statistic
							title="الكتب الكلية"
							value={108}
							valueStyle={{ color: '#0557e6' }}
							prefix={<BookOutlined />}
						/>
					</Card>
				</Col>
				<Col span={6}>
					<Card variant="borderless">
						<Statistic
							title="المرفقات الكلية"
							value={204}
							valueStyle={{ color: '#0557e6' }}
							prefix={<FolderOpenOutlined />}
						/>
					</Card>
				</Col>
				<Col span={6}>
					<Card variant="borderless">
						<Statistic
							title="الكتب الصادرة"
							value={6}
							valueStyle={{ color: '#0557e6' }}
							prefix={<BookOutlined />}
						/>
					</Card>
				</Col>
				<Col span={6}>
					<Card variant="borderless">
						<Statistic
							title="الكتب الواردة"
							value={102}
							valueStyle={{ color: '#0557e6' }}
							prefix={<BookOutlined />}
						/>
					</Card>
				</Col>
			</Row>
			<Row gutter={16}>
				<Col span={6}>
					<Card variant="borderless">
						<Statistic
							title="المؤرشفة هذا اليوم"
							value={0}
							valueStyle={{ color: '#0557e6' }}
							prefix={<InboxOutlined />}
						/>
					</Card>
				</Col>
				<Col span={6}>
					<Card variant="borderless">
						<Statistic
							title="المؤرشفة هذا الشهر"
							value={0}
							valueStyle={{ color: '#0557e6' }}
							prefix={<InboxOutlined />}
						/>
					</Card>
				</Col>
				<Col span={6}>
					<Card variant="borderless">
						<Statistic
							title="المؤرشفة هذه السنة"
							value={0}
							valueStyle={{ color: '#0557e6' }}
							prefix={<InboxOutlined />}
						/>
					</Card>
				</Col>
				<Col span={6}>
					<Card variant="borderless">
						<Statistic
							title="الكتب المكتملة"
							value={0}
							valueStyle={{ color: '#0557e6' }}
							prefix={<BookOutlined />}
						/>
					</Card>
				</Col>
			</Row>
		</Fragment>
	)
}
