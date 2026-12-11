# Tour and Travels Guide — Dynamic MERN Application

> **“Explore More. Travel Better. Create Memories.”**

A complete, modern, responsive, and fully dynamic **Tour and Travels Guide Web Application** built using the **MERN Stack** (MongoDB, Express.js, React.js, Node.js), featuring JWT authentication, seed datasets (30+ destinations, 20+ packages, hotels, blogs, reviews), AI Travel Guide & Floating Assistant, Interactive Trip Planner, Leaflet OpenStreetMap integration, and an Admin Management Dashboard.

---

## 🌟 Key Features

### 👤 User Features
- **30+ Indian Tourist Destinations**: Explore detailed pages for Agra, Jaipur, Delhi, Varanasi, Mathura, Vrindavan, Ayodhya, Haridwar, Rishikesh, Manali, Shimla, Mussoorie, Nainital, Goa, Mumbai, Udaipur, Jaisalmer, Jodhpur, Amritsar, Srinagar, Leh, Darjeeling, Ooty, Munnar, Kochi, Andaman, Pondicherry, Hyderabad, Bengaluru, Kolkata.
- **Dynamic Search & Multi-Filter**: Filter by destination name, state, category, budget range slider, rating, and sort order without page reloads.
- **Interactive OpenStreetMap**: View latitude/longitude pins with custom attraction markers powered by Leaflet.
- **All-Inclusive Travel Packages**: Explore packages with day-wise itineraries, hotel stay info, included/excluded services, and instant booking modal.
- **AI Travel Guide & Floating Chatbot**: Input target destination, budget, duration & travel style to receive AI-generated itineraries, hotels & tips, or chat live with the context-aware travel assistant.
- **Custom Trip Planner**: Create personalized day-by-day itineraries, add activities, calculate estimated budget, and save to your profile.
- **User Dashboard**: Manage upcoming & past bookings, bookmarked favorite destinations, custom itineraries, and account profile info.
- **JWT & bcrypt Security**: Password hashing and protected API endpoints.

### 🛡️ Admin Management Dashboard (`/admin/dashboard`)
- **KPI Metrics Overview**: Total Users, Total Destinations, Total Packages, Total Bookings, Total Revenue, and Pending Bookings.
- **Destinations Control**: Add, Edit, Delete destinations dynamically.
- **Packages Control**: Create and manage travel packages.
- **Bookings Management**: View user booking requests and update status (Pending -> Confirmed -> Cancelled).
- **User Moderation**: View user accounts and toggle Block/Unblock status.
- **Review Moderation**: Delete or approve customer reviews.

---

## 🛠️ Technology Stack

- **Frontend**: React.js, React Router DOM, Axios, Tailwind CSS, Framer Motion, Lucide React Icons, Leaflet & React Leaflet.
- **Backend**: Node.js, Express.js, RESTful APIs, JWT (jsonwebtoken), bcryptjs, Mongoose.
- **Database**: MongoDB (Local or MongoDB Atlas compatible).
- **AI / LLM**: Gemini API integration with intelligent MongoDB fallback engine.

---

## 📁 Project Structure

```
tour-abd-travels-guide/
├── server/
│   ├── config/          # MongoDB Connection (db.js)
│   ├── controllers/     # MVC Controller Logic (Auth, Destination, Package, Booking, AI, Admin, etc.)
│   ├── middleware/      # JWT Protect & Admin Guard, Error Handler
│   ├── models/          # Mongoose Schemas (User, Destination, Package, Booking, Review, Favorite, Itinerary, Hotel, Category, Blog)
│   ├── routes/          # Express REST API Endpoint Routes
│   ├── seed/            # Seed script (30+ destinations, 20+ packages, default admin)
│   ├── server.js        # Entry point with auto-seed check
│   └── package.json
│
├── client/
│   ├── src/
│   │   ├── components/  # Navbar, Footer, HeroSection, DestinationCard, PackageCard, MapView, ChatbotDrawer, BookingModal, etc.
│   │   ├── context/     # AuthContext, FavoritesContext
│   │   ├── pages/       # Home, Destinations, DestinationDetail, Packages, PackageDetail, AIGuide, TripPlanner, UserDashboard, Admin pages
│   │   ├── services/    # Axios instance with JWT request interceptor
│   │   ├── App.jsx      # Router & Layout
│   │   ├── index.css    # Tailwind CSS & glassmorphism utilities
│   │   └── main.jsx
│   ├── index.html
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
└── README.md
```

---

## ⚡ Quick Start & Installation

### Prerequisites
- **Node.js**: `v18.x` or higher installed
- **MongoDB**: Local MongoDB instance running at `mongodb://127.0.0.1:27017` OR a MongoDB Atlas connection string.

---

### 1️⃣ Server Setup

1. Navigate to the `server/` directory:
   ```bash
   cd server
   ```
2. Install backend dependencies:
   ```bash
   npm install
   ```
3. Create/verify `.env` file inside `server/`:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/tour_travels_guide
   JWT_SECRET=super_secret_tour_travels_jwt_key_2026
   LLM_API_KEY=
   ```
4. Run the seed script to populate 30 destinations, packages & default admin:
   ```bash
   npm run seed
   ```
5. Start the backend API server:
   ```bash
   npm start
   ```
   *(Server starts on `http://localhost:5000`)*

---

### 2️⃣ Client Setup

1. Open a new terminal and navigate to `client/`:
   ```bash
   cd client
   ```
2. Install frontend dependencies:
   ```bash
   npm install
   ```
3. Launch Vite development server:
   ```bash
   npm run dev
   ```
   *(Frontend accessible at `http://localhost:3000`)*

---

## 🔑 Default Admin Credentials

- **Admin Login URL**: `/admin/login`
- **Email**: `admin@tourguide.com`
- **Password**: `Admin@123456`

---

## 📡 REST API Summary

- `POST /api/auth/register` — Register User
- `POST /api/auth/login` — Login User & return JWT Token
- `GET /api/destinations` — Search & filter destinations
- `GET /api/destinations/:id` — Get single destination detail
- `GET /api/packages` — Get travel packages
- `POST /api/bookings` — Create travel booking
- `POST /api/ai/travel-plan` — AI Itinerary Generator
- `POST /api/ai/chat` — AI Travel Chatbot
- `GET /api/admin/stats` — Admin dashboard KPIs
- `PUT /api/admin/users/:id/block` — Admin block/unblock user

---

## 🚀 Future Scope
- Integration with live payment gateways (Razorpay / Stripe)
- Live weather forecast API integration per destination
- PDF booking voucher generation & email notifications

---
*Created for MCA / Computer Science Major Academic Project.*
