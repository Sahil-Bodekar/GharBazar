# GharBazar 🛋️

Second-hand furniture marketplace built with the MERN stack.

**Live Demo:** https://ghar-bazar-flame.vercel.app

![GharBazar screenshot](screenshot.png)

## Features

- Register and login with JWT authentication
- Add furniture listings with photo upload
- Search by title, city, category and max price
- Edit and delete your own listings
- Contact the seller on WhatsApp (logged-in users only)

## Tech Stack

React (Vite), Tailwind CSS, Node.js, Express, MongoDB Atlas, Cloudinary
Deployed on Vercel and Render

## Run Locally

```bash
git clone https://github.com/Sahil-Bodekar/gharbazar.git
cd gharbazar

# backend
cd server
npm install
npm run dev

# frontend (new terminal, from the gharbazar folder)
cd client
npm install
npm run dev
```

Create `server/.env`:

```
PORT=5000
MONGO_URI=
JWT_SECRET=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```
