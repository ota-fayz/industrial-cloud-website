import styles from './header.module.scss'
import Link from 'next/link'
import {toast} from 'react-toastify'
import {IconLogo} from "@/components/icons/logo"

export const Header = () => {
    const handleNotify = () => toast.warning('We are working on a new website, it will be ready soon!')

    return (
        <header className={`${styles.header} container-fluid`}>
            <div className={`${styles.wrap} container`}>
                <div className={styles.links}>
                    <Link className={styles.logo} href="/">
                        <IconLogo />
                        Industrial Cloud
                    </Link>
                </div>
            </div>
        </header>
    )
}
