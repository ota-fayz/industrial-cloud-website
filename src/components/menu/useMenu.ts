import { useCallback, useEffect, useState } from "react"
import {toast} from "react-toastify";

export const useMenu = () => {
	const [open, setOpen] = useState(false)

	useEffect(() => {
		if (open) {
			setOpen(false)
		}
	}, [])

	const handleNotify = () => toast.warning('We are working on a new website, it will be ready soon!')

	const handleClick = useCallback(() => {
		const html = document.querySelector('html')
		setOpen(prev => !prev)
		if (html) {
			html.style.overflowY = open ? 'auto' : 'hidden'
		}
	}, [open, setOpen])

	return { open, handleClick, handleNotify }
}
