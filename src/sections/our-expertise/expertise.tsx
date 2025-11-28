import styles from './expertise.module.scss'
import { CARDS } from './constants'
const Expertise = () => {
	return (
		<section className={`${styles.expertise} container-fluid`}>
			<div className="container">
				<div className={styles.wrapper}>
					<h3>Our expertise</h3>
					<h2>There’s a lot we can help you with</h2>
					<div className={styles.blocks}>
						{CARDS.map((c, i) => (
							<div key={i} className={styles.block}>
								<div className={styles.circle} />
								<h4 className={styles.blockTitle}>{c.title}</h4>
								<p>
									{c.text}
								</p>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	)
}

export default Expertise