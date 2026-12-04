import type { MetaFunction } from 'react-router'
import SEOPageLayout from './SEOLayout'

export const meta: MetaFunction = () => {
	return [
		{ title: "Staff Rota Software For Small Businesses | QuickShift" },
		{
			name: "description",
			content: "Create weekly staff rotas, organise employee availability and manage shifts with straightforward staff scheduling software designed for small businesses."
		},
		{
			tagName: "link",
			rel: "canonical",
			href: "https://quick-shift-roan.vercel.app/staff-rota-software"
		},
		{
			property: "og:title",
			content: "Staff Rota Software For Small Businesses | QuickShift"
		},
		{
			property: "og:description",
			content: "Create weekly staff rotas, organise employee availability and manage shifts with straightforward staff scheduling software designed for small businesses."
		},
		{
			property: "og:type",
			content: "website",
		},
		{
			property: "og:url",
			content: "https://quick-shift-roan.vercel.app/staff-rota-software"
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
			content: "Staff Rota Software For Small Businesses | QuickShift"
		},
		{
			name: "twitter:description",
			content: "Create weekly staff rotas, organise employee availability and manage shifts with straightforward staff scheduling software designed for small businesses."
		}
   ]
}

const StaffRotaSoftware = () => {
	return (
		<SEOPageLayout
			eyebrow="STAFF ROTA SOFTWARE"
			title="Simplify staff scheduling with QuickShift"
			description="Create weekly staff rotas, organise employee availability and manage shifts with straightforward staff scheduling software designed for small businesses."
		>

			<section>
				<h2>What is staff rota software?</h2>

				<p>
					Staff rota software helps businesses organise
					employee working schedules. Instead of manually
					managing shifts through spreadsheets or paper
					timetables, managers can use scheduling software
					to organise their team's working hours in one place.
				</p>

				<p>
					A well-organised staff rota makes it easier to
					understand who is working, when employees are
					scheduled and how shifts are distributed throughout
					the week.
				</p>
			</section>


			<section>
				<h2>Why use staff scheduling software?</h2>

				<p>
					Managing staff schedules manually can become
					increasingly difficult as a business grows.
					Changes in employee availability, time off and
					working hours can make maintaining a rota
					unnecessarily time-consuming.
				</p>

				<p>
					Staff scheduling software helps bring this
					information together, making it easier to organise
					shifts and maintain a clear overview of your team.
				</p>

				<ul>
					<li>Keep employee schedules organised.</li>
					<li>Manage employee availability.</li>
					<li>Build weekly staff rotas.</li>
					<li>Keep track of employee time off.</li>
					<li>Share completed schedules with your team.</li>
				</ul>
			</section>


			<section>
				<h2>How QuickShift helps small businesses</h2>

				<p>
					QuickShift is designed to make staff rota
					management more straightforward.
				</p>

				<p>
					Managers can create employee profiles, record
					availability, organise shifts and build weekly
					timetables through one simple interface.
				</p>

				<p>
					Rather than maintaining multiple spreadsheets,
					QuickShift provides a central place to organise
					your team's schedules.
				</p>
			</section>


			<section>
				<h2>Who can benefit from QuickShift?</h2>

				<p>
					QuickShift is being developed with small businesses
					in mind, particularly those where employees work
					different shifts throughout the week.
				</p>

				<ul>
					<li>Restaurants and cafes.</li>
					<li>Takeaways and food businesses.</li>
					<li>Independent retail shops.</li>
					<li>Small hospitality businesses.</li>
					<li>Other businesses managing shift-based employees.</li>
				</ul>
			</section>


			<section>
				<h2>Get started with QuickShift</h2>

				<p>
					Start organising your employees and building
					weekly staff rotas with QuickShift.
				</p>
			</section>

		</SEOPageLayout>
	)
}

export default StaffRotaSoftware