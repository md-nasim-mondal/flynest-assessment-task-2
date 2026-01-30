# School Management API

A Mini School Management API built with **ExpressJS**, **TypeScript**, **Prisma ORM**, and **PostgreSQL**. This project manages Users (Admins, Teachers, Students), Classes, and Student Enrollments with JWT Authentication and Role-based Access Control.

## 🚀 Live Demo

[https://flynest-assessment-task-2.vercel.app](https://flynest-assessment-task-2.vercel.app)

## 🚀 Tech Stack

- **Framework**: ExpressJS (TypeScript)
- **Database**: PostgreSQL
- **ORM**: Prisma (v7.2)
- **Authentication**: JWT (Access + Refresh Tokens)
- **Validation**: Zod & Class Validator

## ✨ Features

- **Authentication Module**:
  - User Signup & Login
  - JWT Access & Refresh Token rotation
  - Role-based Guards (Admin, Teacher, Student)

- **Student Module**:
  - Create Student (Admin only) - Transactionally creates User & Student profile
  - List Students (Pagination & Sorting)
  - Get Student Details

- **Class Module**:
  - Create Class (Admin only)
  - Enroll Student in Class
  - List Students of a Class

## 🛠️ Prerequisites

- Node.js (v18 or higher)
- PostgreSQL Database
- npm or yarn

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone <repository_url>
   cd <project_directory>
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory (or use the existing one) with the following variables:
   ```env
   NODE_ENV=development
   PORT=5000
   CLIENT_URL=http://localhost:3000
   DATABASE_URL="postgresql://postgres:password@localhost:5432/school_db?schema=public"
   SALT_ROUND=12
   JWT_SECRET=your_jwt_secret
   ACCESS_TOKEN_EXPIRES_IN=1d
   REFRESH_TOKEN_SECRET=your_refresh_secret
   REFRESH_TOKEN_EXPIRES_IN=7d
   ```

## 🗄️ Database Setup

1. **Run Migrations**: Push the Prisma schema to your database.

   ```bash
   npm run db:push
   # or
   npx prisma db push
   ```

2. **Seed Database**: (Optional) Populate the database with dummy data (Admin, Teacher, Student, Class).
   ```bash
   npm run db:seed
   ```
   > This creates:
   >
   > - Admin: `admin@school.com` / `admin123`
   > - Teacher: `teacher@school.com` / `teacher123`
   > - Student: `alice@student.com` / `student123`

## 🏃‍♂️ Running the Application

- **Development Mode**:
  ```bash
  npm run dev
  ```
- **Build & Start**:
  ```bash
  npm run build
  npm start
  ```

## 📚 API Documentation

A **Postman Collection** is included in the project root: `postman_collection.json`.
Import this file into Postman to test all endpoints.

### Key Endpoints

| Method       | Endpoint                       | Description                   | Access                |
| :----------- | :----------------------------- | :---------------------------- | :-------------------- |
| **Auth**     |                                |                               |                       |
| `POST`       | `/api/v1/auth/signup`          | Register a new user           | Public                |
| `POST`       | `/api/v1/auth/login`           | Login user                    | Public                |
| `POST`       | `/api/v1/auth/refresh-token`   | Get new access token          | Public                |
| **Classes**  |                                |                               |                       |
| `POST`       | `/api/v1/classes`              | Create a new class            | Admin                 |
| `POST`       | `/api/v1/classes/:id/enroll`   | Enroll student                | Admin/Teacher         |
| `GET`        | `/api/v1/classes/:id/students` | Get class students            | Admin/Teacher/Student |
| **Students** |                                |                               |                       |
| `POST`       | `/api/v1/students`             | Create student (User+Profile) | Admin                 |
| `GET`        | `/api/v1/students`             | List all students             | Admin/Teacher         |
| `GET`        | `/api/v1/students/:id`         | Get student details           | Auth Users            |

## 🤝 Project Structure

```
src/
├── app/
│   ├── modules/ (Feature modules: Auth, User, Class, Student)
│   ├── middlewares/ (Auth, Validation, Error Handling)
│   ├── routes/ (Route registration)
│   └── interfaces/
├── config/ (Environment config)
├── helpers/ (Utilities like JWT, Pagination)
├── shared/ (Prisma Client, CatchAsync, etc.)
├── server.ts (Entry point)
└── app.ts (Express app setup)
```
