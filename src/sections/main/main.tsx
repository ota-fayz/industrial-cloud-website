import styles from './main.module.scss'
import Particles from 'react-tsparticles'
import { useCallback, useMemo } from 'react'
import { loadSlim } from 'tsparticles-slim'
import type { Engine } from 'tsparticles-engine'

const Main = () => {
	const options = useMemo(() => {
		return {
			fullScreen: {
				enable: false
			},
			particles: {
				opacity: {
					value: { min: 0.5, max: 1 }
				},
				color: {
					value: '#000000'
				},
				number: {
					value: 400,
					density: {
						enable: true,
						value_area: 800
					},
				},
				links: {
					enable: true,
					color: '#000000'
				},
				move: {
					enable: true,
					collisions: true,
					bounce: true,
					speed: 0.2,
					outModes: 'bounce' as const,
					direction: 'outside' as const,
				},
				size: {
					value: { min: 7, max: 10 }
				}
			}
		}
	}, [])

	const particlesInit = useCallback((engine: Engine) => {
		return loadSlim(engine)
	}, [])

	return (
		<main className="container-fluid">
			<div className={`${styles.main} container`}>
				<div>
					<h4 className={styles.info}>{'>'} WE ARE AN IT COMPANY SPECIALIZED IN</h4>
					<h1 className={styles.title}>Computer Integrated Manufacturing</h1>
					<p className={styles.text}>Our mission is to rationalize the consumption of the Earth&apos;s resources,
						through the introduction of computer technology in the global industry</p>
				</div>
				<div className={styles.sphere}>
					<Particles
						id="tsparticles"
						className={styles.content}
						init={particlesInit}
						options={options}
						style={{ borderRadius: '50%' }}
					/>
				</div>
			</div>
		</main>
	)
}

export default Main