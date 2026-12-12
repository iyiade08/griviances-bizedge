# BizEdge Grievances

A role-aware employee grievance management interface built with React and Vite.

**Live demo:** https://griviances-bizedge.vercel.app/

<img width="1907" height="909" alt="image" src="https://github.com/user-attachments/assets/2a65f5e3-ef58-4b46-8f29-61efa4bcfd38" />
<img width="1888" height="896" alt="image" src="https://github.com/user-attachments/assets/6f0b52da-e638-413f-8644-5f8608996feb" />



It provides employee and HR views for filing complaints, reviewing submitted cases,
searching and filtering records, and monitoring complaint status.

> **Project state:** This repository is a frontend prototype. Demo data is enabled by
> default, and several dashboard, navigation, document, and workflow features are
> still placeholders. See [Current limitations](#current-limitations) before using
> the application for real grievance processing.

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Application Architecture](#application-architecture)
- [Routes](#routes)
- [Getting Started](#getting-started)
- [Configuration](#configuration)
- [Available Scripts](#available-scripts)
- [Data and API Behavior](#data-and-api-behavior)
- [Project Structure](#project-structure)
- [User Roles](#user-roles)
- [Complaint Workflow](#complaint-workflow)
- [Current Limitations](#current-limitations)
- [Validation Status](#validation-status)
- [Recommended Production Work](#recommended-production-work)
- [Contributing](#contributing)

## Features

### Employee experience

- Role-based employee and HR navigation
- Employee dashboard with welcome, activities, time-off, and benefits sections
- General and employee-specific complaint forms
- Complaint recipient selection: HR, line manager, or both
- Incident date selection
- Repeat-behavior frequency and occurrence count
- Employee respondent and witness selection
- Optional local document/image attachment names
- Separate views for complaints reported by the user and complaints against the user
- Search and filtering for complaint type, status, and stage
- Complaint detail drawer
- Loading and validation feedback through a spinner and toast notifications

### HR experience

- HR overview dashboard
- Complaint count cards by pending, open, and closed status
- Recent complaints table
- Access to complaints visible to HR or both HR and line managers
- HR-specific complaint filing
- Support for complaints filed for an employee or on behalf of the company
- Complaint complainant selection

## Technology Stack

| Area | Technology |
| --- | --- |
| UI library | React 19 |
| Build tool | Vite 8 |
| Routing | React Router DOM 7 |
| Styling | Tailwind CSS 3 and custom CSS |
| Charts | Recharts |
| Icons | Lucide React and React Icons |
| Notifications | React Toastify |
| Loading states | React Spinners |
| API integration | Native browser `fetch` |
| Package manager | npm |
| Code quality | ESLint 10 |

## Application Architecture

The application follows a component-oriented React structure:

1. `main.jsx` creates the React root and renders `App` inside `StrictMode`.
2. `App.jsx` defines the browser router and wraps the application with `AuthProvider`.
3. `AuthContext` loads the current user through `getCurrentUser()`.
4. `MainLayout` provides the persistent navigation and toast container.
5. `RoleBasedHome` chooses the employee or HR homepage from `user.is_hr`.
6. Complaint and employee data are loaded through utility modules in `src/utils`.
7. Mock data is currently returned locally to provide a functional frontend demo.

The application is primarily a client-side experience. It does not include a backend,
database, authentication page, route guards, or persistent server-side complaint
storage in this repository.

## Routes

| Route | Purpose | Intended role |
| --- | --- | --- |
| `/` | Role-selected employee or HR homepage | Employee / HR |
| `/complaint` | File a general or employee complaint | Employee / HR |
| `/submittedcomplaint` | Search submitted and received complaint records | Employee |
| `/hrpage` | HR dashboard and recent complaints | HR |
| `/hrcomplaint` | HR complaint route placeholder | HR |
| `*` | Not-found page | All |

Several employee navbar entries point to routes that do not yet exist, including
`/people`, `/timeoff`, `/benefits`, `/documents`, `/payslips`, `/performance-review`,
`/assets`, and `/tasks`. These currently resolve to the not-found page.

## Getting Started

### Prerequisites

- Node.js with npm
- A current Node.js Long-Term Support release recommended for the Vite toolchain
- Internet access for the Google-hosted Manrope font and, when enabled, the API

### Installation

```bash
git clone https://github.com/iyiade08/griviances-bizedge.git
cd griviances-bizedge
npm install
```

### Run locally

```bash
npm run dev
```

Open the local URL displayed by Vite, normally `http://localhost:5173`.

### Create a production build

```bash
npm run build
npm run preview
```

`npm run preview` serves the generated `dist` directory for a production-style
preview. Use the Vite preview output URL rather than the development-server URL.

## Configuration

The main runtime configuration is in `src/utils/api.js`.

### Mock mode

Mock mode is enabled by default:

```js
const USE_MOCK_DATA = true;
```

In mock mode, the application:

- Returns `mockUser` for the current user
- Returns `mockEmployees` for employee search
- Reads and creates complaints from an in-memory mock array
- Simulates network latency
- Does not persist data after a page refresh
- Never sends complaint or authentication requests to the API

To prepare for a real API, set:

```js
const USE_MOCK_DATA = false;
```

This switch must be changed consistently in both:

- `src/utils/api.js`
- `src/utils/mockComplaints.js`

The API base URL is configured in `src/utils/api.js`. Both modules currently share
the same API host and authentication assumptions.

### Tailwind and styling

- Tailwind scans `index.html` and `src/**/*.{js,ts,jsx,tsx}`
- The Manrope font is loaded in `src/index.css`
- Shared layout width is implemented through the `genLayout` CSS class
- The fixed application navbar uses hard-coded spacing and widths

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with hot module replacement |
| `npm run build` | Create an optimized production bundle in `dist` |
| `npm run lint` | Run ESLint across the repository |
| `npm run preview` | Preview the production build locally |

## Data and API Behavior

### Authentication

`getAccessToken()` caches an access token and refreshes it after a `401` response.
When mock mode is disabled, it currently authenticates with demo credentials defined
in `src/utils/api.js`. These are development placeholders and must not be used in
production. Production authentication should use secure user login, short-lived
tokens, HTTP-only cookies or a secure mobile-safe equivalent, and server-side
authorization.

### Current endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/v1/auth/token/` | Obtain an access token |
| `GET` | `/api/v1/auth/me/` | Fetch the current user |
| `GET` | `/api/v1/app/employees` | Search employees |
| `GET` | `/api/v1/app/complaints` | Fetch complaint lists |
| `POST` | `/api/v1/app/complaints` | Create a complaint |

Complaint list requests support a `view` query parameter:

- `reported_by_me`
- `against_me`

### Complaint payload

The complaint form sends normalized fields that are converted into an API payload.
Important payload fields include:

- `category`: `general` or `employee`
- `complaint_type`
- `description`
- `visibility`: `hr`, `line_manager`, or `both`
- `incident_date`
- `respondent_id`
- `frequency`: `one_time` or `repeat_behavior`
- `occurrence_count`
- `witness_ids`
- `documents`

The HR complainant field is collected by the form but is not currently included in
the payload construction in `src/utils/mockComplaints.js`.

### Mock complaint views

The mock implementation distinguishes:

- Complaints reported by employee ID `1`
- Complaints against employee ID `1`
- Complaints visible to HR through `hr` or `both` visibility

New mock complaints receive a generated ID and appear at the beginning of the
in-memory complaint array.

## Project Structure

```text
griviances-bizedge/
├── public/                         # Public static assets
├── src/
│   ├── assets/                     # Images and navigation icons
│   ├── component/                  # Shared application components
│   ├── context/                    # Authentication context
│   ├── Features/
│   │   ├── ActivItyFeatures/       # Activity and celebration cards
│   │   ├── BenefitFeatures/        # Benefit and team sections
│   │   ├── FileComplaint/          # Complaint form controls and modals
│   │   ├── Hr/                     # HR dashboard and complaint views
│   │   ├── SubmittedComplaints/    # Complaint table components
│   │   └── TimeoffFeatures/        # Time-off cards and request UI
│   ├── Layout/
│   │   └── MainLayout.jsx          # Navbar, router outlet, and toast host
│   ├── pages/                      # Top-level routed pages
│   ├── utils/
│   │   ├── api.js                  # User and employee API integration
│   │   ├── mockComplaints.js       # Complaint data adapter
│   │   └── mockData.js             # Mock users, employees, and complaints
│   ├── App.jsx                     # Providers and route configuration
│   ├── index.css                   # Tailwind imports and global styles
│   └── main.jsx                    # React entry point
├── eslint.config.js
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## User Roles

The authenticated user object determines navigation and home-page behavior:

- `is_hr === true`: HR navigation and HR overview
- Any other result: employee navigation and employee dashboard

Role checks are currently client-side only. A real API must independently enforce
authorization for every protected operation.

## Complaint Workflow

1. The user opens the complaint form.
2. The user chooses a general complaint or a complaint about an employee.
3. HR users can choose whether they are filing for an employee or for the company.
4. Employee complaint users select a respondent and optional witnesses.
5. The user selects a complaint category and, where applicable, an incident date.
6. Repeat-behavior complaints require an occurrence count.
7. The user adds a description, recipient, and optional attachments.
8. The form validates required fields and submits through `addComplaint()`.
9. Mock mode adds the record locally; API mode posts the normalized payload.
10. Success feedback appears as a toast notification.
11. The user is redirected to the submitted complaints page or HR overview.

## Current Limitations

The following items are known from the current implementation:

- Mock data is enabled by default and resets on refresh.
- No automated test suite is present.
- Authentication is hard-coded and has no login or session-management UI.
- Routes are not protected by role or authentication checks.
- Several navbar links and employee features are placeholders.
- The HR complaint route is not implemented as a complete complaint list.
- Complaint distribution chart data is static and is not derived from complaints.
- Complaint delete is explicitly unsupported.
- Sorting, pagination, and HR date filtering are currently visual placeholders.
- Bulk selection does not perform a real bulk operation.
- Uploaded files store names only; no file data is uploaded or persisted.
- HR complainant and HR filing-mode fields are not represented consistently in API payload construction.
- Employee names shown in some dashboard areas are hard-coded rather than sourced from the authenticated user.
- The fixed `1063px` layout and fixed navbar widths limit responsive behavior.
- The employee `Department` filter button is not implemented.
- Some navbar links use `#` placeholders and do not navigate or perform actions.
- API and mock response handling contains some console logging that should be removed or replaced in production.
- The production bundle has a current chunk-size warning caused by its dependency set.

## Validation Status

The repository was validated at the time this README was written:

- `npm run build`: passes
- `npm run lint`: passes
- Vite builds the project successfully
- Vite reports a bundle chunk larger than 500 kB
- No test files or test script are currently included

To repeat validation:

```bash
npm run lint
npm run build
```

## Recommended Production Work

Before a production release, the project should address these areas:

1. Replace hard-coded authentication and add secure login/session handling.
2. Add server-side role and route authorization.
3. Replace mock state with a typed API client and persistent backend storage.
4. Upload and securely store attachments, not only file names.
5. Implement complaint lifecycle transitions, decisions, and audit history.
6. Complete delete, pagination, sorting, filtering, and date-range behavior.
7. Generate HR chart data from real complaint records.
8. Implement or remove incomplete navbar destinations.
9. Make the layout fully responsive.
10. Add React Testing Library or Vitest unit/component tests.
11. Add end-to-end tests for filing and reviewing complaints.
12. Add environment variables for API URLs and secrets.
13. Add error boundaries and accessible loading/error states.
14. Apply route-level code splitting and improve bundle size.
15. Add privacy controls and a retention policy appropriate for sensitive grievance data.

## Contributing

1. Create a feature branch from the active development branch.
2. Keep mock and API response shapes compatible.
3. Run `npm run lint` and `npm run build` before submitting changes.
4. Add focused tests for new behavior.
5. Do not commit secrets or production credentials.
6. Review sensitive grievance flows for authorization and privacy requirements.
