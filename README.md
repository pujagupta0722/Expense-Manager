# Expense Manager

A full-stack web application for managing personal expenses with visualization and PDF export capabilities.

## Project Overview

**Expense Manager** is a modern expense tracking application that helps you:
- 📝 Register and securely log in with JWT authentication
- 💰 Add expenses with custom currencies and categories
- 📊 View spending breakdown as an interactive pie chart with percentages
- 📥 Export expense reports to PDF
- 🗑️ Manage and delete expenses
- 📱 Responsive web interface

## Tech Stack

### Backend
- **Java 17** with Spring Boot 3.1.3
- **Spring Security** with JWT authentication
- **Spring Data JPA** for database operations
- **H2 Database** (development mode)
- **Oracle XE** (production mode)
- **Maven** for dependency management

### Frontend
- **React 18** with Vite
- **Axios** for HTTP requests
- **Chart.js** for data visualization
- **jsPDF** for PDF export
- **Nginx** for production serving

### DevOps
- **Docker & Docker Compose** for containerization
- Multi-stage Docker builds for optimized images

---

## Installation & Setup

### Prerequisites

Ensure you have the following installed on your machine:
- **Docker Desktop** (for containerized setup)
- **Git** (to clone the repository)
- **Node.js 18+** (for local frontend development)
- **Maven 3.9+** (for local backend development)
- **Java 17+** (for local backend development)

### Option 1: Run with Docker Compose (Recommended)

1. **Clone the repository**
   ```bash
   git clone https://github.com/pujagupta0722/Expense-Manager.git
   cd expense-manager
   ```

2. **Start the application**
   ```bash
   docker compose --profile dev up --build -d
   ```

3. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8080

4. **Stop the application**
   ```bash
   docker compose --profile dev down
   ```

### Option 2: Run Locally (Development)

#### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Build the project**
   ```bash
   mvn clean package -DskipTests
   ```

3. **Run the application**
   ```bash
   mvn spring-boot:run
   ```

   Backend will start at: http://localhost:8080

#### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

   Frontend will start at: http://localhost:5173

---

## Usage Guide

### 1. Register & Login

Click on "Register" to create a new account or use existing credentials to login.

```
┌─────────────────────────────────────┐
│      Expense Manager App            │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│   Register / Login Page             │
│   - Username                        │
│   - Password                        │
│   - Toggle Register/Login           │
└─────────────────────────────────────┘
         ↓
   ┌──────────────────────────┐
   │ POST /api/auth/register  │
   │ or /api/auth/login       │
   └──────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│   Dashboard (on success)            │
│   - Add Expense Button              │
│   - View Chart Button               │
│   - Export PDF Button               │
│   - Expenses Table                  │
└─────────────────────────────────────┘
```

### 2. Add an Expense

1. Click **Add Expense** button
2. Fill in the form with expense details
3. Click **Save Expense**

```
┌─────────────────────────┐
│   Add Expense Form      │
│ ┌─────────────────────┐ │
│ │ Title: [________]   │ │
│ │ Category: [▼]       │ │
│ │ Amount: [____]      │ │
│ │ Currency: [▼]       │ │
│ │ Date: [__________]  │ │
│ │ Notes: [_________]  │ │
│ │ [Save Expense]      │ │
│ └─────────────────────┘ │
└─────────────────────────┘
         ↓
   POST /api/expenses
         ↓
   Dashboard refreshed
```

### 3. View Spending Chart

1. Click **View Chart** button
2. Interactive pie chart displays spending breakdown with percentages

### 4. Export to PDF

1. Click **Export PDF** button
2. PDF includes total spending, category breakdown, and expense details

---

## Application Architecture

### Complete User Journey Flowchart

```
                    ┌───────────────────────┐
                    │  START: User Visits   │
                    │   Application        │
                    └───────────┬───────────┘
                                ↓
                    ┌───────────────────────┐
                    │ Already have account? │
                    └───────────┬───────────┘
                          /     |     \
                        NO      |      YES
                       /        |        \
                      ↓         ↓         ↓
            ┌─────────────┐  (Go to)  ┌──────────────┐
            │ Register    │  Login    │ Login Form   │
            │ - Username  │  Page     │ - Username   │
            │ - Password  │           │ - Password   │
            │ [Register]  │           │ [Login]      │
            └──────┬──────┘           └──────┬───────┘
                   │                         │
                   └──────────┬──────────────┘
                              ↓
                    ┌─────────────────────┐
                    │ JWT Token Generated │
                    │ Stored in Browser   │
                    └──────────┬──────────┘
                               ↓
                    ┌─────────────────────┐
                    │ DASHBOARD LOADED    │
                    │ - View Expenses     │
                    │ - Add Expense       │
                    │ - View Chart        │
                    │ - Export PDF        │
                    └──────────┬──────────┘
                          /    |    \
                         /     |     \
                        ↓      ↓      ↓
                    ┌───┐  ┌───┐  ┌───┐
                    │ADD│  │VIEW│ │PDF│
                    │EXP│  │CHART│ │EXP│
                    └─┬─┘  └─┬─┘  └─┬─┘
                      │     │      │
                      └─────┴──────┴────→ [DASHBOARD LOOP]
```

### Overall Data Flow

```
┌─────────────────────────────────────────────────────────┐
│                   Frontend (React + Vite)               │
│  Login/Register → Dashboard → Expense Management        │
└─────────────────────────────────────────────────────────┘
                 ↕ (CORS Enabled, Axios)
┌─────────────────────────────────────────────────────────┐
│           Backend (Spring Boot + JWT)                   │
│  AuthController → ExpenseController → Services          │
└─────────────────────────────────────────────────────────┘
                 ↕
┌─────────────────────────────────────────────────────────┐
│         Database (H2 Dev / Oracle Prod)                 │
│  Users Table | Expenses Table                           │
└─────────────────────────────────────────────────────────┘
```

### Authentication Flow

```
User Login/Register
         ↓
POST /api/auth/register or /api/auth/login
         ↓
Spring Security validates credentials
         ↓
Success? → Generate JWT Token → Return to client
         ↓
Store token in localStorage
         ↓
All requests include: Authorization: Bearer <token>
         ↓
JwtFilter validates token on backend
         ↓
Set authenticated user in SecurityContext
```

### Expense Management Flow

```
Dashboard
    ├─→ Add Expense
    │       ↓
    │   POST /api/expenses
    │       ↓
    │   Save to Database
    │       ↓
    │   Refresh Expenses List
    │
    ├─→ View Expenses
    │       ↓
    │   GET /api/expenses
    │       ↓
    │   Display in Table
    │
    ├─→ View Chart
    │       ↓
    │   Calculate Category Totals
    │       ↓
    │   Render Pie Chart
    │       ↓
    │   Show Percentages
    │
    └─→ Delete Expense
            ↓
        DELETE /api/expenses/{id}
            ↓
        Remove from Database
            ↓
        Refresh Display
```

### Database Schema Flowchart

```
┌──────────────────────────────────────────────────────────┐
│                    H2/Oracle Database                    │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  ┌─────────────────────┐      ┌──────────────────────┐  │
│  │   USERS Table       │◄────┐│   EXPENSES Table     │  │
│  ├─────────────────────┤│     ├──────────────────────┤  │
│  │ id (PK)             │      │ id (PK)              │  │
│  │ username (UNIQUE)   │      │ title                │  │
│  │ password (ENCRYPTED)│      │ category             │  │
│  │ roles               │      │ amount               │  │
│  └─────────────────────┘      │ currency (default:   │  │
│           ▲                   │   USD)               │  │
│           │ One-to-Many       │ date                 │  │
│           └─────────────────  │ notes                │  │
│                               │ user_id (FK)         │  │
│                               └──────────────────────┘  │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

### Request-Response Cycle

```
Frontend (React)
    │
    ├─→ User Action (Add/View/Delete Expense)
    │
    ├─→ Axios HTTP Request
    │       Method: GET/POST/DELETE
    │       Endpoint: /api/expenses or /api/auth/*
    │       Header: Authorization: Bearer <JWT_TOKEN>
    │
    ├─→ Request travels through CORS
    │       (localhost:5173 → localhost:8080)
    │
    ├─→ Backend (Spring Boot)
    │       │
    │       ├─→ JwtFilter validates token
    │       │
    │       ├─→ Route to Controller
    │       │
    │       ├─→ Service processes business logic
    │       │
    │       ├─→ Repository executes database query
    │       │
    │       ├─→ Database returns result
    │       │
    │       └─→ Build JSON response
    │
    └←─── Response (JSON) back to Frontend
            │
            ├─→ Update component state
            │
            └─→ Re-render UI with new data
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Create new account |
| POST | /api/auth/login | Authenticate user |
| GET | /api/expenses | Get all expenses |
| POST | /api/expenses | Create expense |
| DELETE | /api/expenses/{id} | Delete expense |
| GET | / | Health check |

---

## Project Structure

```
expense-manager/
├── backend/
│   ├── src/main/java/com/example/expensemanager/
│   │   ├── controller/
│   │   │   ├── AuthController.java
│   │   │   ├── ExpenseController.java
│   │   │   └── RootController.java
│   │   ├── model/
│   │   │   ├── User.java
│   │   │   └── Expense.java
│   │   ├── repository/
│   │   │   ├── UserRepository.java
│   │   │   └── ExpenseRepository.java
│   │   ├── security/
│   │   │   ├── JwtUtil.java
│   │   │   ├── JwtFilter.java
│   │   │   └── SecurityConfig.java
│   │   ├── service/
│   │   │   ├── AuthService.java
│   │   │   └── ExpenseService.java
│   │   └── ExpenseManagerApplication.java
│   ├── pom.xml
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.jsx
│   │   │   ├── Registration.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

---

## Features

✅ User authentication with JWT  
✅ Add/delete expenses with custom currencies  
✅ Interactive spending chart with percentages  
✅ PDF report export  
✅ Multi-user support  
✅ Responsive web UI  

---

## Troubleshooting

- **Login failed?** → Register first via the Register button
- **PDF export failed?** → Add at least one expense first
- **Frontend not loading?** → Check `docker compose --profile dev ps`
- **Backend issues?** → Check `docker compose --profile dev logs backend-dev`

---

## License

MIT License - Feel free to use this project!
