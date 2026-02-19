# E-Learning Platform

A modern, responsive e-learning web application built with React, featuring role-based dashboards for Admin, Teacher, and Student users.

## Features

- 🏠 **Beautiful Home Page** - Modern landing page with features, stats, and call-to-action sections
- 👨‍💼 **Admin Dashboard** - Complete admin panel with user management, course overview, and system settings
- 👨‍🏫 **Teacher Dashboard** - Course management, student tracking, and assignment grading interface
- 👨‍🎓 **Student Dashboard** - Course enrollment, progress tracking, and assignment submission
- 🔐 **Authentication** - Role-based login system with protected routes
- 🎨 **Modern UI** - Built with Tailwind CSS for a clean, responsive design

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Usage

### Login

1. Click "Login" or "Get Started" on the home page
2. Select a role (Admin, Teacher, or Student)
3. Optionally enter your name and email (or use defaults)
4. Click "Sign In" to access the respective dashboard

### Dashboards

- **Admin Dashboard**: Manage users, courses, and system settings
- **Teacher Dashboard**: Create and manage courses, track students, grade assignments
- **Student Dashboard**: Enroll in courses, track progress, submit assignments

## Technologies Used

- React 18
- React Router DOM
- Vite
- Tailwind CSS
- Context API (for authentication)

## Project Structure

```
src/
├── components/
│   └── Navbar.jsx
├── context/
│   └── AuthContext.jsx
├── pages/
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── AdminDashboard.jsx
│   ├── TeacherDashboard.jsx
│   └── StudentDashboard.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Build for Production

```bash
npm run build
```

The build files will be in the `dist` folder.

## Preview Production Build

```bash
npm run preview
```

