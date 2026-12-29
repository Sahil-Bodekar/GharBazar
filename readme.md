# GharBazar 🛋️

Second-hand furniture marketplace built with the MERN stack.

**Live Demo:** https://ghar-bazar-8tkcwyijz-sahil-bodekars-projects.vercel.app

![screenshot.png](screenshot.png/)

## Features

- Register and login with JWT authentication
- Add furniture listings with photo upload
- Search by title, city, category and max price
- Delete your own listings

## Tech Stack

React (Vite), Tailwind CSS, Node.js, Express, MongoDB Atlas, Cloudinary
Deployed on Vercel and Render

## Run Locally

```bash
git clone https://github.com/USERNAME/gharbazar.git
cd gharbazar

# backend
cd server
npm install
npm run dev

# frontend (new terminal)
cd client
npm install
npm run dev
```

Create `server/.env`:

PORT=5000
MONGO_URI=
JWT_SECRET=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
