<p align="center">
  <h1 align="center">🏨 HostelClean</h1>
  <p align="center">
    <strong>Hostel Cleaning Verification & Worker Management System</strong>
  </p>
  <p align="center">
    A full-stack web application for managing and verifying hostel cleaning activities, built for KLE Technological University.
  </p>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/TailwindCSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="TailwindCSS" />
  <img src="https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/MongoDB-Mongoose_9-47A248?logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Selenium-4.x-43B02A?logo=selenium&logoColor=white" alt="Selenium" />
</p>

---

## 📋 Table of Contents

- [About the Project](#-about-the-project)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [API Endpoints](#-api-endpoints)
- [Testing](#-testing)
- [Environment Variables](#-environment-variables)

---

## 📖 About the Project

**HostelClean** is a comprehensive hostel management platform designed for KLE Tech hostels. It streamlines the process of cleaning verification by allowing students to submit cleaning reports with photo evidence, while administrators can track worker performance, manage rooms, and resolve maintenance issues — all through a modern, role-based dashboard.

The system supports multiple hostels including Nrupatunga Boys Hostel, Sahyadri, Vindya, Saraswati, Shalmala, Shatavari, and Shambavi.

---

## ✨ Features

### 🎓 Student Portal
- **Dashboard** — Overview of room cleaning status and activity
- **Submit Cleaning Report** — Log cleaning activities with type selection (Sweeping, Room Cleaning, Bathroom Cleaning, Corridor Cleaning), feedback, rating (1–5), and image upload
- **Cleaning History** — View past cleaning records and statuses
- **Raise Issue** — Report maintenance issues with description and photo evidence
- **My Issues** — Track the status of raised issues (Open → In Progress → Resolved → Closed)

### 🛡️ Admin Portal
- **Dashboard** — Analytics and overview with charts (powered by Recharts)
- **Worker Management** — Add, view, and manage cleaning workers
- **Cleaning Logs** — Review all cleaning submissions across rooms with status tracking (Pending → Completed → Verified)
- **Issue Management** — View and respond to student-raised issues
- **Room Management** — Create and manage hostel rooms

### 🔐 Security
- Role-based access control (Student / Admin)
- JWT-based authentication with access & refresh tokens
- Password hashing with bcrypt
- Protected routes on both frontend and backend
- HTTP-only cookie support

---

## 🛠️ Tech Stack

### Frontend (`SE-frontend-main`)

| Technology | Purpose |
|---|---|
| **React 19** | UI framework |
| **Vite 7** | Build tool & dev server |
| **TailwindCSS 4** | Utility-first CSS styling |
| **React Router 7** | Client-side routing |
| **React Hook Form + Zod** | Form handling & validation |
| **Recharts** | Dashboard charts & analytics |
| **Lucide React** | Icon library |
| **Lenis** | Smooth scrolling |
| **React Toastify** | Toast notifications |
| **Axios** | HTTP client |

### Backend (`SE-backend-main`)

| Technology | Purpose |
|---|---|
| **Express 5** | REST API framework |
| **MongoDB + Mongoose 9** | Database & ODM |
| **JWT** | Authentication tokens |
| **bcrypt** | Password hashing |
| **Cloudinary** | Cloud image storage |
| **Multer** | File upload middleware |
| **cookie-parser** | Cookie handling |
| **dotenv** | Environment configuration |

### Testing (`SE-selenium-main`)

| Technology | Purpose |
|---|---|
| **Python 3.10+** | Test scripting |
| **Selenium 4.x** | Browser automation |
| **ChromeDriver** | Chrome browser control |

---

## 📁 Project Structure

```
SE Final/
├── SE-backend-main/            # Express.js REST API
│   └── src/
│       ├── controllers/        # Request handlers
│       │   ├── admin.controller.js
│       │   ├── student.controller.js
│       │   ├── log.controller.js
│       │   ├── issue.controller.js
│       │   └── worker.controller.js
│       ├── models/             # Mongoose schemas
│       │   ├── user.model.js       # Student & Admin users
│       │   ├── cleanlog.model.js   # Cleaning log entries
│       │   ├── issue.model.js      # Issue reports
│       │   ├── room.model.js       # Hostel rooms
│       │   └── worker.model.js     # Cleaning workers
│       ├── routes/             # API route definitions
│       │   ├── user.routes.js      # /api/v1/students/*
│       │   └── admin.routes.js     # /api/v1/admin/*
│       ├── middlewares/        # Auth & validation middleware
│       ├── db/                 # Database connection
│       ├── utils/              # Helper utilities
│       ├── app.js              # Express app config & CORS
│       └── index.js            # Server entry point
│
├── SE-frontend-main/           # React SPA
│   └── src/
│       ├── pages/
│       │   ├── LandingPage.jsx
│       │   ├── auth/           # Login pages (Student, Admin)
│       │   ├── student/        # Student dashboard & features
│       │   └── admin/          # Admin dashboard & management
│       ├── components/
│       │   ├── ProtectedRoute.jsx
│       │   ├── layout/         # Student & Admin layouts
│       │   └── common/         # Shared UI components
│       ├── contexts/           # Auth context provider
│       ├── services/           # API service layer
│       └── utils/              # Frontend utilities
│
└── SE-selenium-main/           # Automated test suite
    ├── TC_AUTH_01.py            # Student login (valid)
    ├── TC_AUTH_02.py            # Admin login (valid)
    ├── TC_AUTH_03.py            # Student login (invalid password)
    ├── TC_AUTH_04.py            # Role-based access control
    ├── TC_RPT_01.py            # Submit report (all fields)
    ├── TC_RPT_02.py            # Submit without cleaning type
    ├── TC_RPT_03.py            # Submit without optional fields
    └── TC_RPT_04.py            # Admin log data verification
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **MongoDB** (local or Atlas)
- **Python 3.10+** (for Selenium tests)
- **Google Chrome** + **ChromeDriver** (for Selenium tests)

### 1. Clone the Repository

```bash
git clone <repository-url>
cd "SE Final"
```

### 2. Backend Setup

```bash
cd SE-backend-main
npm install
```

Create a `.env` file in the `SE-backend-main` directory (see [Environment Variables](#-environment-variables)).

Start the backend server:

```bash
npm run dev
```

> The server runs on the port specified in `.env` (default: `3000`).

### 3. Frontend Setup

```bash
cd SE-frontend-main
npm install
npm run dev
```

> The frontend runs at **http://localhost:5173**.

### 4. Access the Application

| Portal | URL |
|---|---|
| Landing Page | http://localhost:5173 |
| Student Login | http://localhost:5173/login/student |
| Admin Login | http://localhost:5173/login/admin |

---

## 🔌 API Endpoints

### Student Routes — `/api/v1/students`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/login` | Student login |
| POST | `/logout` | Student logout |
| POST | `/submit-cleaning` | Submit a cleaning report |
| GET | `/history` | Get cleaning history |
| POST | `/raise-issue` | Raise a maintenance issue |
| GET | `/my-issues` | Get student's issues |

### Admin Routes — `/api/v1/admin`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/login` | Admin login |
| POST | `/logout` | Admin logout |
| GET | `/cleaning-logs` | View all cleaning logs |
| GET | `/issues` | View all reported issues |
| PATCH | `/issues/:id` | Update issue status/response |
| POST | `/workers` | Add a new worker |
| GET | `/workers` | Get all workers |
| POST | `/create-room` | Create a new room |
| GET | `/dashboard` | Get dashboard analytics |

> **Note:** Exact routes may vary — refer to `user.routes.js` and `admin.routes.js` for the full list.

---

## 🧪 Testing

The project includes an automated Selenium test suite with **8 test cases** covering authentication and report submission.

### Setup

```bash
cd SE-selenium-main
python -m venv venv
venv\Scripts\activate        # Windows
pip install selenium
```

### Run Tests

> ⚠️ Make sure both **backend** and **frontend** servers are running before executing tests.

```bash
python TC_AUTH_01.py    # Student Login (Valid)
python TC_AUTH_02.py    # Admin Login (Valid)
python TC_AUTH_03.py    # Student Login (Invalid Password)
python TC_AUTH_04.py    # Role-Based Access Control
python TC_RPT_01.py    # Submit Report (All Fields)
python TC_RPT_02.py    # Submit Without Cleaning Type
python TC_RPT_03.py    # Submit Without Optional Fields
python TC_RPT_04.py    # Admin Log Data Verification
```

### Test Summary

| Category | ID | Test Case | Expected |
|---|---|---|---|
| 🔐 Auth | `TC_AUTH_01` | Valid student login | ✅ Redirect to dashboard |
| 🔐 Auth | `TC_AUTH_02` | Valid admin login | ✅ Redirect to admin dashboard |
| 🔐 Auth | `TC_AUTH_03` | Invalid student password | ❌ Error message shown |
| 🔐 Auth | `TC_AUTH_04` | Role-based access control | ❌ Student rejected on admin portal |
| 📋 Report | `TC_RPT_01` | Submit with all fields | ✅ Report submitted |
| 📋 Report | `TC_RPT_02` | Submit without cleaning type | ❌ Validation error |
| 📋 Report | `TC_RPT_03` | Submit without optional fields | ✅ Report submitted |
| 📋 Report | `TC_RPT_04` | Admin log data verification | ✅ Data matches submission |

---

## 🔑 Environment Variables

Create a `.env` file in `SE-backend-main` with the following variables:

```env
PORT=3000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>

ACCESS_TOKEN_SECRET=your_access_token_secret
ACCESS_TOKEN_EXPIRY=1d
REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRY=10d

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

---

<p align="center">
  Made with ❤️ for <strong>KLE Technological University</strong>
</p>
