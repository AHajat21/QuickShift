import type { MetaFunction } from 'react-router'
import SEOPageLayout from './SEOLayout'

export const meta: MetaFunction = () => {
	return [
		{ title: "How to manage employee availability effectively | QuickShift" },
		{
			name: "description",
			content: "Learn how to organise employee availability, account for working preferences and make staff scheduling easier for your business."
		},
		{
			tagName: "link",
			rel: "canonical",
			href: "https://quick-shift-roan.vercel.app/how-to-manage-employee-availability"
		},
		{
			property: "og:title",
			content: "How to manage employee availability effectively | QuickShift"
		},
		{
			property: "og:description",
			content: "Learn how to organise employee availability, account for working preferences and make staff scheduling easier for your business."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			property: "og:url",
			content: "https://quick-shift-roan.vercel.app/how-to-manage-employee-availability"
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
			content: "How to manage employee availability effectively | QuickShift"
		},
		{
			name: "twitter:description",
			content: "Learn how to organise employee availability, account for working preferences and make staff scheduling easier for your business."
		}
   ]
}

const HowToManageEmployeeAvailability = () => {
	return (
		<SEOPageLayout
			eyebrow="STAFF SCHEDULING GUIDE"
			title="How to manage employee availability effectively"
			description="Learn how to organise employee availability, account for working preferences and make staff scheduling easier for your business."
		>
			<section>
				<h2>Why is employee availability important?</h2>

				<p>
					Understanding when employees are available to work
					is an important part of creating an effective staff
					rota.
				</p>

				<p>
					Without a clear record of availability, managers
					may spend unnecessary time checking working
					preferences, resolving scheduling conflicts and
					making changes to existing timetables.
				</p>

				<p>
					Keeping availability organised helps make the
					scheduling process more predictable.
				</p>
			</section>


			<section>
				<h2>1. Establish employee availability</h2>

				<p>
					Start by understanding when each employee is
					generally available to work.
				</p>

				<p>
					Consider:
				</p>

				<ul>
					<li>Which days employees can work.</li>
					<li>Which times employees are available.</li>
					<li>Any regular commitments affecting availability.</li>
					<li>Changes to availability throughout the week.</li>
				</ul>
			</section>


			<section>
				<h2>2. Keep availability information organised</h2>

				<p>
					Avoid relying entirely on messages or verbal
					conversations to remember when employees can work.
				</p>

				<p>
					Maintaining a central record makes it easier
					to reference availability when creating new
					staff schedules.
				</p>
			</section>


			<section>
				<h2>3. Consider employee time off</h2>

				<p>
					Regular availability and requested time off
					are two different things.
				</p>

				<p>
					When organising a staff rota, remember to account
					for employees who are unavailable due to holidays,
					appointments or other commitments.
				</p>
			</section>


			<section>
				<h2>4. Review availability before creating a rota</h2>

				<p>
					Before assigning shifts, review your employees'
					availability for the period you're scheduling.
				</p>

				<p>
					This can help reduce unnecessary changes and
					avoid assigning shifts that employees cannot
					reasonably work.
				</p>
			</section>


			<section>
				<h2>5. Use scheduling software to stay organised</h2>

				<p>
					Managing availability becomes more difficult
					when information is scattered across different
					spreadsheets, messages and documents.
				</p>

				<p>
					Staff scheduling software such as QuickShift
					provides a central place to record employee
					availability and organise weekly timetables.
				</p>
			</section>


			<section>
				<h2>Final thoughts</h2>

				<p>
					Effective employee availability management
					starts with clear communication and organised
					information.
				</p>

				<p>
					By keeping availability up to date and reviewing
					it before creating schedules, managers can make
					the rota planning process considerably simpler.
				</p>
			</section>
		</SEOPageLayout>
	)
}

export default HowToManageEmployeeAvailability