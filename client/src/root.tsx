import {
	Links,
	Meta,
	Outlet,
	Scripts,
	ScrollRestoration
} from "react-router"

import { Toaster } from "sonner"

import "./index.css"
import AuthProvider from "./context/AuthProvider"

export function Layout({ children }: {
	children: React.ReactNode
}) {
	return (
		<html lang="en">
			<head>
				<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-TVDS3S3L" />
				<script
					dangerouslySetInnerHTML={{
						__html: `
							window.dataLayer = window.dataLayer || [];
							function gtag(){dataLayer.push(arguments);}
							gtag('js', new Date());
						`
					}}
				/>
				<meta charSet="UTF-8" />
				<meta
					name="viewport"
					content="width=device-width, initial-scale=1.0"
				/>

				<link rel="icon" type="image/svg+xml" href="favicon.svg" />

				<Meta />
				<Links />

				<link
					rel="prefetch"
					href="/fonts/InterVariable.woff2"
					as="font"
					type="font/woff2"
					crossOrigin="anonymous" 
				/>
			</head>

			<body>
				{children}

				<ScrollRestoration />
				<Scripts />
			</body>
		</html>
	)
}

export default function Root() {
	return (
		<>
			<Toaster />
			<AuthProvider />
		</>
	)
}