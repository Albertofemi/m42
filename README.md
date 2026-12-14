# M4 · Full Contact Forms

A tournament registration web application built with **React 19**, **React Hook Form**, **Zod 4**, and **TanStack Query v5** (bundled with **Vite**), backed by a hosted REST API on **MockAPI.io**.

## Features
- **Client-side validation & cross-field rules:** Validates player name, email format, 6–10 digit player ID, non-future birth date, and tournament rules acceptance, plus cross-field age-to-division matching (`juniors` < 13, `seniors` 13–17, `masters` 18+) with automatic division suggestions.
- **Accessible form controls:** Reusable `Field` wrapper linking labels, `aria-invalid`, `aria-describedby`, and `role="alert"` error messages.
- **API layer & duplicate-email check:** Custom `ApiError` handling, case-insensitive duplicate email prevention, and TanStack Query cache invalidation on new registrations.
- **Runtime API response validation:** Every record returned by the API is checked with `registrationRecordSchema.safeParse`; malformed records are filtered out and surfaced in a collapsible diagnostic banner.

## MockAPI.io Setup
1. Create a free account at [mockapi.io](https://mockapi.io) and create a new project.
2. Add a resource named `registrations`.
3. Remove any default fields and auto-generated sample records, leaving `id` and adding these exact **String** fields:
   - `playerName`
   - `email`
   - `playerId`
   - `birthDate`
   - `division`
   - `createdAt`

## Local Development
1. Copy `.env.example` to `.env` and set `VITE_API_URL` to your MockAPI project base URL (without a trailing slash):
   ```env
   VITE_API_URL=https://YOUR_PROJECT_ID.mockapi.io/api/v1
   ```
2. Install dependencies and start the Vite development server:
   ```bash
   npm install
   npm run dev
   ```

## Testing Corrupt API Records
Use the included helper script to verify runtime schema validation against malformed API payloads:
- Add a corrupt record, then reload the app to see it hidden with a field-level error report:
  ```bash
  npm run corrupt
  ```
- Remove the corrupt test record:
  ```bash
  npm run corrupt:clean
  ```

## Deployment (GitHub Pages)
1. Ensure `base: "/Webdevm4/"` is set in `vite.config.js`.
2. Add `VITE_API_URL` under **Settings > Secrets and variables > Actions > Variables** in your GitHub repository.
3. Under **Settings > Pages**, set **Source** to **GitHub Actions** and push to `main` to run `.github/workflows/deploy.yml`.

## Project Structure
- `src/schemas/registration.js` — Zod schemas for form validation, API payloads, and API response records, plus age/division helpers
- `src/api/registrations.js` — Fetch wrapper, `ApiError`, duplicate-email check, and `safeParse` response filtering
- `src/hooks/useRegistrations.js` — TanStack Query hooks (`useRegistrations`, `useCreateRegistration`) and query-key factory
- `src/components/` — `RegistrationForm.jsx`, `RegistrationList.jsx`, and accessible `Field.jsx`
- `scripts/corrupt.mjs` — CLI utility to insert or clean up a malformed test record

## AI Declaration
- **Tools used:** Gemini
- **How they were used:** Assisted with configuring GitHub Actions deployment for GitHub Pages, setting up MockAPI schema fields and environment variables, troubleshooting local Node/npm setup, and drafting project documentation.
- **Written/verified by me:** Created and configured the MockAPI.io project and `registrations` resource, set up local `.env` configuration, and verified the repository files and deployment workflow.

## AI Autopsy
- **What the AI got wrong or needed adjustment:** Initially assumed the standard `/api/v1` MockAPI base path and needed confirmation that the custom `/MockApi` project path works without the `/:endpoint` UI placeholder, as well as configuring `base: "/Webdevm4/"` for GitHub Pages subpath routing.
- **What I learned:** How Vite embeds `VITE_*` environment variables at build time, how MockAPI endpoints map to frontend fetch paths, and how GitHub Actions builds and deploys a Vite app to GitHub Pages.