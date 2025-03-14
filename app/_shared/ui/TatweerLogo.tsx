import Image from 'next/image'
import TatweerLogoImage from '@/app/_shared/assets/tatweer.png'

export const TatweerLogo = () => {
	return (
		<Image
			className='p-4'
			src={TatweerLogoImage.src}
			width={140}
			height={140}
			alt="The company logo"
		/>
	)
}
