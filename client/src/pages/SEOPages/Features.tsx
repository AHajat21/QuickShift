import type { MetaFunction } from 'react-router'
import SEOPageLayout from './SEOLayout.tsx'

export const meta: MetaFunction = () => {
	return [
		{ title: "Staff Scheduling Features | QuickShift" },
		{
			name: "description",
			content: "Discover QuickShift's staff scheduling features, including employee availability management, weekly rotas and timetable sharing."
		},
		{
			tagName: "link",
			rel: "canonical",
			href: "https://quick-shift-roan.vercel.app/features"
		},
		{
			property: "og:title",
			content: "Staff Scheduling Features | QuickShift"
		},
		{
			property: "og:description",
			content: "Discover simple staff scheduling features with QuickShift."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			property: "og:url",
			content: "https://quick-shift-roan.vercel.app/features"
		},
		{
			property: "og:image",
			content: "images/add-shift-demo.png"
		},
		
		{
			name: "twitter:card",
			content: "summary_large_image"
		},
		{
			name: "twitter:title",
			content: "Staff Scheduling Features | QuickShift"
		},
		{
			name: "twitter:description",
			content: "Discover QuickShift's staff scheduling features, including employee availability management, weekly rotas and timetable sharing."
		}
   ]
}

const Features = () => {
	return (
		<SEOPageLayout
			eyebrow="QUICKSHIFT FEATURES"
			title="Everything you need to manage your staff rotas"
			description="QuickShift makes it easier for small businesses to organise employee availability, create weekly schedules and manage staff shifts in one place."
		>

			<section>
				<h2>Simple staff rota management</h2>

				<p>
					Managing employee schedules doesn't need to involve
					complicated spreadsheets or constantly switching
					between different tools.
				</p>

				<p>
					QuickShift provides a straightforward way to organise
					your employees, manage their availability and create
					weekly staff rotas.
				</p>
			</section>


			<section>
				<h2>Manage employee availability</h2>

				<p>
					Keep track of when your employees are available to
					work throughout the week.
				</p>

				<p>
					Record employee availability and use that information
					when organising your weekly schedules.
				</p>
			</section>


			<section>
				<h2>Create weekly staff timetables</h2>

				<p>
					Build weekly employee schedules using an intuitive
					timetable interface.
				</p>

				<p>
					Organise shifts across different days and employees,
					making it easier to see how your team is scheduled.
				</p>
			</section>


			<section>
				<h2>Duplicate existing timetables</h2>

				<p>
					Avoid starting from scratch every week.
					Duplicate an existing timetable to create a new
					schedule more efficiently.
				</p>
			</section>


			<section>
				<h2>Manage employee time off</h2>

				<p>
					Keep track of employee time-off information
					alongside your scheduling process.
				</p>
			</section>


			<section>
				<h2>Download and share schedules</h2>

				<p>
					Download your completed staff timetables as PDFs
					so that you can distribute schedules to your team.
				</p>
			</section>


			<section>
				<h2>Designed for small businesses</h2>

				<p>
					QuickShift focuses on making everyday staff
					scheduling straightforward.
				</p>

				<p>
					Whether you manage a small restaurant, shop or
					another business with employees working different
					shifts, QuickShift aims to make organising your
					team's schedules simpler.
				</p>
			</section>

		</SEOPageLayout>
	)
}

export default Features