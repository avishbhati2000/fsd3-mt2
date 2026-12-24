
- Frontend Url: https://campus-event-frontend-0gkd.onrender.com
- Backend url: https://campus-event-backend-0imr.onrender.com


# Campus Event Registration System

The Campus Event Registration System is a full-stack application for managing campus events and student sign-ups. Staff can create and delete events, register students for available events, and review registrations with their selected event details.

## Student

- **Name:** Avish Bhati
- **Roll Number:** 2500320100356

## Technologies

- **Frontend:** React, Vite, JavaScript, React Hooks, Fetch API, CSS
- **Backend:** Node.js, Express.js, Mongoose
- **Database:** MongoDB Atlas (`CampusEventDB`)

## Project structure

```text
.
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── event.controller.js
│   │   └── registration.controller.js
│   ├── models/
│   │   ├── Event.js
│   │   └── Registration.js
│   ├── routes/
│   │   ├── event.routes.js
│   │   └── registration.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package-lock.json
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── EventForm.jsx
│   │   │   ├── EventList.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── RegistrationForm.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Events.jsx
│   │   │   └── Registrations.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── event.service.js
│   │   │   └── registration.service.js
│   │   ├── utils/
│   │   │   └── formatDate.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   └── vite.config.js
├── package-lock.json
└── README.md
```

## Features

- Dashboard with total event and registration counts and recent events.
- Create and delete events with title, description, category, venue, date, and participant limit.
- Register a student for an event using a dropdown populated from the backend.
- Prevent duplicate registration by the same roll number for the same event.
- View student registrations and populated event details.
- Loading, error, and empty states, plus responsive navigation and layout.
- Registrations are retained if an event is deleted; the UI indicates when an event is no longer available.

## Requirements

- Node.js **20.19.0 or newer**
- npm
- A MongoDB Atlas cluster and a connection string with access to `CampusEventDB`

## Environment configuration

Create local environment files from the examples. Do not commit `.env` files or put real credentials in this README.

### Backend

From the project root, copy the example and edit `backend/.env` with your own Atlas credentials:

```powershell
if (-not (Test-Path backend\.env)) { Copy-Item backend\.env.example backend\.env }
```

Use placeholder-shaped values like these in the example; replace them only in your local `.env`:

```dotenv
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/CampusEventDB?retryWrites=true&w=majority
```

The backend selects the `CampusEventDB` database. `PORT` defaults to `5000` if it is not set.

### Frontend

```powershell
if (-not (Test-Path frontend\.env)) { Copy-Item frontend\.env.example frontend\.env }
```

Set the backend URL in `frontend/.env`:

```dotenv
VITE_API_URL=http://localhost:5000
```

The frontend uses `http://localhost:5000` as its default API URL when `VITE_API_URL` is unset.

## API endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Check server and database connection status |
| `GET` | `/api/events` | List events |
| `POST` | `/api/events` | Create an event |
| `DELETE` | `/api/events/:id` | Delete an event |
| `GET` | `/api/registrations` | List registrations with populated event details |
| `POST` | `/api/registrations` | Register a student for an event |

## Run locally

Install dependencies and configure both environment files as described above. Start each application in a separate terminal from the project root.

The commands below use `npm.cmd` for Windows PowerShell. In other shells, use `npm` instead.

**Terminal 1 — backend**

```powershell
cd backend
npm.cmd install
npm.cmd run dev
```

The backend connects to MongoDB before listening at `http://localhost:5000`.

**Terminal 2 — frontend**

```powershell
cd frontend
npm.cmd install
npm.cmd run dev
```

Open the Vite URL shown in the terminal (typically `http://localhost:5173`).

To create a production frontend build:

```powershell
cd frontend
npm.cmd run build
```
