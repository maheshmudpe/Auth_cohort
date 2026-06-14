# Auth Cohort

A backend authentication system built with Node.js, TypeScript, Express, PostgreSQL, Drizzle ORM, JWT Authentication, and Docker.

## Features

* User Signup
* User Login
* JWT Token Generation
* Authentication Middleware
* Protected Routes
* Get Current Authenticated User (`/auth/me`)
* PostgreSQL Database Integration
* Drizzle ORM Integration
* Dockerized PostgreSQL Setup

---

## Tech Stack

* Node.js
* TypeScript
* Express.js
* PostgreSQL
* Drizzle ORM
* JWT (JSON Web Tokens)
* Docker
* PNPM

---

## Project Structure

```text
src
├── auth
│   ├── controller.ts
│   ├── routes.ts
│   ├── schema.ts
│   └── utils
│
├── middlewares
│   └── auth.middleware.ts
│
├── db
│   └── schema.ts
│
└── index.ts
```

---

## Authentication Flow

```text
Client
   ↓
Route
   ↓
Authentication Middleware
   ↓
Authorization Middleware
   ↓
Controller
   ↓
Database (PostgreSQL)
   ↓
Response
```

### Signup Flow

```text
User Signup Request
        ↓
Validate Input
        ↓
Hash Password
        ↓
Store User in Database
        ↓
Return Success Response
```

### Login Flow

```text
User Login Request
        ↓
Verify Email
        ↓
Verify Password
        ↓
Generate JWT Token
        ↓
Return Token
```

### Protected Route Flow

```text
Bearer Token
       ↓
Authentication Middleware
       ↓
Verify JWT
       ↓
Attach User To Request
       ↓
Protected Route
       ↓
Controller
```

---

## API Endpoints

### Signup

```http
POST /auth/signup
```

Request Body:

```json
{
  "firstName": "Mahesh",
  "lastName": "Mudpe",
  "email": "mahesh@gmail.com",
  "password": "password123"
}
```

---

### Login

```http
POST /auth/signin
```

Request Body:

```json
{
  "email": "mahesh@gmail.com",
  "password": "password123"
}
```

Response:

```json
{
  "token": "jwt-token"
}
```

---

### Current User

```http
GET /auth/me
```

Headers:

```http
Authorization: Bearer <jwt-token>
```

Response:

```json
{
  "firstName": "mahesh",
  "lastName": "mudpe",
  "email": "mahesh@gmail.com"
}
```

---

## Environment Variables

Create a `.env` file in the root directory.

```env
DATABASE_URL=your_database_url
JWT_SECRET=your_secret_key
```

---

## Running PostgreSQL With Docker

Start PostgreSQL:

```bash
docker compose up -d
```

Check running containers:

```bash
docker ps
```

Stop PostgreSQL:

```bash
docker compose down
```

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Move into the project directory:

```bash
cd auth-cohort
```

Install dependencies:

```bash
pnpm install
```

Run database:

```bash
docker compose up -d
```

Run application:

```bash
pnpm dev
```

---

## Learning Outcomes

This project helped me learn:

* REST API Design
* Express Middleware Architecture
* Authentication vs Authorization
* JWT Token Handling
* Password Hashing & Security Concepts
* PostgreSQL Database Integration
* Drizzle ORM
* Docker Basics
* TypeScript Backend Development
* Route Protection Techniques

---

## Future Improvements

* Refresh Tokens
* Role-Based Access Control (RBAC)
* Email Verification
* Password Reset Flow
* User Profile Update
* Logging & Monitoring
* Automated Testing

