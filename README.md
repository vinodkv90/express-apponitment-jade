# Hospital Appointment Booking System

A complete full-stack Node.js application for hospital appointment booking featuring secure authentication, doctor slot validation, Cloudinary integration, and PostgreSQL database.

## Features
- **MVC Architecture:** Structured with Models, Views, Controllers, Routes, and Services.
- **PostgreSQL & Knex.js:** Robust relational data management with migrations and seeds.
- **Authentication:** Local authentication with Passport.js, plus Google OAuth support.
- **Slot Validation:** Prevents double-booking using robust row-level transaction locks (`FOR UPDATE`).
- **Security:** CSRF protection, Helmet security headers, Express Rate Limiter.
- **UI:** Responsive Bootstrap UI powered by Pug (Jade) templating engine.

## Prerequisites
- Node.js (v18+ recommended)
- PostgreSQL running locally or remotely

## Setup & Running
1. **Clone the repository.**
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Configure Environment Variables:**
   Rename `.env.example` to `.env` and fill in your DB credentials:
   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=hospital_app
   DB_USER=postgres
   DB_PASS=postgres
   ```
4. **Run DB Migrations:**
   ```bash
   npm run migrate
   ```
5. **Run DB Seeds (populate doctors):**
   ```bash
   npm run seed
   ```
6. **Start the server:**
   ```bash
   npm start
   # Or for development: npm run dev
   ```

## Key Technologies
- **Express.js** 
- **Knex.js** (SQL Query Builder)
- **Pug** (Template Engine)
- **Passport.js** (Authentication)
- **Cloudinary** (Media Store)
# express-apponitment-jade
