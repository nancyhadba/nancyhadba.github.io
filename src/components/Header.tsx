import { useEffect, useState } from "react"
import { NAV } from "../data"
import Logo from "./Logo"

type Props = { dark: boolean; onToggleTheme: () => void }

export default function Header({ dark, onToggleTheme }: Props) {
	const [scrolled, setScrolled] = useState(false)
	const [open, setOpen] = useState(false)

	useEffect(() => {
		const on = () => setScrolled(scrollY > 30)
		on()
		addEventListener("scroll", on, { passive: true })
		return () => removeEventListener("scroll", on)
	}, [])

	return (
		<header id="hd" className={scrolled ? "s" : ""}>
			<div className="wrap">
				<nav>
					<Logo />
					<div
						className={"links" + (open ? " o" : "")}
						onClick={() => setOpen(false)}>
						{NAV.map(([label, href]) => (
							<a key={href} href={href}>
								{label}
							</a>
						))}
					</div>
					<div className="rt">
						<button
							id="th"
							aria-pressed={dark}
							onClick={onToggleTheme}
							aria-label={
								dark
									? "Switch to light mode"
									: "Switch to dark mode"
							}>
							{dark ? "☀" : "☾"}
						</button>
						<button
							id="bg"
							aria-label="Toggle menu"
							aria-expanded={open}
							onClick={() => setOpen((o) => !o)}>
							{open ? "✕" : "☰"}
						</button>
					</div>
				</nav>
			</div>
		</header>
	)
}
