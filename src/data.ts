// Sample data only. Every name here is made up.
// Replace these exports with database reads when the backend is added.

export type Status = 'Active' | 'Engaged' | 'Disengaged' | 'Subscription expired'

export interface Student {
  id: string
  name: string
  course: string
  level: string
  done: number
  total: number
  next: string
  status: Status
  /** 0 = due this month, 1 = last month, 2 = two months ago, null = not due */
  renewal: number | null
  note?: string
}

export interface ClassSlot {
  id: string
  time: string
  studentId: string
  topic: string
}

export interface Recording {
  id: string
  studentId: string
  lesson: string
  submittedAt: Date
}

const hoursAgo = (h: number) => new Date(Date.now() - h * 3600_000)

export const REVIEW_TARGET_HOURS = 48

export const teacher = { name: 'Demo Teacher' }

export const students: Student[] = [
  { id: 's1', name: 'Ananya R.', course: 'Carnatic Classical Vocal', level: 'Preparatory', done: 10, total: 12, next: 'Today, 5:00 PM', status: 'Active', renewal: 0 },
  { id: 's2', name: 'Karthik M.', course: 'Telugu Film Music', level: 'Preparatory', done: 3, total: 12, next: 'Today, 6:00 PM', status: 'Engaged', renewal: null },
  { id: 's3', name: 'Meghana S.', course: 'Carnatic Classical Vocal', level: 'Intermediate', done: 15, total: 24, next: 'Today, 7:00 PM', status: 'Active', renewal: null },
  { id: 's4', name: 'Rohit V.', course: 'Kannada Film Music', level: 'Preparatory', done: 11, total: 12, next: 'Tomorrow, 5:00 PM', status: 'Disengaged', renewal: 1, note: 'Not interested: timing' },
  { id: 's5', name: 'Sahana K.', course: 'Telugu Karaoke', level: 'Preparatory', done: 12, total: 12, next: 'Not booked', status: 'Subscription expired', renewal: 2 },
]

export const todaysClasses: ClassSlot[] = [
  { id: 'c1', time: '5:00 PM', studentId: 's1', topic: 'Sarali varisai' },
  { id: 'c2', time: '6:00 PM', studentId: 's2', topic: 'Breath control' },
  { id: 'c3', time: '7:00 PM', studentId: 's3', topic: 'Geethams' },
]

export const pendingReviews: Recording[] = [
  { id: 'r1', studentId: 's3', lesson: 'Geetham practice', submittedAt: hoursAgo(50) },
  { id: 'r2', studentId: 's1', lesson: 'Sarali varisai 1–4', submittedAt: hoursAgo(30) },
  { id: 'r3', studentId: 's4', lesson: 'Pallavi practice', submittedAt: hoursAgo(5) },
]
