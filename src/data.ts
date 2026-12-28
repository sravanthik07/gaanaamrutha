import type { Year } from './curriculum'

// Sample data only. Every name and fee here is made up.
// Replace these exports with database reads when the backend is added.

export type Status = 'Active' | 'Engaged' | 'Disengaged' | 'Subscription expired'

export interface Student {
  id: string
  name: string
  course: string
  year: Year
  /** rupees per class */
  fee: number
  /** student's IANA time zone */
  zone: string
  /** class hour in India, 24 h */
  istHour: number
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
  { id: 's1', name: 'Ananya R.', course: 'Carnatic Classical Music', year: 'Adya', fee: 500, zone: 'America/Chicago', istHour: 21, done: 10, total: 12, next: 'Today, 9:00 PM IST', status: 'Active', renewal: 0 },
  { id: 's2', name: 'Karthik M.', course: 'Film Music', year: 'Adya', fee: 500, zone: 'Asia/Kolkata', istHour: 18, done: 3, total: 12, next: 'Today, 6:00 PM', status: 'Engaged', renewal: null },
  { id: 's3', name: 'Meghana S.', course: 'Carnatic Classical Music', year: '2nd', fee: 500, zone: 'Europe/London', istHour: 19, done: 15, total: 24, next: 'Today, 7:00 PM', status: 'Active', renewal: null },
  { id: 's4', name: 'Rohit V.', course: 'Film Music', year: 'Madhya', fee: 500, zone: 'Asia/Singapore', istHour: 17, done: 11, total: 12, next: 'Tomorrow, 5:00 PM', status: 'Disengaged', renewal: 1, note: 'Not interested: timing' },
  { id: 's5', name: 'Sahana K.', course: 'Bhajans', year: 'Adya', fee: 500, zone: 'Asia/Dubai', istHour: 19, done: 12, total: 12, next: 'Not booked', status: 'Subscription expired', renewal: 2 },
]

export const assignments = [
  { id: 'a1', studentId: 's1', composition: 'Sarale Varase 1–4', shared: ['PDF notation', 'Audio', 'Video'] },
  { id: 'a2', studentId: 's3', composition: 'Pillari Geetham', shared: ['PDF notation', 'Audio'] },
  { id: 'a3', studentId: 's4', composition: 'Film song pallavi', shared: ['Audio'] },
]

export const todaysClasses: ClassSlot[] = [
  { id: 'c2', time: '6:00 PM', studentId: 's2', topic: 'Breath control' },
  { id: 'c3', time: '7:00 PM', studentId: 's3', topic: 'Geethams' },
  { id: 'c1', time: '9:00 PM', studentId: 's1', topic: 'Sarale Varase' },
]

export const pendingReviews: Recording[] = [
  { id: 'r1', studentId: 's3', lesson: 'Geetham practice', submittedAt: hoursAgo(50) },
  { id: 'r2', studentId: 's1', lesson: 'Sarale Varase 1–4', submittedAt: hoursAgo(30) },
  { id: 'r3', studentId: 's4', lesson: 'Pallavi practice', submittedAt: hoursAgo(5) },
]
