# ApplyTrack – Job Application Tracker

**ApplyTrack** is a full-stack MERN (MongoDB, Express.js, React, Node.js) web application built to help students and job seekers organize, track, and manage their job applications in one centralized dashboard.

Instead of relying on scattered spreadsheets or notes, ApplyTrack lets users record every role they apply to, monitor progress across hiring stages (`Applied`, `Shortlisted`, `Interview`, `Rejected`), track upcoming interview dates and preparation notes, search by company or job title, and view real-time summary statistics.

**Live Application:** [https://apply-track-hazel.vercel.app](https://apply-track-hazel.vercel.app)

---

## Table of Contents

1. [Key Features](#key-features)
2. [Technology Stack](#technology-stack)
3. [Project Architecture](#project-architecture)
4. [Folder Structure](#folder-structure)
5. [Application Screenshots](#application-screenshots)
6. [Installation and Setup](#installation-and-setup)
7. [API Documentation](#api-documentation)
8. [Data Model](#data-model)
9. [Validation and Error Handling](#validation-and-error-handling)
10. [AI-Assisted Development Experience – Code0](#ai-assisted-development-experience--code0)
11. [Testing](#testing)
12. [Manual Testing](#manual-testing)
13. [Deployment](#deployment)
14. [Future Improvements](#future-improvements)
15. [Author](#author)
16. [License](#license)

---

## Key Features

- **Dashboard Statistics:** Displays live summary counts for **Total Applications**, **Applied**, **Shortlisted**, **Interviews**, and **Rejected**. Clicking any statistic card filters the list by that status.
- **Add Job Applications:** Create new application entries via a modal form with required fields (Company Name, Job Title, Status, Applied Date) and optional details (Interview Date, Location, Salary/Stipend, Job URL, Notes).
- **View Application Records:** Displays applications in a clean, responsive card grid showing company name, job title, color-coded status badge, UTC-consistent applied and interview dates, optional metadata tags, clickable external job links, and notes.
- **Edit Application Details:** Update any existing application field or status through the reusable Add/Edit modal form.
- **Delete with Confirmation:** Safely remove applications using a confirmation dialog (`ConfirmDeleteModal`) before sending the delete request.
- **Track Application Statuses:** Supports four hiring stages: `Applied`, `Shortlisted`, `Interview`, and `Rejected`.
- **Search and Filter:** Search applications by company name or job title (with 300ms input debouncing) and filter by application status (`All`, `Applied`, `Shortlisted`, `Interview`, `Rejected`).
- **Validation, Loading, and Error States:** Includes client-side and server-side validation, skeleton loading cards, button spinners, context-aware empty states, auto-dismissing success alerts, and dismissible error banners with a retry action.
- **Responsive User Interface:** Adapts cleanly across mobile (`1` column), tablet (`2` columns), and desktop (`3` columns) screens using Tailwind CSS.

---

## Technology Stack

### Frontend (`client/`)
| Technology | Version | Purpose |
|---|---|---|
| React | `^19.0.0` | Component-based UI library |
| Vite | `^6.0.5` | Fast development server and production bundler |
| `@vitejs/plugin-react` | `^4.3.4` | React integration for Vite |
| Tailwind CSS (`@tailwindcss/vite`) | `^4.0.0` | Utility-first styling and responsive layout |
| Axios | `^1.7.9` | Promise-based HTTP client for API communication |
| Lucide React | `^0.468.0` | UI icons |

### Backend (`server/`)
| Technology | Version | Purpose |
|---|---|---|
| Node.js | Runtime | JavaScript runtime environment |
| Express.js | `^5.3.0` | RESTful API routing and middleware framework |
| Mongoose | `^9.13.6` | MongoDB object modeling, schema validation, and queries |
| CORS | `^2.8.6` | Cross-Origin Resource Sharing between frontend and backend |
| dotenv | `^18.0.10` | Loads environment variables from `.env` |
| Nodemon *(devDependency)* | `^3.1.14` | Automatically restarts the server during development |

### Database
- **MongoDB Atlas:** Cloud-hosted NoSQL database storing job application documents in the `applytrack` database, accessed via Mongoose.

---

## Project Architecture

ApplyTrack follows a decoupled client–server MERN architecture:

1. **React Frontend (`client/src/`):** Users interact with reusable React components (`Navbar`, `StatsDashboard`, `SearchFilterBar`, `ApplicationList`, `ApplicationCard`, `ApplicationFormModal`, `ConfirmDeleteModal`). State is coordinated in `App.jsx`.
2. **API Service Layer (`client/src/services/api.js`):** An Axios instance configured with `VITE_API_URL` sends RESTful HTTP requests (`GET`, `POST`, `PUT`, `DELETE`) and normalizes error messages for the UI.
3. **Express REST API (`server/src/`):** Requests enter `app.js` (CORS and `express.json()`), pass through `applicationRoutes.js` and validation middleware (`validateObjectId`, `validateApplication`), and execute business logic in `applicationController.js`. Unmatched routes and thrown errors flow into centralized middleware (`notFound`, `errorHandler`).
4. **Mongoose & MongoDB Atlas (`server/src/config/db.js`, `server/src/models/Application.js`):** Mongoose enforces schema structure and constraints, queries/aggregates data, and persists documents in MongoDB Atlas.

```mermaid
flowchart LR
    U["User Browser"] --> R["React + Vite UI (client/src/App.jsx)"]
    R --> A["Axios Service (client/src/services/api.js)"]
    A -->|"HTTP / JSON (REST API)"| E["Express App (server/src/app.js)"]
    E --> RT["Routes & Validation Middleware (applicationRoutes.js)"]
    RT --> C["Controllers (applicationController.js)"]
    C --> M["Mongoose Model (Application.js)"]
    M -->|"TLS / Mongoose ODM"| DB[("MongoDB Atlas")]
    RT -.->|"Errors"| EH["Centralized Error Handler (errorHandler.js)"]
    C -.->|"Errors"| EH
```

---

## Folder Structure

```text
ApplyTrack/
├── .gitignore
├── README.md
├── package-lock.json
├── screenshots/
├── client/
│   ├── .env.example
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── index.css
│       ├── main.jsx
│       ├── components/
│       │   ├── ApplicationCard.jsx
│       │   ├── ApplicationFormModal.jsx
│       │   ├── ApplicationList.jsx
│       │   ├── ConfirmDeleteModal.jsx
│       │   ├── Navbar.jsx
│       │   ├── SearchFilterBar.jsx
│       │   ├── StatsDashboard.jsx
│       │   └── StatusBadge.jsx
│       └── services/
│           └── api.js
└── server/
    ├── .env.example
    ├── package-lock.json
    ├── package.json
    └── src/
        ├── app.js
        ├── server.js
        ├── config/
        │   └── db.js
        ├── controllers/
        │   └── applicationController.js
        ├── middleware/
        │   ├── errorHandler.js
        │   └── validateApplication.js
        ├── models/
        │   └── Application.js
        └── routes/
            └── applicationRoutes.js
```

> **Note:** Local `.env` files (`server/.env`, `client/.env`), `node_modules/`, and build output (`client/dist/`) are excluded from version control via `.gitignore`.

---

## Application Screenshots

### 1. Dashboard Overview
![Dashboard Overview](screenshots/dashboard.png)

### 2. Application List
![Application List](screenshots/application-list.png)

### 3. Add / Edit Application Form
![Add and Edit Application Form](screenshots/add-edit-form.png)

### 4. Status Tracking & Filtering
![Status Tracking and Filtering](screenshots/status-tracking.png)

---

## Installation and Setup

### Prerequisites
- Node.js (v18+ recommended) and npm
- A MongoDB Atlas cluster and database connection string

### 1. Clone the Repository
```bash
git clone https://github.com/dhivya007560/ApplyTrack.git
cd ApplyTrack
```

### 2. Install Backend Dependencies
```bash
cd server
npm install
```

### 3. Install Frontend Dependencies
```bash
cd ../client
npm install
```

### 4. Configure Environment Variables

Create `server/.env` (you can copy `server/.env.example`) and provide your own MongoDB Atlas connection string:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
CLIENT_URL=http://localhost:5173
```

Create `client/.env` (you can copy `client/.env.example`):

```env
VITE_API_URL=http://localhost:5000/api
```

> **Security Note:** Never commit real `.env` files or database credentials to GitHub. Both `.env` files are already ignored in `.gitignore`.

### 5. Start the Backend Server
From the `server` directory:
```bash
# Development mode (auto-restarts on file changes with nodemon)
npm run dev

# Production mode
npm start
```
The backend API runs at `http://localhost:5000`.

### 6. Start the Frontend Development Server
In a separate terminal, from the `client` directory:
```bash
npm run dev
```
Open the local URL displayed by Vite (typically `http://localhost:5173`) in your browser.

#### Other Frontend Scripts (`client/package.json`)
```bash
# Build production bundle
npm run build

# Preview production build locally
npm run preview
```

---

## API Documentation

Base URL: `http://localhost:5000/api`

> **Route Order Note:** `GET /api/applications/stats` is registered before `GET /api/applications/:id` in `server/src/routes/applicationRoutes.js` so Express does not treat `"stats"` as a dynamic `:id` parameter.

| Method | Endpoint | Purpose | Query / Body Parameters |
|---|---|---|---|
| `GET` | `/api/health` | Check if the API server is running | None |
| `GET` | `/api/applications` | Get all job applications (newest `appliedDate` first) | Optional query: `search` (matches `companyName` or `jobTitle`), `status` (`Applied`, `Shortlisted`, `Interview`, `Rejected`, or `All`) |
| `GET` | `/api/applications/stats` | Get total count and count per status via MongoDB `$group` aggregation | None |
| `GET` | `/api/applications/:id` | Get a single job application by MongoDB ObjectId | URL param: `id` |
| `POST` | `/api/applications` | Create a new job application | JSON body (see fields below) |
| `PUT` | `/api/applications/:id` | Update an existing job application by ID | URL param: `id`, JSON body with updated fields |
| `DELETE` | `/api/applications/:id` | Delete a job application by ID | URL param: `id` |

### Request Body Fields (`POST` / `PUT`)

| Field | Type | Required on Create | Description |
|---|---|---|---|
| `companyName` | `String` | Yes | Name of the company (max 120 chars) |
| `jobTitle` | `String` | Yes | Role or internship title (max 120 chars) |
| `status` | `String` | Yes | One of `Applied`, `Shortlisted`, `Interview`, `Rejected` |
| `appliedDate` | `Date` (ISO/YYYY-MM-DD) | Yes | Date the application was submitted |
| `interviewDate` | `Date` or `null` | No | Scheduled interview date |
| `jobUrl` | `String` | No | Job posting URL (`http://` or `https://`, max 500 chars) |
| `location` | `String` | No | Job location or work mode (max 120 chars) |
| `salary` | `String` | No | Compensation or stipend details (max 80 chars) |
| `notes` | `String` | No | Additional notes, contacts, or prep details (max 2000 chars) |

### Example Responses

**`GET /api/applications/stats`**
```json
{
  "success": true,
  "data": {
    "total": 4,
    "Applied": 2,
    "Shortlisted": 1,
    "Interview": 1,
    "Rejected": 0
  }
}
```

**Error Response Shape**
```json
{
  "success": false,
  "message": "Company name is required",
  "errors": ["Company name is required"]
}
```

---

## Data Model

Defined in `server/src/models/Application.js` using Mongoose:

| Field | Mongoose Type | Constraints / Defaults |
|---|---|---|
| `companyName` | `String` | `required`, `trim: true`, `maxlength: 120` |
| `jobTitle` | `String` | `required`, `trim: true`, `maxlength: 120` |
| `status` | `String` | `required`, `enum: ['Applied', 'Shortlisted', 'Interview', 'Rejected']`, `default: 'Applied'` |
| `appliedDate` | `Date` | `required` |
| `interviewDate` | `Date` | Optional, `default: null` |
| `jobUrl` | `String` | Optional, `trim: true`, `default: ''`, `maxlength: 500` |
| `location` | `String` | Optional, `trim: true`, `default: ''`, `maxlength: 120` |
| `salary` | `String` | Optional, `trim: true`, `default: ''`, `maxlength: 80` |
| `notes` | `String` | Optional, `trim: true`, `default: ''`, `maxlength: 2000` |
| `createdAt` | `Date` | Automatically managed via `{ timestamps: true }` |
| `updatedAt` | `Date` | Automatically managed via `{ timestamps: true }` |

---

## Validation and Error Handling

### Frontend Validation & Feedback
- **`ApplicationFormModal.jsx`:** Validates required fields (`companyName`, `jobTitle`, `status`, `appliedDate`) and checks that any provided `jobUrl` uses `http://` or `https://` before submitting. Displays inline field errors as well as server-returned errors inside the modal.
- **`client/src/services/api.js` (`getApiErrorMessage`):** Extracts backend error messages (`error.response.data.message`), handles `10000ms` request timeouts (`ECONNABORTED`), and displays clear guidance if the backend server is unreachable.
- **`App.jsx`:** Surfaces dismissible error banners with a **Retry** button and auto-dismissing success notifications.

### Backend Validation & Centralized Error Handling
- **`validateObjectId` (`server/src/middleware/validateApplication.js`):** Validates `:id` route parameters using `mongoose.Types.ObjectId.isValid` and returns `400 Bad Request` for malformed IDs.
- **`validateApplication` (`server/src/middleware/validateApplication.js`):** Enforces required fields on `POST`, prevents empty required strings on `PUT`, verifies `status` against `APPLICATION_STATUSES`, validates `appliedDate` and optional `interviewDate`, and ensures optional `jobUrl` values use `http://` or `https://`.
- **Controller Field Allowlisting (`applicationController.js`):** Uses `ALLOWED_FIELDS` to extract only expected properties from `req.body` and escapes regex special characters in `search` queries.
- **Centralized Error Middleware (`server/src/middleware/errorHandler.js`):**
  - `notFound`: Passes a `404` error for unknown routes.
  - `errorHandler`: Normalizes errors into `{ success: false, message }` JSON responses across HTTP status codes:
    - `400`: Validation failures, Mongoose `CastError`, Mongoose `ValidationError`, invalid status query filter, malformed JSON (`entity.parse.failed`)
    - `404`: Application record not found or undefined route
    - `503`: Database connection/network errors (`MongooseServerSelectionError`, `MongoNetworkError`)
    - `500`: Unexpected internal server errors
- **Database Connection Error Handling (`server/src/config/db.js`):** Checks that `MONGO_URI` is present and not left as a placeholder, configures `serverSelectionTimeoutMS: 15000`, `connectTimeoutMS: 15000`, and `socketTimeoutMS: 45000`, logs detailed per-server diagnostics on failure before exiting cleanly (`process.exit(1)`), and attaches runtime `error` and `disconnected` listeners.

---

## AI-Assisted Development Experience – Code0

As part of the Frigga Cloud assessment, **Code0** was used strictly as a code-review and analysis assistant across five review activities. Code0 did not modify project files during these reviews, and no automated test suite was executed.

### Activity 1 – Project Architecture Analysis
- **What Code0 helped analyze or review:** Code0 analyzed the overall MERN project architecture, separation between `client/` and `server/`, React component hierarchy, Express routing/controller/model layering, the Axios API service, and end-to-end data flow.
- **What I independently verified:** Inspected `client/src/App.jsx`, `client/src/services/api.js`, `server/src/app.js`, `server/src/server.js`, and `server/src/routes/applicationRoutes.js` to confirm all API endpoints, CORS settings, and `VITE_API_URL` integration aligned across frontend and backend.
- **Outcome / Learning:** Confirmed a clean separation of concerns where UI components remain focused on presentation, `api.js` centralizes HTTP requests, and Express separates routes, validation middleware, controllers, and Mongoose models.

### Activity 2 – Backend API Review
- **What Code0 helped analyze or review:** Code0 reviewed the Express routes, controller methods, request validation middleware, CRUD operations, search and status filtering logic, MongoDB aggregation for statistics, and centralized error handling.
- **What I independently verified:** Checked `server/src/routes/applicationRoutes.js` to verify `/stats` is defined before `/:id`, inspected `applicationController.js` for field allowlisting (`ALLOWED_FIELDS`) and regex escaping (`escapeRegex`), and verified `errorHandler.js` status codes.
- **Outcome / Learning:** Reinforced why static routes like `/stats` must precede parameterized routes like `/:id` in Express, and how regex escaping prevents special characters (such as `C++` or `.NET`) from breaking search queries.

### Activity 3 – Frontend Component Review
- **What Code0 helped analyze or review:** Code0 reviewed `App.jsx`, `ApplicationFormModal.jsx`, `ApplicationCard.jsx`, `ApplicationList.jsx`, `SearchFilterBar.jsx`, `StatsDashboard.jsx`, and the Axios API service (`api.js`).
- **What I independently verified:** Inspected state hooks, the 300ms search debounce in `App.jsx`, UTC-safe date formatting (`timeZone: 'UTC'`) in `ApplicationCard.jsx`, reusable form reset behavior in `ApplicationFormModal.jsx`, and loading/empty/error states in `ApplicationList.jsx`.
- **Outcome / Learning:** Understood how debouncing reduces redundant API calls during typing and why formatting date strings in UTC avoids off-by-one-day timezone shifts in `<input type="date">` and card displays.

### Activity 4 – Database Integration Review
- **What Code0 helped analyze or review:** Code0 analyzed MongoDB Atlas connection configuration (`db.js`), the Mongoose `Application` schema, database CRUD operations, schema validation rules, and database error handling.
- **What I independently verified:** Checked `server/src/config/db.js` timeout settings, environment variable checks, and `server/src/models/Application.js` field constraints (`required`, `enum`, `trim`, `maxlength`, `timestamps`).
- **Outcome / Learning:** Gained clarity on how Mongoose schema validation complements Express request validation, and how MongoDB Atlas TLS/network errors (such as IP access list changes) surface in `MongooseServerSelectionError`.

### Activity 5 – Testing and Edge-Case Review
- **What Code0 helped analyze or review:** Code0 inspected the repository for automated test files and test frameworks, confirmed that no project-specific automated test suite was present, and reviewed manual test scenarios and edge cases (such as invalid ObjectIds, empty required fields, invalid URLs, empty search results, and unreachable backend errors).
- **What I independently verified:** Checked both `client/package.json` and `server/package.json` and verified the directory contents to confirm there are currently no automated test files or test runner scripts in the project.
- **Outcome / Learning:** Identified key edge cases to test manually during development and mapped out how automated frontend and backend tests can be added cleanly in future iterations.

---

## Testing

- **Current Status:** No project-specific automated test suite or test framework is currently included in `client/` or `server/`, and **no automated tests have been run**.
- **Recommended Future Testing Tools:**
  - **Frontend:** [Vitest](https://vitest.dev/) + [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) for component rendering, form validation, and filter interactions.
  - **Backend:** [Node.js built-in test runner](https://nodejs.org/api/test.html) or [Jest](https://jestjs.io/) paired with [Supertest](https://github.com/ladjs/supertest) for testing REST endpoints, validation middleware, and error responses.

---

## Manual Testing

| Test Scenario | Expected Result | Status |
|---|---|---|
| Create application | New application is saved and displayed | Passed |
| Edit application | Existing application details are updated | Passed |
| Delete application | Application is deleted after confirmation | Passed |
| Search by company name | Matching applications are displayed | Passed |
| Search by job title | Matching applications are displayed | Passed |
| Filter by application status | Applications with the selected status are displayed | Passed |
| Submit empty required fields | Validation prevents invalid submission | Passed |
| Invalid application status | Invalid status is rejected | Passed |

### Testing Approach
- Manually tested the main CRUD workflows.
- Checked form validation for required fields.
- Verified search and status filtering.
- Checked that application changes are reflected in the dashboard.

### Known Limitations
- Automated test cases are not currently configured.
- Authentication and user-specific application management are not implemented.
- Pagination can be added for larger application lists.

---

## Deployment

ApplyTrack is deployed as a full-stack web application where the Vercel-hosted React frontend communicates with the deployed Express backend on Render over HTTPS:

- **Frontend (Vercel):** [https://apply-track-hazel.vercel.app](https://apply-track-hazel.vercel.app)
- **Backend (Render):** [https://applytrack-backend-cxut.onrender.com](https://applytrack-backend-cxut.onrender.com)
- **Backend Health Check:** [Check Backend Health](https://applytrack-backend-cxut.onrender.com/api/health)

---

## Future Improvements

The following enhancements are not yet implemented and are planned as future improvements:
- **User Authentication & Authorization:** JWT-based signup/login so multiple students can maintain private, isolated application dashboards.
- **Pagination & Sorting Controls:** Server-side pagination (`page`, `limit`) and customizable sorting (by interview date, company name, or status).
- **Automated Testing & CI:** Unit and integration tests with Vitest, React Testing Library, and Supertest.

---

## Author

**Dhivya A**  
B.Tech Artificial Intelligence and Data Science  
GitHub: [https://github.com/dhivya007560](https://github.com/dhivya007560)  
Project Repository: [https://github.com/dhivya007560/ApplyTrack](https://github.com/dhivya007560/ApplyTrack)

---

## License

No repository license (`LICENSE` file) has been specified yet. *(Note: `server/package.json` includes the default `"ISC"` package metadata field while `client/package.json` does not define a license.)*
