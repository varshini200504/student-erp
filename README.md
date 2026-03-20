# Student ERP System

## Overview

The **Student ERP System** is a full-stack web application designed to manage student-related data efficiently. It allows institutions to handle student records, authentication, and data operations through a user-friendly interface.

This project demonstrates real-world application of full-stack development using the MERN stack.

---

##  Features

*  User Authentication (Login/Register)
*  Student Data Management (Add, Update, Delete)
*  Dashboard for viewing student details
*  Search and filter functionality
*  Responsive UI for all devices

---

##  Tech Stack

### Frontend

* React.js
* CSS

### Backend

* Node.js
* Express.js

### Database

* MySQL

---

## 📂 Project Structure

```
student-erp/
│
├── frontend/        # React frontend
├── backend/         # Node.js backend
├── package.json
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```
git clone <your-repo-link>
cd student-erp
```

### 2️⃣ Install dependencies

#### Backend

```
cd backend
npm install
```

#### Frontend

```
cd frontend
npm install
```

---

### 3️⃣ Run the project

#### Start Backend

```
cd backend
npm start
```

#### Start Frontend

```
cd frontend
npm run dev
```

---

##  API Endpoints (Sample)

* `POST /api/auth/register` → Register user
* `POST /api/auth/login` → Login user
* `GET /api/students` → Get all students
* `POST /api/students` → Add student
* `PUT /api/students/:id` → Update student
* `DELETE /api/students/:id` → Delete student

---

## Acknowledgements

This project was built as part of my learning journey in full-stack development and showcases my ability to build scalable web applications.

Maddula Varshini
