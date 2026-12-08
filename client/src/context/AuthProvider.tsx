import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../services/api";
import { Outlet } from "react-router";


type AuthContextType = {
	user: User | null
	setUser: React.Dispatch<React.SetStateAction<User | null>>; 
	loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = () => {
	const [user, setUser] = useState<User | null>(null)
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		const getCurrentUser = async () => {
			try {
				const response = await api.get("/auth/me")
				setUser(response.data.user)
			} catch(error) {
				setUser(null)
				console.error("Failed to fetch user data")
			} finally {
				setLoading(false)
			}
		}

		getCurrentUser()
	}, [])

	return (
		<AuthContext.Provider value={{ user, setUser, loading }}>
			<Outlet />
			
		</AuthContext.Provider>
	)
}

export const useAuth = () => {
	const context = useContext(AuthContext)
	if (!context) {
		throw new Error("useAuth must be used within an AuthProvider")
	}
	return context
}

export default AuthProvider