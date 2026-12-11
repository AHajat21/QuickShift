import React, { useEffect, useMemo, useRef, useState } from "react";
import styles from "./Unavailabilities.module.css";
import { api } from "../../services/api";
import { timeToMinutes } from "../../utils/helper";
import { toast } from "sonner";
import ErrorPage from "../../states/ErrorPage/ErrorPage";
import LoadingPage from "../../states/LoadingPage/LoadingPage";
import { useAuth } from "../../context/AuthProvider";
import CreateCompanyPage from "../../states/CreateCompanyPage/CreateCompany";
import { Link } from "react-router";

type NewUnavailability = { employeeId: string; startTime: string };

const DAYS: DayOfWeek[] = ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY", "SUNDAY"];
const HOURS = Array.from({ length: 24 }, (_, index) => index);
const formatDay = (day: string) => day.charAt(0) + day.slice(1).toLowerCase();

const Unavailabilities = () => {
	const { user } = useAuth();
	const companyId = user?.companyId;
	const [loading, setLoading] = useState(true);
	const [isError, setIsError] = useState(false);
	const [unavailabilities, setUnavailabilities] = useState<Unavailability[]>([]);
	const [newUnavailability, setNewUnavailability] = useState<NewUnavailability>();
	const [selectedDay, setSelectedDay] = useState<DayOfWeek>("MONDAY");
	const [employees, setEmployees] = useState<Employee[]>([]);
	const [startTimeIndicatorPosition, setStartTimeIndicatorPosition] = useState(0);
	const selectedCellRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		let active = true
		const load = async () => {
			if (!companyId) { setLoading(false); return; }
			try {
				const [availabilityResponse, employeeResponse] = await Promise.all([
					api.get("/companies/availabilities"),
					api.get("/employees"),
				]);
				if (!active) return;
				setUnavailabilities(availabilityResponse.data.unavailabilities ?? []);
				setEmployees(employeeResponse.data.employees ?? []);
			} catch (error) {
				console.error("Failed to fetch unavailability data:", error);
					if (active) setIsError(true)
			} finally {
				if (active) setLoading(false)
			}
		}
		load()
		return () => { active = false }
	}, [companyId])

	useEffect(() => {
		const handleOutside = (event: MouseEvent) => {
			if (newUnavailability && selectedCellRef.current &&
					!selectedCellRef.current.contains(event.target as Node)) {
					setNewUnavailability(undefined);
			}
		};
		document.addEventListener("mousedown", handleOutside);
		return () => document.removeEventListener("mousedown", handleOutside);
	}, [newUnavailability]);

	const dayUnavailabilities = useMemo(
		() => unavailabilities.filter(item => item.day === selectedDay),
		[unavailabilities, selectedDay],
	);

	const createUnavailability = async (employeeId: string, startTime: string, endTime: string) => {
		const promise = api.post(`/employees/${employeeId}/availabilities`, {
			startTime, endTime, day: selectedDay,
		});
		toast.promise(promise, {
			loading: "Adding unavailable time...",
			success: response => {
					setUnavailabilities(previous => [...previous, response.data.unavailability]);
					return "Unavailable time added.";
			},
			error: error => {
					console.error("Failed to create unavailability:", error);
					return "Couldn't add unavailable time. Please try again.";
			},
		});
	};

	const deleteUnavailability = async (employeeId: string, id: number) => {
		const promise = api.delete(`/employees/${employeeId}/availabilities/${id}`);
		toast.promise(promise, {
			loading: "Removing unavailable time...",
			success: () => {
					setUnavailabilities(previous => previous.filter(item => item.id !== id));
					return "Unavailable time removed.";
			},
			error: error => {
					console.error("Failed to delete unavailability:", error);
					return "Couldn't remove unavailable time. Please try again.";
			},
		});
	};

	const handleTimelineClick = (event: React.MouseEvent<HTMLDivElement>, employeeId: string) => {
		const bounds = event.currentTarget.getBoundingClientRect();
		const fraction = Math.min(Math.max((event.clientX - bounds.left) / bounds.width, 0), 1);
		const minutes = Math.min(Math.round((fraction * 1440) / 15) * 15, 1425);
		const time = `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

		if (!newUnavailability) {
			setNewUnavailability({ employeeId, startTime: time });
			setStartTimeIndicatorPosition((minutes / 1440) * 100);
			return;
		}
		if (newUnavailability.employeeId !== employeeId) {
			setNewUnavailability(undefined);
			return;
		}
		if (minutes <= timeToMinutes(newUnavailability.startTime)) {
			toast.error("End time must be later than the start time.");
			return;
		}
		void createUnavailability(employeeId, newUnavailability.startTime, time);
		setNewUnavailability(undefined);
	};

	
	if (loading) return <LoadingPage />;
	if (isError) return <ErrorPage />;
	if (!companyId) return <CreateCompanyPage />;
	if (employees.length === 0) return (
		<div className={styles.noEmployees}>
			<h2>Add your employees first</h2>
			<p>Once you've added employees to your company, you can record their unavailable times here.</p>
			<Link to="/company">Go to company settings <span aria-hidden="true">→</span></Link>
		</div>
	);

	return (
		<main className={styles.unavailabilitiesPage}>
			<header className={styles.pageHeader}>
				<div>
					<p className={styles.eyebrow}>STAFF MANAGEMENT</p>
					<h1>Employee unavailability</h1>
					<p className={styles.pageDescription}>
						Record when your team cannot work, so you can plan rotas with confidence.
					</p>
				</div>
			</header>

			<section className={styles.plannerPanel}>
				<div className={styles.plannerToolbar}>
					<div className={styles.dayPicker}>
						<label htmlFor="selectedDay">Showing</label>
						<select id="selectedDay" value={selectedDay}
							onChange={event => {
								setSelectedDay(event.target.value as DayOfWeek);
								setNewUnavailability(undefined);
							}}>
							{DAYS.map(day => <option key={day} value={day}>{formatDay(day)}</option>)}
						</select>
					</div>
					<div className={styles.legend}><span className={styles.legendSwatch} />Unavailable</div>
				</div>

				<div className={styles.timelineInstructions}>
					<span className={styles.instructionIcon}>i</span>
					<p>Select a start time and then an end time in the same employee's row. Times are set in 15-minute intervals.</p>
				</div>

				<div className={styles.chartContainer}>
					<div className={styles.unavailabilitiesChart}>
						<div className={styles.corner}><span>EMPLOYEE</span></div>
						<div className={styles.timesHeader}>
								{HOURS.map(hour => <div key={hour} className={styles.hourLabel}>
									{hour % 2 === 0 ? String(hour).padStart(2, "0") : ""}
								</div>)}
						</div>

						{employees.map(employee => {
							const periods = dayUnavailabilities.filter(item => item.employeeId === employee.id);
							const selecting = newUnavailability?.employeeId === employee.id;
							return (
								<React.Fragment key={employee.id}>
									<div className={styles.employeeCell}>
										<span className={styles.employeeAvatar}>
											{employee.firstName.charAt(0)}{employee.lastName.charAt(0)}
										</span>
										<span className={styles.employeeName}>{employee.firstName} {employee.lastName}</span>
									</div>
									<div
										className={`${styles.unavailabilityCell} ${selecting ? styles.isSelecting : ""}`}
										ref={selecting ? selectedCellRef : null}
										onClick={event => handleTimelineClick(event, employee.id)}
										role="button"
										tabIndex={0}
										aria-label={`Add unavailable time for ${employee.firstName} ${employee.lastName}`}
										onKeyDown={event => {
											if (event.key === "Escape") setNewUnavailability(undefined);
										}}
									>
										{periods.map(period => {
											const start = timeToMinutes(period.startTime);
											const end = timeToMinutes(period.endTime);
											return (
											<div key={period.id} className={styles.unavailabilityBar}
												title={`${period.startTime} - ${period.endTime}`}
												style={{
													left: `${start / 1440 * 100}%`,
													width: `${(end - start) / 1440 * 100}%`,
												}}
												onClick={e => e.stopPropagation()}>
												<span className={styles.barLabel}>{(end - start) > 1440 / 12 && `${period.startTime} - ${period.endTime}`}</span>
												<button type="button" className={styles.deleteUnavailability}
													aria-label={`Delete unavailable time ${period.startTime} to ${period.endTime}`}
													title="Remove"
													onClick={e => {
														e.stopPropagation();
														void deleteUnavailability(period.employeeId, period.id);
													}}>X</button>
												</div>
											)
										})}
										{selecting && <div className={styles.startTimeIndicator}
											style={{ left: `${startTimeIndicatorPosition}%` }}>
											<span>{newUnavailability.startTime}</span>
										</div>}
									</div>
								</React.Fragment>
							)
						})}
					</div>
				</div>
				<div className={styles.timelineFooter}>
					<span>{formatDay(selectedDay)} · {employees.length} {employees.length === 1 ? "employee" : "employees"}</span>
					<span>00:00 - 24:00</span>
				</div>
			</section>

			<aside className={styles.pageTip}>
				<strong>How it works</strong>
				<p>Click once on an employee's row to choose when their unavailability starts. Then click again in the same row to set the end time. Select the x on a red block to remove it.</p>
			</aside>
		</main>
	)
}

export default Unavailabilities