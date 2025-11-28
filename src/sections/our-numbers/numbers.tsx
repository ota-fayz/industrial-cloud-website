import styles from './numbers.module.scss'
import { NUMBERS } from './constants'

const Numbers = () => {
	return (
		<section className="container-fluid">
			<div className="container">
				<div className={styles.wrapper}>
					<h3 className={styles.header}>Our Numbers</h3>
					<div className={styles.numbers}>
						<div className={styles.workers}>
							<div className={styles.quote}>
								<p>
									<span className={styles.symbol}>&#8220;</span>
									We are not just adapting to the industry of the future, we are building it.
								</p>
								<span className={styles.author}>Karim Zaitov</span>
							</div>
						</div>
						<div className={styles.statistics}>
							{NUMBERS.map((n, i) => (
								<div key={i} className={styles.row}>
									<h3 className={styles.title}>{n.title}</h3>
									<h4 className={styles.text}>{n.text}</h4>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

export default Numbers