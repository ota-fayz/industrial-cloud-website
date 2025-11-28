import styles from './menu.module.scss'
import Link from 'next/link'
import {useMenu} from './useMenu'
import {IconClose} from '@/components/icons/close'
import {IconLogo} from "@/components/icons/logo";

export const Menu = () => {
    const {open, handleClick, handleNotify} = useMenu()

    // TODO: Check and remove deleted images, icons and styles
    return (
        <>
            <div className={`${styles.menuContainer} container-fluid`}>
                {/*<button className={styles.wrapIcon} onClick={handleClick}>*/}
                {/*    <IconMenu/>*/}
                {/*</button>*/}
                <Link className={styles.logo} href="/">
                    <IconLogo />
                    Industrial Cloud
                </Link>
            </div>
            <div
                className={
                    open ? `${styles.sidebar} ${styles.transform}` : styles.sidebar
                }
            >
                <div className={`${styles.header} container-fluid`}>
                    <button className={styles.wrapIcon} onClick={handleClick}>
                        <IconClose/>
                    </button>
                    <Link onClick={handleClick} className={styles.logo} href="/">
                        <IconLogo />
                        Industrial Cloud
                    </Link>
                </div>
            </div>
        </>
    )
}
