# AUREL
A fictional Bengaluru architecture and interiors practice. This standalone branch is a static portfolio demo, independent of the main portfolio.

## Run
Use Node 20+ and run `npx serve .` from the repository root. No build or credentials are required. Select Other in Vercel and serve the root directory. To work locally use `git clone --single-branch -b aurel https://github.com/anandurnair/Portfolio.git aurel`.

## Explore
Use #/projects for the work index, #/contact for a simulated enquiry, #/consultation for time selection and #/admin for the demo dashboard. Edits and appointments persist only in the current browser under aurel-v1. Use Overview → Reset demo data to restore defaults. No names, email addresses or phone numbers are saved by the forms. Use sample information. Availability is IST. The comparison is a tonal study of one room.

## Files
- index.html and style.css provide the responsive shell and typography.
- data.js contains all fictional briefs, project galleries and the Unsplash reference image IDs. The image URL for each ID is https://images.unsplash.com/photo-ID. Reference photos are not the work of this fictional studio. Fonts are Cormorant Garamond and Manrope via Google Fonts.
- app.js contains hash routing, controls, forms and the local dashboard.

## Production work remaining
Confirm image permissions and replace concept photos and diagrams with actual project assets. Add server authentication, durable storage, validation, concurrent booking constraints, a media upload service and calendar and email integrations before handling real leads. This public demo intentionally has no secrets or private data. Keep noindex until replacing fictional content.