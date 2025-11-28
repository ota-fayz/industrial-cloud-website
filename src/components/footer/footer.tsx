import styles from './footer.module.scss'
import { LINKS, SOCIALS } from '@/components/footer/constants'
import {toast} from 'react-toastify'
import {IconLogo} from "@/components/icons/logo"

const mail = 'info@industrial-cloud.com'
const tel = '+39.011.428.7672'
const address = 'Via Giordano Bruno 83 10134 Turin (TO) Italy'
const map = 'https://www.google.com/maps/place/Via+Giordano+Bruno,+83,+10134+Torino+TO,+%D0%98%D1%82%D0%B0%D0%BB%D0%B8%D1%8F/@45.0402068,7.6592781,17z/data=!3m1!4b1!4m6!3m5!1s0x478812cc87c1e537:0x844833cba7ff1ffc!8m2!3d45.0402068!4d7.661853!16s%2Fg%2F11c4wm89z7?entry=ttu'

export const Footer = () => {
	const handleNotify = (newTab: boolean) => {
		if (!newTab) toast.warning('We are working on a new website, it will be ready soon!')
	}

	return (
		<footer className={`${styles.footer} container-fluid`}>
			<div className="container">
				<div className={styles.wrapper}>
					<div className={styles.contacts}>
						<h2 className={styles.title}>
							<IconLogo />
							Industrial Cloud
						</h2>
						<a target="_blank" href={map}>{address}</a>
						<a href={`mailto:${mail}`}>{mail}</a>
						<a href={`tel:${tel.replace(/\./g, '')}`}>{tel}</a>
						<div className={styles.socials}>
							{SOCIALS.map(({ Icon, href }) => (
								<a target="_blank" href={href} key={href}><Icon size={24} /></a>
							))}
						</div>
					</div>
					<div className={`${styles.links}`}>
						{LINKS.map(({pages, label}) => (
							<div key={label} className={`${styles.linksWrap}`}>
								<h3>{label}</h3>
								{pages.map(({title, link, newTab}) => (
									<a
										key={title}
										onClick={() => handleNotify(newTab)}
										target={newTab ? '_blank' : '_self'}
										href={link}
									>
										{title}
									</a>
								))}
							</div>
						))}
					</div>
				</div>
			</div>
		</footer>
	)
}
