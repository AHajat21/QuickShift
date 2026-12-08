import { useEffect, useState } from "react";
import { Link } from "react-router";

import { useAuth } from "../../context/AuthProvider.tsx";
import { api } from "../../services/api.js";

import styles from "./Dashboard.module.css";
import ErrorPage from "../../states/ErrorPage/ErrorPage.tsx";
import LoadingPage from "../../states/LoadingPage/LoadingPage.tsx";

type DashboardShift = {
	id: string;
	timetableId: string;
	startTime: string;
	endTime: string;
	timetable: {
		name: string;
	};
	employee: {
		firstName: string;
		lastName: string;
	};
};

type TimetableGroup = {
	name: string;
	shifts: DashboardShift[];
};

type ShiftsByTimetable = Record<string, TimetableGroup>;

const formatDate = (date: Date) =>
	date.toLocaleDateString("en-GB", {
		weekday: "long",
		day: "numeric",
		month: "long",
		year: "numeric",
	});

const Dashboard = () => {
	const { user } = useAuth();
	const companyId = user?.companyId;

	const [loading, setLoading] = useState(true);
	const [isError, setIsError] = useState(false);
	const [shiftsByTimetable, setShiftsByTimetable] =
		useState<ShiftsByTimetable>({});

	const today = new Date();
	const todayLabel = formatDate(today);

	useEffect(() => {
		let isCurrent = true;

		const getDashboardData = async () => {
			setLoading(true);
			setIsError(false);

			if (!companyId) {
				setShiftsByTimetable({});
				setLoading(false);
				return;
			}

			try {
				const response = await api.get("/timetables/shifts/today");
				const todayShifts: DashboardShift[] =
					response.data.todayShifts ?? [];

				const groupedShifts = todayShifts.reduce<ShiftsByTimetable>(
					(groups, shift) => {
						const timetableId = shift.timetableId;

						if (!groups[timetableId]) {
							groups[timetableId] = {
								name: shift.timetable.name,
								shifts: [],
							};
						}

						groups[timetableId].shifts.push(shift);
						return groups;
					},
					{},
				);

				Object.values(groupedShifts).forEach((group) => {
					group.shifts.sort((a, b) =>
						a.startTime.localeCompare(b.startTime),
					);
				});

				if (isCurrent) setShiftsByTimetable(groupedShifts);
			} catch (error) {
				console.error("Failed to fetch dashboard data:", error);
				if (isCurrent) setIsError(true);
			} finally {
				if (isCurrent) setLoading(false);
			}
		};

		getDashboardData();

		return () => {
			isCurrent = false;
		};
	}, [companyId]);

	if (loading) return <LoadingPage />;
	if (isError) return <ErrorPage />;

	const timetableGroups = Object.entries(shiftsByTimetable);
	const totalShifts = timetableGroups.reduce(
		(total, [, group]) => total + group.shifts.length,
		0,
	);

	return (
		<main className={styles.dashboard}>
			<header className={styles.pageHeader}>
				<div>
					<p className={styles.eyebrow}>WORKSPACE</p>
					<h1>Dashboard</h1>
					<p className={styles.pageDescription}>
						An overview of your staff scheduling for today.
					</p>
				</div>
				<p className={styles.dateLabel}>{todayLabel}</p>
			</header>

			{user?.isGuest && (
				<aside className={`${styles.notice} ${styles.guestNotice}`}>
					<div className={styles.noticeCopy}>
						<strong>Your account is in guest mode</strong>
						<p>
							Register to keep your company, employee and rota data
							after your guest session ends.
						</p>
					</div>
					<Link to="/register" className={styles.noticeAction}>
						Create an account
					</Link>
				</aside>
			)}

			<aside className={`${styles.notice} ${styles.betaNotice}`}>
				<div className={styles.betaMark}>BETA</div>
				<div className={styles.noticeCopy}>
					<strong>QuickShift is still in beta</strong>
					<p>
						If you spot an issue or have an idea, I’d appreciate your
						feedback.
					</p>
				</div>
				<a
					className={styles.noticeAction}
					href="mailto:quickshiftsupport@gmail.com"
				>
					Send feedback
				</a>
			</aside>

			<section className={styles.section} aria-labelledby="shortcuts-heading">
				<div className={styles.sectionHeading}>
					<div>
						<p className={styles.eyebrow}>GET THINGS DONE</p>
						<h2 id="shortcuts-heading">Your workspace</h2>
					</div>
				</div>

				<div className={styles.shortcutGrid}>
					<Link to="/company" className={styles.shortcutCard}>
						<span className={`${styles.shortcutIcon} ${styles.companyIcon}`}>
							C
						</span>
						<span className={styles.shortcutText}>
							<strong>Company & staff</strong>
							<span>
								{companyId
									? "Manage your company and employees"
									: "Set up your company and add employees"}
							</span>
						</span>
						<span className={styles.cardArrow} aria-hidden="true">
							→
						</span>
					</Link>

					<Link to="/availabilities" className={styles.shortcutCard}>
						<span className={`${styles.shortcutIcon} ${styles.availabilityIcon}`}>
							A
						</span>
						<span className={styles.shortcutText}>
							<strong>Availabilities</strong>
							<span>Keep track of when staff can work</span>
						</span>
						<span className={styles.cardArrow} aria-hidden="true">
							→
						</span>
					</Link>

					<Link to="/timetables" className={styles.shortcutCard}>
						<span className={`${styles.shortcutIcon} ${styles.timetableIcon}`}>
							T
						</span>
						<span className={styles.shortcutText}>
							<strong>Timetables</strong>
							<span>Create and manage weekly rotas</span>
						</span>
						<span className={styles.cardArrow} aria-hidden="true">
							→
						</span>
					</Link>
				</div>
			</section>

			<section className={styles.section} aria-labelledby="today-heading">
				<div className={styles.sectionHeading}>
					<div>
						<p className={styles.eyebrow}>DAILY OVERVIEW</p>
						<h2 id="today-heading">Today's shifts</h2>
					</div>
					{companyId && (
						<span className={styles.shiftCount}>
							{totalShifts} {totalShifts === 1 ? "shift" : "shifts"}
						</span>
					)}
				</div>

				{!companyId ? (
					<div className={styles.emptyState}>
						<div className={styles.emptyStateIcon}>+</div>
						<div>
							<h3>Start by setting up your company</h3>
							<p>
								Add your business and employees to start building
								your weekly rotas.
							</p>
						</div>
						<Link to="/company" className={styles.primaryButton}>
							Set up company
						</Link>
					</div>
				) : timetableGroups.length === 0 ? (
					<div className={styles.emptyState}>
						<div className={styles.emptyStateIcon}>✓</div>
						<div>
							<h3>No shifts scheduled for today</h3>
							<p>
								There are no shifts on your rota for {todayLabel}.
							</p>
						</div>
						<Link to="/timetables" className={styles.textButton}>
							View timetables <span aria-hidden="true">→</span>
						</Link>
					</div>
				) : (
					<div className={styles.timetableGrid}>
						{timetableGroups.map(([timetableId, timetable]) => (
							<article className={styles.timetableCard} key={timetableId}>
								<div className={styles.timetableHeader}>
									<div>
										<h3>{timetable.name}</h3>
										<p>
											{timetable.shifts.length}{" "}
											{timetable.shifts.length === 1 ? "shift" : "shifts"}
										</p>
									</div>
									<Link
										to={`/timetables/${timetableId}`}
										className={styles.viewLink}
									>
										View rota <span aria-hidden="true">→</span>
									</Link>
								</div>

								<div className={styles.shiftList}>
									{timetable.shifts.map((shift) => (
										<div className={styles.shiftRow} key={shift.id}>
											<div className={styles.shiftTime}>
												<strong>{shift.startTime}</strong>
												<span>{shift.endTime}</span>
											</div>
											<div className={styles.shiftEmployee}>
												<span className={styles.employeeInitials}>
													{shift.employee.firstName.charAt(0)}
													{shift.employee.lastName.charAt(0)}
												</span>
												<span>
													<strong>
														{shift.employee.firstName}{" "}
														{shift.employee.lastName}
													</strong>
													<small>Scheduled</small>
												</span>
											</div>
										</div>
									))}
								</div>
							</article>
						))}
					</div>
				)}
			</section>
		</main>
	);
};

export default Dashboard;
