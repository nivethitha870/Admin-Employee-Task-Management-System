# Admin Employee Task Management System 

A professional **MERN Stack Task Management System** designed with enterprise architecture principles including role-based access control, employee approval workflow, task assignment, progress tracking, and modern dashboard analytics.

---

## Landing Page
![Landing](screenshot/lp.png)

## Admin Portal
![Admin](screenshot/admin.png)

## Admin Dashboard
![Admin Dashboard](screenshot/adminds.png)

## Employee Portal
![Employee](screenshot/emp.png)

## Employee Dashboard
![Employee Dashboard](screenshot/empds.png)

## Registration
![Register](screenshot/reg.png)">

---

# Project Overview

This application provides a structured platform where administrators manage employees and assign tasks, while employees track their assigned work and update progress.

The system focuses on:

• Secure authentication
• Clean architecture design
• Role based authorization
• Task workflow management
• Professional UI/UX design
• Real world business workflow simulation

---

# Technology Stack

## Backend

• Node.js
• Express.js
• MongoDB
• Mongoose
• JWT Authentication
• REST API Architecture

## Frontend

• React (Vite)
• Tailwind CSS
• React Router
• Axios
• React Hot Toast
• Recharts
• Framer Motion

---

# Key Features

## Authentication & Security

• JWT based authentication
• Protected routes
• Role based access control (RBAC)
• Employee approval system
• Secure password hashing using bcrypt

---

# Admin Features

Administrator can:

• Login securely
• View employee registrations
• Approve employee accounts
• Assign tasks to employees
• View all tasks
• Monitor employee progress
• Track activity logs
• View dashboard analytics

### Dashboard Statistics

Admin dashboard shows:

• Total employees
• Approved employees
• Pending approvals
• Total tasks
• Completed tasks

---

# Employee Features

Employees can:

• Register account
• Login after admin approval
• View assigned tasks
• Update task status
• Track work progress
• Filter tasks by status
• Search tasks
• Export tasks to CSV

### Task Information

Each task contains:

• Task title
• Description
• Priority level
• Deadline date
• Status tracking
• Progress indicator

---

# Task Workflow

Task status is mapped to progress:

Pending → 0%

In Progress → 50%

Completed → 100%

Each task includes a visual progress bar for better tracking.

---

# Activity Tracking

System maintains activity logs for:

• Task assignments
• Task status updates
• Employee approvals

Each activity stores:

• User
• Action performed
• Related task
• Timestamp

---

# Application Architecture

## Backend Architecture (MVC Pattern)

Models
Database schemas and relationships.

Controllers
Handle API requests and responses.

Services
Business logic and database operations.

Middleware

Authentication verification
Role authorization
Error handling

---

## Frontend Architecture

Pages
Application screens.

Components
Reusable UI elements.

Utils
API services, authentication helpers, validators.

---

# API Endpoints

## Admin Routes

POST
/api/admin/login
Admin authentication

GET
/api/admin/employees
View employees

PUT
/api/admin/employees/{id}/approve
Approve employee

POST
/api/admin/tasks/assign
Assign task

GET
/api/admin/tasks
View tasks

GET
/api/admin/stats
Dashboard statistics

GET
/api/activities
Activity logs

---

## Employee Routes

POST
/api/employee/register
Employee registration

POST
/api/employee/login
Employee authentication

GET
/api/employee/tasks
Get assigned tasks

PUT
/api/employee/tasks/{id}
Update task status

---

# Default Admin Account

A default administrator account is automatically created when the backend starts.

Email:
[admin@task.com](mailto:admin@task.com)

Password:
admin123

---

# Installation Guide

## Backend Setup

Navigate to backend directory:

cd backend

Install dependencies:

npm install

Run backend server:

npm run dev

Backend runs at:

http://localhost:5000

---

## Frontend Setup

Navigate to frontend directory:

cd frontend

Install dependencies:

npm install

Run frontend:

npm run dev

Frontend runs at:

http://localhost:5173

---

# Database Information

MongoDB is used as the primary database.

Database name:

taskdb

Collections created automatically:

• employees
• tasks
• activities
• admins

---

# Project Highlights

This project demonstrates practical implementation of:

• MERN full stack development
• Authentication systems
• Role based authorization
• REST API development
• Database schema design
• Professional UI development
• Real world workflow modeling

---

# Future Improvements

Planned enhancements:

• Real time notifications
• Task comments
• File attachments
• Pagination
• Task reassignment
• Email integration
• Performance optimization

---

# Author

**Nivethitha.P**

Full Stack MERN Developer Project
Admin Employee Task Management System 