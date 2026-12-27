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
- [ ] Reference recordings
- [ ] Review and scoring
- [ ] Graded exams and certificates

The app currently uses sample data (`src/data.js`) and has no login or backend.
Do not put real student details in it until both are added.

## Database

`supabase/schema.sql` is a draft for Supabase (PostgreSQL). It is not connected to the app yet.
