import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
	title: 'Next.js Template',
	description: 'A basic Next.js template with Tailwind, Biome and Vitest.',
}

const RootLayout = ({ children }: LayoutProps<'/'>) => (
	<html lang='en' className='h-full antialiased'>
		<body className='flex min-h-full flex-col'>{children}</body>
	</html>
)

export default RootLayout
