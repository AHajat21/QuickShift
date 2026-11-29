import {
	type RouteConfig,
	index,
	route,
	layout
} from "@react-router/dev/routes"

// Public pages
export default [
	index("./pages/LandingPage/LandingPage.tsx"),

	route(
		"features",
		"./pages/SEOPages/Features.tsx"
	),
	route(
		"staff-rota-software",
		"./pages/SEOPages/StaffRotaSoftware.tsx"
	),
	route(
		"how-to-manage-employee-availability",
		"./pages/SEOPages/HowToManageEmployeeAvailability.tsx"
	),
	route(
		"how-to-create-weekly-staff-rotas",
		"./pages/SEOPages/HowToCreateWeeklyStaffRotas.tsx"
	),
	route(
		"common-staff-scheduling-mistakes",
		"./pages/SEOPages/CommonStaffSchedulingMistakes.tsx"
	),

	// Authentication pages
	route("login", "./pages/Auth/Login.tsx"),
	route("register", "./pages/Auth/Register.tsx"),

	// Protected application pages
	layout("./components/ProtectedRoute.tsx", [
		layout("./layouts/AppLayout.tsx", [
			route("dashboard", "./pages/Dashboard/Dashboard.tsx"),
			route("timetables", "./pages/Timetables/Timetables.tsx"),
			route("timetables/:timetableId", "./pages/Timetables/ManageTimetable.tsx"),
			route("company", "./pages/Company/Company.tsx"),
			route("availabilities", "./pages/Unavailabilities/Unavailabilities.tsx"),
			route("settings", "./pages/Settings/SettingsPage.tsx")
		])
	])
] satisfies RouteConfig