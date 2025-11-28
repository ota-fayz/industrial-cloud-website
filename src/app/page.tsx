'use client'
import { Footer } from '@/components/footer'
import '@/styles/globals.scss'
import styles from '../styles/layout.module.scss'
import Expertise from '@/sections/our-expertise'
import Numbers from '@/sections/our-numbers'
import Products from '@/sections/our-products'
import Main from '@/sections/main'
import { Header } from '@/components/header'
import { Menu } from '@/components/menu'

export default function Home() {
	return (
		<div className={styles.container}>
			<Header />
			<Menu />
			<Main />
			<Products />
			<Numbers />
			<Expertise />
			<Footer />
		</div>
	)
}
