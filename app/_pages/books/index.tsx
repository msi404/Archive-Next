'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Segmented, Flex } from 'antd'
import { Switch, Match } from '@/app/_shared/ui'
import {AllBooksTable, OutgoingBooksTable, IncomingBooksTable } from '@/app/_pages/books/widgets'

export const BooksPage = () => {
	const [selectedTab, setSelectedTab] = useState('الكل')

	return (
		<Flex vertical>
			<Segmented
				options={['الكل', 'الصادرة', 'الواردة']}
				value={selectedTab}
				onChange={(value) => setSelectedTab(value as string)}
			/>
			<AnimatePresence mode='wait'>
				<motion.div
					key={selectedTab}
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.1, ease: 'easeInOut' }}
				>
					<Switch>
						<Match when={selectedTab === 'الكل'}>
							<AllBooksTable />
						</Match>
						<Match when={selectedTab === 'الصادرة'}>
							<OutgoingBooksTable />
						</Match>
						<Match when={selectedTab === 'الواردة'}>
							<IncomingBooksTable />
						</Match>
					</Switch>
				</motion.div>
			</AnimatePresence>
		</Flex>
	)
}
