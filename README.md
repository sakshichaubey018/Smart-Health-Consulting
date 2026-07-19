# Smart Health Consulting — Doctor Appointment System

A full-stack **MERN (MongoDB, Express.js, React.js, Node.js)** Hospital Management & Doctor Appointment System Web Application. This application is designed to streamline clinical operations, manage patient registrations, schedule appointments, handle rescheduling/cancellations, and provide panels for administrators and patients with a built-in AI assistant.

---

## 🚀 Features

### 🩺 Doctor Discovery & Profiles (New)
* **Smart Filter & Search Directory**: Find top-rated specialists using granular filters for department/specialty, clinical location, minimum ratings, and weekday availability.
* **Rich Doctor Profiles**: View clinical biography, experience, consultation fees, location, and weekly slots timetable.
* **Interactive Star Reviews**: Submit 1–5 star reviews for doctors, automatically recalculating the doctor's average rating in real-time.
* **Smart-Prefill Booking**: Navigating from a doctor's profile to the booking form automatically pre-selects the doctor and their specialty department.

### 📅 Advanced Appointment Management (New)
* **Patient Bookings Panel**: View all active and historical appointments with color-coded status badges (`Pending`, `Accepted`, `Rejected`, `Rescheduled`, `Cancelled`).
* **Rescheduling Flow**: Patients can request to reschedule active appointments to a new date.
* **Cancellation Flow**: Patients can cancel appointments and supply cancellation reasons.
* **Doctor Notes**: Review custom comments and feedback left by attending doctors/admins.
* **In-App Notifications**: Real-time notification bell in the navigation bar checking for appointment updates and schedule changes every 30 seconds.

### 🤖 AI Chat Assistant
* **Glassmorphic AI Chat Box**: A floating assistant widget in the bottom-right corner of the website. It assists users with clinic schedules, appointment booking guidance, department info, and general health precautions with medical disclaimers.

### 🛡️ Admin & Operational Controls
* **Live Operational Analytics**: Admin stats page with dynamic counters calculating active appointments and registered specialists.
* **Staff Registrations**: Admin tool to register new doctors with specialization, experience, fees, location, biography, and weekly availability schedules.
* **Validation Protections**: Form and backend schema constraints enforcing standard **10-digit** mobile numbers and required fields.
* **Secure Authentication**: Built using JSON Web Tokens (JWT) and secure cookie management.
* **Cloud Storage**: Integrated with Cloudinary for secure avatar uploads.

---

## 📂 Project Structure

The project is structured into three main modules:
1. **`backend/`**: The Node.js and Express server handling the API, database connectivity (MongoDB), and auth middleware.
2. **`frontend/`**: The patient-facing web interface built using Vite and React, containing the AI Chat Box, search directory, and patient dashboards.
3. **`dashboard/`**: The admin and doctor panel dashboard built using Vite and React.

---

## ⚙️ Installation and Setup

### 1. Prerequisites
Ensure you have the following installed on your local machine:
* [Node.js](https://nodejs.org/) (v16+ recommended)
* [MongoDB](https://www.mongodb.com/) (Local Community Server or MongoDB Atlas)

---

### 2. Backend Setup
1. Navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Install the backend dependencies:
   ```bash
   npm install
   ```
3. Configure the environment variables in `backend/config.env` (add your MongoDB URI and Cloudinary credentials):
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/hospital
   FRONTEND_URL_ONE=http://localhost:5173
   FRONTEND_URL_TWO=http://localhost:5174
   JWT_SECRET_KEY=your_jwt_secret_key
   JWT_EXPIRES=7d
   COOKIE_EXPIRE=7
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   ```

---

### 3. Frontend Setup (Patient App)
1. Navigate to the `frontend/` directory:
   ```bash
   cd ../frontend
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

---

### 4. Dashboard Setup (Admin/Doctor App)
1. Navigate to the `dashboard/` directory:
   ```bash
   cd ../dashboard
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
