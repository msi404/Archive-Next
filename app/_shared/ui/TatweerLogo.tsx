import {type FC} from 'react'
import Image from 'next/image';
import TatweerLogoImage from '@/app/_shared/assets/tatweer.png'
import {cn} from '@/app/_shared/lib/utils'

export const TatweerLogo: FC<{className?: string, width?: number, height?: number}> = ({className, width = 140, height= 140}) => {
	return (
		<Image
			className={cn(className, 'p-4')}
			src={TatweerLogoImage.src}
			width={width}
			height={height}
			alt="The company logo"
		/>
	)
}
