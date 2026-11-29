import {
	Links,
	Meta,
	Outlet,
	Scripts,
	ScrollRestoration
} from "react-router"

import { AuthProvider } from "./context/AuthContext"
import { Toaster } from "sonner"

import "./index.css"

export function Layout({ children }: {
	children: React.ReactNode
}) {
	return (
		<html lang="en">
			<head>
				<meta charSet="UTF-8" />
				<meta
					name="viewport"
					content="width=device-width, initial-scale=1.0"
				/>

				<link rel="icon" type="image/svg+xml" href="/favicon.svg" />

				<Meta />
				<Links />

				<link rel="preconnect" href="https://fonts.googleapis.com" />
				<link
					rel="preconnect"
					href="https://fonts.gstatic.com"
					crossOrigin="anonymous"
				/>
				<link
					href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap"
					rel="stylesheet"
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
		<AuthProvider>
			<Toaster position="top-right" richColors />
			<Outlet />
		</AuthProvider>
	)
}