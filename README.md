<<<<<<< HEAD
# E-Commerce_Application
=======
# E-Commerce Application (MERN Stack with MySQL)

A full-stack, responsive, and scalable e-commerce platform built with React.js, Node.js, Express, and MySQL.

## 🚀 Key Features
- **Modern UI/UX**: Premium design with smooth scroll effects, hover animations (Framer Motion), and responsive layouts (Bootstrap 5).
- **Comprehensive Shop**: Search, filtering by category, and sorting functionality.
- **Cart & Wishlist**: Interactive shopping basket and favorites list with real-time updates.
- **User Authentication**: Secure signup/login with JWT and role-based access control (Admin/User).
- **Admin Dashboard**: Manage products (CRUD) and track/update order statuses.
- **Order Management**: Transactional order processing with stock updates.
- **Payment Integration**: Simulated Amazon Payment Service integration.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop views.

## 🛠️ Tech Stack
- **Frontend**: React.js (Vite), Framer Motion, Bootstrap 5, Axios, Swiper, Lucide Icons.
- **Backend**: Node.js, Express.js.
- **Database**: MySQL (Relational data, Foreign Keys, Joins).
- **Auth**: JWT (JSON Web Tokens), Bcrypt.js (Password Hashing).

## 📋 Prerequisites
- Node.js installed.
- MySQL Server installed and running.

## ⚙️ Setup Instructions

### 1. Database Setup
1. Open your MySQL client (e.g., MySQL Workbench, XAMPP phpMyAdmin).
2. Create a database named `ecommerce_db`.
3. Run the SQL commands provided in `backend/setup.sql` to create tables and seed initial data.

### 2. Backend Configuration
1. Navigate to the `backend` folder.
2. Open `.env` and update your database credentials (`DB_USER`, `DB_PASSWORD`, etc.).

### 3. Installation
From the root directory:
```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

### 4. Running the Application
To run both the frontend and backend simultaneously:
```bash
npm run fullstack
```
- **Frontend**: http://localhost:5173 (standard Vite port)
- **Backend API**: http://localhost:5000

## 📂 Project Structure
- `backend/`: Node.js/Express server, database configuration, routes, and controllers.
- `src/`: React frontend source code.
  - `Components/`: Reusable UI components.
  - `pages/`: Page-level components.
  - `context/`: Authentication state management.
  - `api/`: Axios configuration for backend communication.

---
Developed by **Antigravity AI**
>>>>>>> 9cc96f4 (initial commit)
