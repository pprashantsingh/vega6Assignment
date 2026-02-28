# 📝 Blog Application (MEAN Stack)

A full-stack Blog Application built using Angular, Node.js, Express, and MongoDB.

This application allows users to:

- Create, Update, Delete Blogs
- Upload Blog Images
- View Blog Details
- Add Comments
- Reply to Comments
- JWT-based Authentication (if enabled)

---

## 🚀 Tech Stack

Frontend:
- Angular
- Bootstrap

Backend:
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

---

## 📂 Project Structure

blogApp/
│
├── frontend/ (Angular App)
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── .env
│
└── README.md

---

## ⚙️ Environment Variables

Create a `.env` file inside the backend folder and add:

PORT=5000  
MONGO_URI=mongodb://127.0.0.1:27017/blogApp  
JWT_SECRET=mysupersecretkey  

---

## 🛠 Installation Steps

### 1️⃣ Clone the repository

git clone https://github.com/your-username/blogApp.git

cd blogApp

---

### 2️⃣ Backend Setup

cd backend

npm install

Start backend server:

npm start

Server will run on:
http://localhost:5000

---

### 3️⃣ Frontend Setup

cd frontend

npm install

ng serve

Frontend will run on:
http://localhost:4200

---

## 🔐 API Endpoints

### Blog APIs

GET    /api/blog               → Get all blogs  
GET    /api/blog/:id           → Get single blog  
POST   /api/blog               → Create blog  
PUT    /api/blog/:id           → Update blog  
DELETE /api/blog/:id           → Delete blog  

---

### Comment APIs

POST   /api/blog/add-comment/:blogId  
POST   /api/blog/add-reply/:blogId/:commentId  
DELETE /api/blog/delete-comment/:blogId/:commentId  
DELETE /api/blog/delete-reply/:blogId/:commentId/:replyId  

---

## 🔒 Authentication (If Enabled)

Register User:
POST /api/auth/register  

Login User:
POST /api/auth/login  

Protected routes require JWT token in headers:

Authorization: Bearer <your_token>

---

## 🗄 Database

MongoDB Database Name:
blogApp

---

## 📌 Features

✔ CRUD Blog  
✔ Image Upload  
✔ Bootstrap Modal View  
✔ Nested Comment & Reply System  
✔ JWT Authentication  
✔ RESTful API Structure  

---

## 📈 Future Improvements

- Like system
- Pagination
- Search & Filter
- Role-based Access
- Real-time Comments (Socket.io)

---

## 👨‍💻 Author

Prashant Singh

---

## 📜 License

This project is for learning and educational purposes.
