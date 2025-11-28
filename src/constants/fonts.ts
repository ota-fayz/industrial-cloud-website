import { Inter, JetBrains_Mono } from 'next/font/google'
import localFont from 'next/font/local'

export const inter = Inter({
	weight: '700',
	subsets: ['latin'],
	variable: '--font-inter'
})

export const jetBrainsMono = JetBrains_Mono({
	weight: '500',
	subsets: ['latin'],
	variable: '--font-jet-brains-mono'
})

export const monaSans = localFont({
	variable: '--font-mona-sans',
	src: [
		{
			path: '../../public/fonts/Mona-Sans-Medium.otf',
			weight: '500'
		},
		{
			path: '../../public/fonts/Mona-Sans-SemiBold.otf',
			weight: '600'
		},
		{
			path: '../../public/fonts/Mona-Sans-Bold.otf',
			weight: '700'
		}
	]
})