import { Link } from 'react-router'
import styles from './SEOLayout.module.css'

interface SEOPageLayoutProps {
	eyebrow: string
	title: string
	description: string
	children: React.ReactNode
}

const SEOPageLayout = ({
    eyebrow,
    title,
    description,
    children
}: SEOPageLayoutProps) => {

	return (
		<main className={styles.page}>

			<header className={styles.navBar}>
				<Link to="/" className={styles.logo}>
					QuickShift
				</Link>

				<nav className={styles.navLinks}>
					<Link to="/how-to-create-weekly-staff-rotas">How it works</Link> |
					<Link to="/features">Features</Link> |
					<Link to="/staff-rota-software">About</Link>
				</nav>

				<div className={styles.navActions}>
					<Link to="/login" className={styles.loginButton}>
						Log in
					</Link>

					<Link to="/register" className={styles.primaryButton}>
						Get Started
					</Link>
				</div>
			</header>


			<section className={styles.hero}>
				<div className={styles.heroContent}>

					<span className={styles.eyebrow}>
						{eyebrow}
					</span>

					<h1>{title}</h1>

					<p>{description}</p>

					<Link to="/register" className={styles.primaryButton}>
						Get Started for free <span>→</span>
					</Link>

				</div>
			</section>


			<article className={styles.content}>
				{children}
			</article>


			<section className={styles.cta}>
				<h2>Ready to simplify your staff scheduling?</h2>

				<p>
					Organise employee availability and create weekly
					staff rotas with QuickShift.
				</p>

				<Link to="/register" className={styles.primaryButton}>
					Get Started for free →
				</Link>
			</section>


			<footer className={styles.footer}>
				<div className={styles.footerTop}>
					<div className={styles.footerBrand}>
						<Link to="/" className={styles.logo}>QuickShift</Link>
						<p>A simpler way to manage your team's shifts.</p>
					</div>

					<div className={styles.footerLinks}>
						<div>
							<h4>Explore</h4>
							<a href="#features">Features</a>
							<a href="#how-it-works">How it works</a>
							<a href="#about">About</a>
						</div>

						<div>
							<h4>Account</h4>
							<Link to="/login">Log in</Link>
							<Link to="/register">Get Started</Link>
						</div>

						<div>
							<a href="mailto:quickshiftsupport@gmail.com">quickshiftsupport@gmail.com</a>
						</div>
					</div>
				</div>

				<div className={styles.footerBottom}>
					<p>
						© {new Date().getFullYear()} QuickShift.
						All rights reserved.
					</p>
					<p>Built to make scheduling simpler.</p>
				</div>
			</footer>

		</main>
	)
}

export default SEOPageLayout