import type { MetaFunction } from 'react-router'
import SEOPageLayout from './SEOLayout'

export const meta: MetaFunction = () => {
	return [
		{ title: "How to create a weekly staff rota | QuickShift" },
		{
			name: "description",
			content: "Learn how to create an organised weekly staff rota, assign employee shifts and manage your team's working schedules effectively."
		},
		{
			tagName: "link",
			rel: "canonical",
			href: "https://quick-shift-roan.vercel.app/how-to-create-weekly-staff-rotas"
		},
		{
			property: "og:title",
			content: "How to create a weekly staff rota | QuickShift"
		},
		{
			property: "og:description",
			content: "Learn how to create an organised weekly staff rota, assign employee shifts and manage your team's working schedules effectively."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			property: "og:url",
			content: "https://quick-shift-roan.vercel.app/how-to-create-weekly-staff-rotas"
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
			content: "How to create a weekly staff rota | QuickShift"
		},
		{
			name: "twitter:description",
			content: "Learn how to create an organised weekly staff rota, assign employee shifts and manage your team's working schedules effectively."
		}
   ]
}

const HowToCreateWeeklyStaffRotas = () => {
	return (
		<SEOPageLayout
			eyebrow="STAFF SCHEDULING GUIDE"
			title="How to create a weekly staff rota"
			description="Learn how to create an organised weekly staff rota, assign employee shifts and manage your team's working schedules effectively."
		>
			<section>
				<h2>What is a weekly staff rota?</h2>

				<p>
					A weekly staff rota is a schedule showing which
					employees are working on particular days and
					at what times.
				</p>

				<p>
					Businesses use staff rotas to organise working
					hours, coordinate employees and ensure their
					teams are scheduled appropriately throughout
					the week.
				</p>
			</section>


			<section>
				<h2>1. Understand your staffing requirements</h2>

				<p>
					Before creating a rota, establish how many
					employees you need and when they are required
					to work.
				</p>

				<p>
					Consider your business's opening hours,
					expected workload and the responsibilities
					that need covering.
				</p>
			</section>


			<section>
				<h2>2. Check employee availability</h2>

				<p>
					Review when your employees are available
					before assigning shifts.
				</p>

				<p>
					Account for regular availability, requested
					time off and any other commitments that
					could affect their working hours.
				</p>
			</section>


			<section>
				<h2>3. Assign employee shifts</h2>

				<p>
					Begin assigning employees to the shifts
					that need covering throughout the week.
				</p>

				<p>
					Try to distribute working hours fairly
					while considering employee availability,
					experience and business requirements.
				</p>
			</section>


			<section>
				<h2>4. Review the completed rota</h2>

				<p>
					Before finalising your schedule, review
					the entire week.
				</p>

				<ul>
					<li>Check that all required shifts are covered.</li>
					<li>Look for overlapping employee shifts.</li>
					<li>Review employee availability.</li>
					<li>Check for time-off conflicts.</li>
					<li>Consider whether working hours are distributed fairly.</li>
				</ul>
			</section>


			<section>
				<h2>5. Share the rota with your employees</h2>

				<p>
					Once your schedule is complete, make sure
					employees can access their working hours.
				</p>

				<p>
					Sharing a clear timetable helps employees
					understand when they're expected to work
					and reduces unnecessary confusion.
				</p>
			</section>


			<section>
				<h2>6. Make future scheduling easier</h2>

				<p>
					If your business follows similar scheduling
					patterns each week, you may be able to save
					time by reusing existing schedules as a
					starting point.
				</p>

				<p>
					QuickShift allows managers to duplicate
					existing timetables, helping reduce repetitive
					work when preparing future schedules.
				</p>
			</section>


			<section>
				<h2>Creating staff rotas with QuickShift</h2>

				<p>
					QuickShift provides a straightforward way
					to organise employee information, manage
					availability and create weekly staff timetables.
				</p>

				<p>
					Bring your scheduling process together
					and spend less time managing your team's
					working hours.
				</p>
			</section>
		</SEOPageLayout>
	)
}

export default HowToCreateWeeklyStaffRotas