# VoltCart — MERN Stack Corporate Branding Website

A full-stack corporate branding & promotional products e-commerce platform built with the MERN stack (MongoDB, Express.js, React, Node.js).

## ✨ Features

- **Storefront**: Home, Shop (search/filter/pagination), Product Details, Cart, Checkout, About, Contact
- **Admin Panel**: Dashboard with stats, Product CRUD, Category CRUD, Order management, Contact messages, Quote requests
- **Authentication**: JWT-based auth with role-based access (user / admin)
- **Image Uploads**: Cloudinary integration for product & category images
- **Orders**: Guest + logged-in checkout, order status tracking, payment status
- **Contact Form** & **Bulk Quote Request** forms wired to the backend
- **Responsive Design**: Fully responsive with Tailwind CSS

## 🗂️ Project Structure

```
VoltCart-mern/
├── backend/                 # Node.js + Express + MongoDB API
│   ├── config/               # DB & Cloudinary config
│   ├── controllers/          # Route handlers
│   ├── middleware/           # Auth, upload, error handling
│   ├── models/                # Mongoose schemas
│   ├── routes/                 # Express routers
│   ├── utils/                    # Helpers (JWT token generator)
│   ├── seeder.js                  # Sample data + admin user seeder
│   ├── server.js
│   └── package.json
│
└── frontend/                 # React + Vite + Tailwind CSS
    ├── src/
    │   ├── api/               # Axios instance + API service modules
    │   ├── components/         # Shared UI components
    │   ├── context/              # Auth & Cart context providers
    │   ├── pages/                  # Public storefront pages
    │   │   └── admin/                # Admin panel pages
    │   ├── App.jsx
    │   └── main.jsx
    └── package.json
```

## 🚀 Getting Started

### 1. Backend Setup

```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI, JWT secret, and Cloudinary credentials
npm install
npm run seed     # optional: creates an admin user + sample products
npm run dev       # starts the API on http://localhost:5000
```

**Default admin login after seeding:**
- Email: `admin@VoltCart.com`
- Password: `admin123`

### 2. Frontend Setup

```bash
cd frontend
cp .env.example .env
# Set VITE_API_URL to your backend URL (default http://localhost:5000/api)
npm install
npm run dev       # starts the app on http://localhost:5173
```

## 🔑 Environment Variables

### backend/.env
```
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/VoltCart
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=7d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLIENT_URL=http://localhost:5173
```

### frontend/.env
```
VITE_API_URL=http://localhost:5000/api
```

## 📡 API Overview

| Resource   | Endpoint                     | Access        |
|------------|-------------------------------|---------------|
| Auth       | `/api/auth/*`                | Public/Private |
| Products   | `/api/products/*`            | Public read, Admin write |
| Categories | `/api/categories/*`          | Public read, Admin write |
| Orders     | `/api/orders/*`               | Private / Admin |
| Contact    | `/api/contact/*`              | Public submit, Admin manage |
| Quotes     | `/api/quotes/*`               | Public submit, Admin manage |

All admin-only routes require a `Bearer <JWT>` token from a user with `role: admin`.

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, React Router, Tailwind CSS, Axios, React Hot Toast, React Icons
- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs, Multer, Cloudinary

## 📦 Building for Production

```bash
# Frontend
cd frontend && npm run build   # outputs to frontend/dist

# Backend
cd backend && npm start
```

Deploy the backend (Render/Railway/EC2) and the frontend `dist/` folder (Vercel/Netlify), pointing `VITE_API_URL` at your deployed API.
