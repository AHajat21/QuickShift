import { Navigate, Outlet } from "react-router"
import { useAuth } from "../context/AuthProvider"
import LoadingPage from "../states/LoadingPage/LoadingPage"

const ProtectedRoute = () => {
	const { user, loading } = useAuth()

	if (loading) {
		return <LoadingPage />
	}

	if (!user) {
		return <Navigate to="/register" replace />
	}

	return <Outlet />
}

export default ProtectedRoute