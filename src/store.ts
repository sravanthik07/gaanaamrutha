// Held in memory until the backend is added, so it resets when the page is reloaded.
export const reviews: Record<string, { sruti: number; tala: number; bhava: number; note: string }> = {}
export const exams: Record<string, { date: string; passed: boolean }> = {}
export const messages: Record<string, string[]> = {}
export const profile = { name: 'Demo Teacher', email: '', phone: '', sruti: 'G', hours: 'Tuesday and Thursday, 5 PM to 10 PM IST' }
export const recordings: Record<string, { name: string; url: string }> = {}
