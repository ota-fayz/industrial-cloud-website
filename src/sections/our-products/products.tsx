import styles from './products.module.scss'
import { PRODUCTS } from './constants'
import Image from 'next/legacy/image'

const Products = () => {
	return (
		<section className={`${styles.section} container-fluid`}>
			<div className="container">
				<h3 className={styles.info}>Our Products & Services</h3>
				<div className={styles.products}>
					<h2 className={styles.title}>
						Build the future with us
					</h2>
					<div className={styles.cards}>
						{PRODUCTS.map((p, i) => (
							<a href={p.link} target='_blank' key={i} className={styles.card}>
								<Image
									height={264}
									width={300}
									layout="responsive"
									src={p.src}
									alt={p.alt}
									className={styles.image}
								/>
								<div className={styles.information}>
									<h2 className={styles.title}>{p.title}</h2>
									<p className={styles.text}>
										{p.text}
									</p>
								</div>
							</a>
						))}
					</div>
				</div>
			</div>
		</section>
	)
}

export default Products