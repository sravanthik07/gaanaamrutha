import type { Student } from './data'

export type Mark = '' | 'Present' | 'Absent'
export interface Row { key: string; block: number; no: number; date: Date; mark: Mark }

export const BLOCK = 8 // classes paid for in one advance

// Sample sheet: two classes a week, Tuesday and Thursday, ending with the classes still left.
export function sampleSheet(student: Student): Row[] {
  const blocks = Math.max(1, Math.ceil(student.total / BLOCK))
  const dates: Date[] = []
  const d = new Date()
  d.setHours(12, 0, 0, 0)
  const left = student.total - student.done
  d.setDate(d.getDate() + Math.ceil(left / 2) * 7)
  while (dates.length < blocks * BLOCK) {
    if (d.getDay() === 2 || d.getDay() === 4) dates.unshift(new Date(d))
    d.setDate(d.getDate() - 1)
  }
  return dates.slice(0, student.total).map((date, i) => ({
    key: `${student.id}-${i}`,
    block: Math.floor(i / BLOCK),
    no: (i % BLOCK) + 1,
    date,
    mark: i < student.done ? 'Present' : '',
  }))
}

// Teacher slot is in IST; show the same moment in the student's zone, daylight saving included.
export function inZone(date: Date, istHour: number, zone: string) {
  const utc = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), istHour) - 5.5 * 3600_000
  return new Intl.DateTimeFormat('en-US', { timeZone: zone, hour: 'numeric', minute: '2-digit', timeZoneName: 'short' }).format(utc)
}

export const day = (d: Date) =>
  d.toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' })
