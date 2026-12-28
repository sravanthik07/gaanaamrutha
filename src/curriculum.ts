// Courses, years, syllabus and class terms as shared by the school.

export const YEARS = ['Adya', 'Madhya', 'Purna', '1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'] as const
export type Year = (typeof YEARS)[number]

export const COURSES = [
  'Carnatic Classical Music', 'Nottuswaram', 'Sloka', 'Dasarapadha', 'Annamaya Keerthanas',
  'Sthothras', 'Sahasranama', 'Bhajans', 'Vachana', 'Film Music',
]

export const ABOUT = [
  'Students learn the Carnatic classical music Junior and Senior syllabus, practical and the related theory. Each composition is taught in detail, with the right pitch and tala, explaining swara sthanam on the keyboard.',
  'In every class, students get a PDF notation of the composition, and an audio and video recording from the teacher as an assignment.',
  'Classical music is taught in two parts, vocal exercises and classical compositions, along with training to understand swaras well.',
]

type Section = { title: string; items: [string, string][] }

export const SYLLABUS: { name: string; theory: string; sections: Section[] }[] = [
  {
    name: 'Junior syllabus',
    theory: 'Complete theory of the Junior syllabus',
    sections: [
      { title: 'Level 1', items: [['Sarale Varase', '14 patterns'], ['Janti Varase', '8 patterns'], ['Datu Varase', '8 patterns + 2'], ['Echusthayi Varase', '5 patterns'], ['Thagusthayi Varase', '5 patterns'], ['Saptha Tala Alankaras', '7 patterns']] },
      { title: 'Level 2', items: [['Pillari Geethas', '4 geethams'], ['Sanchari Geethas', '4 geethams'], ['Lakshana Geethas', '2 geethams'], ['Swarajathi', '4 swarajathis'], ['Vachanas', '2 vachanas'], ['Dasarapadha', '2 Kannada dasarapadhas']] },
      { title: 'Level 3', items: [['Tana Varnam (Adi Talam)', '8 varnams'], ['Madhyamakala Krithis', '10 krithis'], ['Vilambhakala Krithi', '5 krithis']] },
    ],
  },
  {
    name: 'Senior syllabus',
    theory: 'Complete theory of the Senior syllabus',
    sections: [
      { title: 'Paper 1', items: [['Suladhi Saptha Tala Alankaram', ''], ['Lakshana Geetham', '4 compositions'], ['Swarajathi', '4 compositions'], ['Ragamalika Varnam', '1 composition (2 speeds)'], ['Nottuswaram', '2 compositions']] },
      { title: 'Paper 2', items: [['Tana Varnam (Adi Tala)', '4 compositions'], ['Ata Tala Varnam', '4 compositions'], ['Ganaraga Pancharathna Krithi', '2 compositions'], ['Navavarna Krithi', '2 compositions']] },
      { title: 'Paper 3', items: [['Madhyamakala Krithi', '20 compositions'], ['Vilambhakala Krithi', '10 compositions'], ['Dasarapadha', '4 compositions'], ['Vachana', '4 compositions'], ['Javali', '2 compositions'], ['Thillana', '2 compositions']] },
    ],
  },
]

export const TERMS = [
  'Classes are scheduled by the hour.',
  'The number of classes scheduled follows the advance payment (not by the month).',
  'Rescheduling applies only within the scheduled classes (not by the month).',
  'Rescheduling is allowed only for an emergency.',
  'No more than one reschedule is allowed within a set of scheduled classes.',
  'Ask to reschedule at least 1 day before the class.',
  'Last-minute cancellation is charged, and the class is not rescheduled.',
  'Scheduled classes cannot be cancelled, only rescheduled.',
]
