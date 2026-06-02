# Smart Health Consulting

A full-stack **MERN (MongoDB, Express.js, React.js, Node.js)** Hospital Management System Web Application. This application is designed to streamline hospital operations, manage patient registrations, schedule appointments, and provide panels for administrators and doctors.

## 🚀 Features

* **Patient Panel**: Patients can sign up, log in, request doctor appointments, and contact support.
* **Admin Dashboard**: Administrators can approve/reject appointments, register new doctors, and view patient queries.
* **Doctor Panel**: Doctors can view their appointment schedules and manage patient details.
* **Secure Authentication**: Built using JSON Web Tokens (JWT) and secure cookie management.
* **Cloud Storage**: Integrated with Cloudinary for secure file/image uploads.

---

## 📂 Project Structure

The project is structured into three main modules:
1. **`backend/`**: The Node.js and Express server handling the API, database connectivity (MongoDB), and auth middleware.
2. **`frontend/`**: The patient-facing web interface built using Vite and React.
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
