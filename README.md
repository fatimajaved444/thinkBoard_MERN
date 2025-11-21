# 🧠 ThinkBoard — MERN Notes App

ThinkBoard is a full-stack **MERN** project that allows users to **create, edit, update, and delete notes** with a clean and responsive UI.  
It also implements **rate limiting using Upstash Redis**, helping you understand real-world backend performance and security concepts.

---

## 🚀 Project Overview

ThinkBoard helps you learn and practice:

- 🧱 Full MERN Stack Development (MongoDB, Express, React, Node)
- ✨ CRUD Operations (Create – Read – Update – Delete Notes)
- ⚙️ Rate Limiting with Upstash Redis
- 🛠️ Building & Testing REST APIs
- 📡 Understanding HTTP Methods & Status Codes
- 📱 Fully Responsive Frontend
- 🗄️ Difference Between SQL & NoSQL

---

## 🧪 Environment Variables Setup

Create a `.env` file inside the **backend** folder:




### Backend (`/backend`)

```
MONGO_URI=<your_mongo_uri>

UPSTASH_REDIS_REST_URL=<your_redis_rest_url>
UPSTASH_REDIS_REST_TOKEN=<your_redis_rest_token>

NODE_ENV=development
```

## 🔧 Run the Backend

```
cd backend
npm install
npm run dev
```

## 💻 Run the Frontend

```
cd frontend
npm install
npm run dev
```
