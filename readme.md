# 🏠 GharBazar

**GharBazar** is a MERN Stack-based marketplace where users can buy and sell second-hand furniture and home items.

The platform aims to make buying and selling pre-owned furniture simple, affordable, and convenient.

## 🚀 Features

- User Registration and Login
- Secure Password Hashing
- JWT-based Authentication
- Create and Manage Furniture Listings
- Browse Available Products
- Product Categories and Conditions
- City-based Product Information
- Listing Status (Available / Sold)

## 🛠️ Tech Stack

**Frontend**

- React.js
- Vite
- CSS

**Backend**

- Node.js
- Express.js

**Database**

- MongoDB
- Mongoose

**Authentication**

- JSON Web Token (JWT)
- bcryptjs

## 📁 Project Structure

GharBazar/
│
├── client/
│ ├── public/
│ └── src/
│
├── server/
│ ├── config/
│ ├── controllers/
│ ├── middleware/
│ ├── models/
│ ├── routes/
│ ├── .env
│ └── server.js
│
├── .gitignore
└── README.md

````

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Sahil-Bodekar/GharBazar
````

### 2. Go to Project Folder

```bash
cd GharBazar
```

### 3. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 4. Setup Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

## 🎯 Project Goal

The main goal of GharBazar is to create a user-friendly online marketplace where people can easily buy and sell used furniture at affordable prices.

## 👨‍💻 Developer

**Sahil Bodekar**

Diploma in Computer Technology

Interested in Full Stack Web Development and building real-world applications.

---

⭐ If you like this project, consider giving it a star!
