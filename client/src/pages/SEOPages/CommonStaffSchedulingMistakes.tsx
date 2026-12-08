import type { MetaFunction } from 'react-router'
import SEOPageLayout from './SEOLayout'

export const meta: MetaFunction = () => {
	return [
		{ title: "7 common staff scheduling mistakes to avoid | QuickShift" },
		{
			name: "description",
			content: "Discover common employee scheduling mistakes and learn how better planning and organisation can improve your staff rota management."
		},
		{
			tagName: "link",
			rel: "canonical",
			href: "https://quick-shift-roan.vercel.app/common-staff-scheduling-mistakes"
		},
		{
			property: "og:title",
			content: "7 common staff scheduling mistakes to avoid | QuickShift"
		},
		{
			property: "og:description",
			content: "Discover common employee scheduling mistakes and learn how better planning and organisation can improve your staff rota management."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			property: "og:url",
			content: "https://quick-shift-roan.vercel.app/common-staff-scheduling-mistakes"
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
			content: "7 common staff scheduling mistakes to avoid | QuickShift"
		},
		{
			name: "twitter:description",
			content: "Discover common employee scheduling mistakes and learn how better planning and organisation can improve your staff rota management."
		}
   ]
}

const CommonStaffSchedulingMistakes = () => {
	return (
		<SEOPageLayout
			eyebrow="STAFF SCHEDULING GUIDE"
			title="5 common staff scheduling mistakes to avoid"
			description="Discover common employee scheduling mistakes. Learn how better planning and organisation can improve your staff rota management."
		>

			<section>
				<h2>Why effective staff scheduling matters</h2>

				<p>
					As a manager, creating schedules is an important responsibility,
					particularly when trying to meet the requests of individual employees.
				</p>

				<p>
					Poor scheduling can lead to confusion,
					unhappy employees and suboptimal workflows.
				</p>

				<p>
					Here are five common mistakes worth avoiding.
				</p>
			</section>


			<section>
				<h2>1. Prioritising availabilities of all your employees</h2>

				<p>
					Keeping your employee availability information organised
					and at hand when creating your rota is crucial.
				</p>				

				<p>
					It is a manager's duty to meet the requests of employees where possible
					however, it's not uncommon for multiple employees to have overlapping requests.
				</p>

				<p>
					In this situation i
				</p>

			</section>


			<section>
				<h2>2. Creating schedules at the last minute</h2>

				<p>
					Leaving staff scheduling until the last
					minute always creates unnecessary pressure.
				</p>

				<p>
					Employees may have personal commitments
					and need sufficient notice to organise
					their own schedules.
				</p>

				<p>
					Try to establish a consistent scheduling
					routine and prepare rotas in advance.
				</p>
			</section>


			<section>
				<h2>3. Distributing shifts unfairly</h2>

				<p>
					Consistently assigning undesirable shifts
					to the same employees can create frustration
					within a team.
				</p>

				<p>
					Where practical, consider how shifts and
					working hours are distributed across
					your employees.
				</p>
			</section>


			<section>
				<h2>4. Forgetting about employee time off</h2>

				<p>
					Employee time off needs to be considered
					when preparing weekly schedules.
				</p>

				<p>
					Failing to account for approved holidays
					or other periods of unavailability can
					result in scheduling conflicts.
				</p>
			</section>


			<section>
				<h2>5. Poor communication</h2>

				<p>
					Even a well-organised rota is ineffective
					if employees cannot easily access it.
				</p>

				<p>
					Make sure employees know where to find
					their schedules and how changes will
					be communicated.
				</p>
			</section>


			<section>
				<h2>6. Relying on scattered spreadsheets and messages</h2>

				<p>
					Managing employee information across
					multiple documents and conversations
					can make scheduling unnecessarily
					complicated.
				</p>

				<p>
					Keeping employee information, availability
					and schedules organised in one place
					can make the process easier to manage.
				</p>
			</section>


			<section>
				<h2>Making staff scheduling simpler</h2>

				<p>
					Avoiding these mistakes starts with
					good organisation, clear communication
					and a consistent scheduling process.
				</p>

				<p>
					QuickShift helps small businesses
					organise employee availability,
					create weekly timetables and manage
					staff schedules in one place.
				</p>
			</section>
		</SEOPageLayout>
	)
}

export default CommonStaffSchedulingMistakes