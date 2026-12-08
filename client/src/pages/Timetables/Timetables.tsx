import React, { useEffect, useState } from 'react'
import { api } from '../../services/api'

import styles from './Timetables.module.css'
import { toast } from 'sonner'
import ErrorPage from '../../states/ErrorPage/ErrorPage'
import LoadingPage from '../../states/LoadingPage/LoadingPage'
import TimetableCard from './components/TimetableCard'
import { useAuth } from '../../context/AuthProvider'
import CreateCompanyPage from '../../states/CreateCompanyPage/CreateCompany'


const Timetables = () => {
	const { user } = useAuth()
	const [loading, setLoading] = useState(true)
	const [isError, setIsError] = useState(false)

	const [timetables, setTimetables] = useState<Timetable[]>([])
	const [name, setName] = useState("")
	const [weekDate, setWeekDate] = useState(new Date().toISOString().substring(0, 10))

	useEffect(() => {
		const fetchTimetables = async () => {
			try {
				if (!user?.companyId) return
				const response = await api.get("/timetables")
				setTimetables(response.data.timetables)
			} catch(error) {
				console.error("Failed to fetch timetables: ", error)
				setIsError(true)
			} finally {
				setLoading(false)
			}
		}

		fetchTimetables()
	}, [])


	const createTimetable = async (e: React.SubmitEvent) => {
		e.preventDefault()
		if (!name.trim() || !weekDate) return

		const promise = api.post("/timetables", {
			name: name.trim(),
			weekCommencing: weekDate
		})
		toast.promise(promise, {
			loading: "Creating timetable...",
			success: (response) => {
				setTimetables(prev => [...prev, response.data.timetable])
				setName("")
				setWeekDate("")

				return "Timetable created successfully!"
			},
			error: (error) => {
				console.error("Failed to create timetable:", error)
				return "Failed to create timetable. Please try again."
			} 
		})
	}
	const duplicateTimetable = async (tId: string, weekCommencing: string) => {
		const promise = api.post(`/timetables/${tId}`, {
			weekCommencing
		})
		toast.promise(promise, {
			loading: "Duplicating timetable...",
			success: (response) => {
				setTimetables(prev => [...prev, response.data.timetable])
				return "Duplicated timetable successfully!"
			},
			error: (error) => {
				console.error("Failed to duplicate timetable:", error)
				return "Failed to duplicate timetable. Please try again."
			}
		})
	}
	const deleteTimetable = async (tId: string) => {
		const confirmed = window.confirm(
			`Delete this timetable? This action is irreversible`,
		)
		if (!confirmed) return

		const promise = api.delete(`/timetables/${tId}`)
		toast.promise(promise, {
			loading: "Deleting timetable...",
			success: () => {
				setTimetables(prev => prev.filter(t => t.id !== tId))
				return "Timetable deleted successfully."
			},
			error: (error) => {
				console.error("Failed to create timetable:", error)
				return "Failed to create timetable. Please try again."
			}
		})
	}
	const renameTimetable = async (tId: string, name: string, previousValue: string) => {
		const promise = api.patch(`/timetables/${tId}`, {
			field: "name",
			value: name
		})
		toast.promise(promise, {
			loading: "Renaming timetable...",
			success: () => {
				setTimetables(prev => prev.map(t => t.id === tId ? {...t, name} : t))
				return "Timetable renamed successfully!"
			},
			error: (error) => {
				console.error("Failed to update timetable:", error)
				setTimetables(prev => prev.map(t => t.id === tId ? {...t, name: previousValue} : t))
				return "Failed to update timetable. Please try again."
			}
		})
	}


	if (loading) return <LoadingPage />
	if (isError) return <ErrorPage />
	if (!user?.companyId) return <CreateCompanyPage />

  	return (
		<div className={styles.timetablePage}>
			<div className={styles.header}>
				<h1>Timetables</h1>
				<p>Create and manage your weekly timetables.</p>
			</div>
			
			<form className={styles.createForm} onSubmit={createTimetable}>
				<div className={styles.formGroup}>
					<label htmlFor="timetableName">
						Name
					</label>

					<input
						id="timetableName"
						type="text"
						value={name}
						onChange={e => setName(e.target.value)}
						placeholder="e.g. Weekly kitchen staff rota"
						maxLength={100}
						required
					/>
				</div>

				<div className={styles.formGroup}>
					<label htmlFor="weekDate">
						Week
					</label>

					<input
						id="weekDate"
						type="date"
						value={weekDate}
						onChange={e => setWeekDate(e.target.value)}
						required
					/>
				</div>

				<button type="submit" className={styles.createButton}>
					Create timetable
				</button>
			</form>


			<div className={styles.timetableGrid}>
				{timetables.length === 0 ? 
					<div className={styles.timetableEmptyState}>
						<h2>No timetables yet</h2>
						<p>Create your first timetable to get started.</p>
					</div>
				: 
				timetables.map(t =>
					<TimetableCard key={t.id}
						t={t}
						setTimetables={setTimetables}
						deleteTimetable={deleteTimetable}
						duplicateTimetable={duplicateTimetable} 
						renameTimetable={renameTimetable}
					/>
				)}
			</div>
		</div>
	)
}

export default Timetables