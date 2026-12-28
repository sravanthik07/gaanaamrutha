# gaanaamrutha

Website and portals for Gaanaamrutha Sangeethaalaya.

## Run

```bash
npm install
npm run dev
npm run build   # type-check and build
```

## Teacher portal

- [x] Teacher home and side menu
- [x] My classes: today's classes, recordings waiting for review
- [x] Students: search, course filter, status tabs, renewals, progress
- [x] Courses, years and Junior/Senior syllabus
- [x] Attendance sheet per student (marks are not saved yet)
- [x] Assignments list (no file upload yet)
- [x] Practice: three octave swara keyboard
- [x] Reference recordings (kept on the device until uploads are connected)
- [x] Review and scoring (not saved yet)
- [x] Graded exams and certificate preview
- [x] Messages and profile (not saved yet)

The app currently uses sample data (`src/data.ts`) and has no login or backend.
Do not put real student details in it until both are added.

## Database

`supabase/schema.sql` is a draft for Supabase (PostgreSQL). It is not connected to the app yet.
