import type { Config } from "@react-router/dev/config";

export default {
	appDirectory: "src",
	ssr: false,

	prerender: [
		"/",
		"/features",
		"/staff-rota-software",
		"/how-to-manage-employee-availability",
		"/how-to-create-weekly-staff-rotas",
		"/common-staff-scheduling-mistakes"
	]
} satisfies Config;