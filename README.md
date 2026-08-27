<<<<<<< HEAD
# WanderLust — Smart Vacation & Hotel Booking Platform

> **Explore. Dream. Discover.**  
> *Find the perfect stay, wherever you go.*

---

## 🌟 Overview

**WanderLust** is a premium, full-stack travel discovery and hotel booking web application built with a modern travel-tech aesthetic. It features a complete original design system with emerald green accents, intuitive multi-step booking flows, dynamic price calculations, a responsive catalog with live multi-attribute filtering, interactive galleries with full lightbox previews, verified guest reviews, saved wishlists, and a dedicated dark-themed executive administration portal.

---

## 🎨 Design System & Visual Identity

- **Primary Emerald Green**: `#075E54`
- **Dark Emerald**: `#043F39`
- **Secondary Accent Green**: `#0D806F`
- **Light Green Pill / Chip Background**: `#E8F5F1`
- **Clean Surface Background**: `#F8FAF9`
- **Luxury Dark Footer**: `#071014`
- **Executive Admin Dark Theme**: `#0B1317` / `#111D23` / `#1A2C34`
- **Rating Gold**: `#F5B301`
- **Typography**: Manrope / Plus Jakarta Sans / Inter
- **Subtle Elevation Shadows**: `0 4px 20px rgba(0, 0, 0, 0.06)`

---

## 🚀 Core Technologies

### Frontend
- **React.js 18** (Functional components, hooks)
- **Vite 5** (Ultra-fast modern build tooling)
- **Tailwind CSS 3** (Custom design tokens, bespoke micro-interactions)
- **Lucide React** (Consistent iconography)
- **React Router DOM v6** (25+ nested customer & admin routes)
- **Axios** (Configured with automated JWT interceptors)
- **Canvas Confetti** (Celebration animations upon reservation confirmation)
- **date-fns** (Safe date math & formatting)

### Backend
- **Node.js & Express.js** (Modular RESTful API architecture)
- **MongoDB & Mongoose 8** (Schema validation, indexes, relational references)
- **Zero-Setup In-Memory Fallback** (`mongodb-memory-server` ensures instantaneous execution even without a pre-installed mongod daemon)
- **JSON Web Tokens (JWT)** (Secure stateless authentication)
- **bcryptjs** (Salted password hashing)
- **CORS & Morgan** (Cross-origin support & structured HTTP logging)

---

## 👥 Pre-Seeded Demo Accounts

The database comes pre-seeded with realistic data across 12 destinations, 20 hotels, 15 users, 59 reviews, and 12 bookings. On the Login page (`/login`), 1-click demo login buttons are available for instant testing:

| Role | Email | Password | Permissions |
| :--- | :--- | :--- | :--- |
| **Super Admin** | `admin@wanderlust.com` | `Admin@12345` | Complete Admin Portal (`/admin`), Hotel Inventory CRUD, Booking Management, User Roles, Reviews Moderation, Platform Settings |
| **Demo Traveler** | `demo@wanderlust.com` | `Demo@12345` | Booking Checkout, Saved Wishlist, Trip History, Writing Reviews, Account Profile Settings |

---

## 📂 Project Structure

```
wanderlust/
├── package.json               # Root scripts
├── README.md                  # Comprehensive documentation
├── server/                    # Node.js + Express Backend
│   ├── package.json
│   ├── .env                   # Server environment configuration
│   ├── .env.example
│   ├── server.js              # Express entrypoint & auto-seeding
│   ├── config/
│   │   └── db.js              # Resilient MongoDB connector with zero-setup fallback
│   ├── models/
│   │   ├── User.js            # User model with bcrypt pre-save hashing
│   │   ├── Destination.js     # Destination hubs & travel highlights
│   │   ├── Hotel.js           # Hotel catalog with rooms & amenities
│   │   ├── Booking.js         # Reservations with dynamic pricing calculations
│   │   ├── Review.js          # Guest reviews & star ratings
│   │   └── Wishlist.js        # User bookmark collections
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── hotelController.js
│   │   ├── destinationController.js
│   │   ├── bookingController.js
│   │   ├── reviewController.js
│   │   ├── wishlistController.js
│   │   └── adminController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── hotelRoutes.js
│   │   ├── destinationRoutes.js
│   │   ├── bookingRoutes.js
│   │   ├── reviewRoutes.js
│   │   ├── wishlistRoutes.js
│   │   └── adminRoutes.js
│   ├── middleware/
│   │   ├── authMiddleware.js  # JWT verification
│   │   ├── adminMiddleware.js # Admin role verification
│   │   └── errorMiddleware.js # Centralized JSON error handler
│   ├── utils/
│   │   └── generateToken.js   # JWT generation helper
│   └── seed/
│       └── seedData.js        # Comprehensive realistic data seeder
└── client/                    # React + Vite + Tailwind Frontend
    ├── package.json
    ├── vite.config.js         # Proxy config to backend port 5000
    ├── tailwind.config.js     # WanderLust design system theme tokens
    ├── postcss.config.js
    ├── index.html
    └── src/
        ├── main.jsx           # App providers (Auth, Wishlist, Toast, Router)
        ├── App.jsx            # Master routing table (25+ routes)
        ├── index.css          # Tailwind base & custom scrollbar styles
        ├── api/
        │   └── axios.js       # Axios client with bearer token interceptor
        ├── context/
        │   ├── AuthContext.jsx
        │   ├── WishlistContext.jsx
        │   └── ToastContext.jsx
        ├── utils/
        │   └── formatters.js  # Currency (₹), date, and duration formatters
        ├── components/
        │   ├── Navbar.jsx
        │   ├── Footer.jsx
        │   ├── SearchBar.jsx
        │   ├── HotelCard.jsx
        │   ├── DestinationCard.jsx
        │   ├── Rating.jsx
        │   ├── Gallery.jsx
        │   ├── FilterSidebar.jsx
        │   ├── BookingCard.jsx
        │   ├── ReviewCard.jsx
        │   ├── ReviewModal.jsx
        │   ├── MapSection.jsx
        │   ├── Skeleton.jsx
        │   ├── EmptyState.jsx
        │   ├── ProtectedRoute.jsx
        │   ├── AdminLayout.jsx
        │   ├── AdminSidebar.jsx
        │   └── AdminNavbar.jsx
        └── pages/
            ├── Home.jsx
            ├── Hotels.jsx
            ├── HotelDetails.jsx
            ├── Destinations.jsx
            ├── DestinationDetails.jsx
            ├── Booking.jsx
            ├── BookingSuccess.jsx
            ├── Bookings.jsx
            ├── BookingDetails.jsx
            ├── Wishlist.jsx
            ├── Reviews.jsx
            ├── Profile.jsx
            ├── ProfileSettings.jsx
            ├── Offers.jsx
            ├── About.jsx
            ├── Contact.jsx
            ├── Login.jsx
            ├── Signup.jsx
            ├── ForgotPassword.jsx
            ├── NotFound.jsx
            └── admin/
                ├── AdminDashboard.jsx
                ├── AdminHotels.jsx
                ├── AddHotel.jsx
                ├── EditHotel.jsx
                ├── AdminBookings.jsx
                ├── AdminUsers.jsx
                ├── AdminDestinations.jsx
                ├── AdminReviews.jsx
                └── AdminSettings.jsx
```

---

## ⚡ Quick Start & Setup Instructions

### 1. Start the Backend Server
```bash
cd server
npm install
npm start
```
*The server will boot on `http://localhost:5000` and automatically populate seed data if the database is empty.*

### 2. Start the Frontend Client
In a separate terminal:
```bash
cd client
npm install
npm run dev
```
*The client will start at `http://localhost:5173` with automatic API proxying.*

### 3. (Optional) Re-seed the Database
To reset the database with fresh demo bookings, hotels, and reviews:
```bash
cd server
npm run seed
```

---

## 🗺️ Complete Application Routes Map

### Customer Routes
- `/` — Homepage (Hero, Floating Search, Popular Destinations, Features, Top Rated Stays, Promo Banner)
- `/hotels` — Hotel Search Catalog (Multi-facet filter sidebar: Price Slider, Stars, Amenities, Destination, Sorting)
- `/hotels/:id` — Hotel Details (5-Photo Collage Gallery, Lightbox, Amenities Grid, Map Area, Ratings Breakdown, Reviews, Related Stays)
- `/destinations` — Destination Discovery Hub (12 global vacation hubs with hotel counts)
- `/destinations/:id` — Destination Details (Hero, weather facts, best times to visit, highlights, filtered stays)
- `/offers` — Promotional Deals (Discount cards with copyable promo codes)
- `/about` — Brand Story & Mission
- `/contact` — Contact Concierge & FAQ Accordion
- `/login` — Split-Screen Login (1-click demo user & admin shortcuts)
- `/signup` — Account Registration (Password strength meter & validation)
- `/forgot-password` — Password Reset Request
- `/booking/:hotelId` — Dynamic Checkout (Room selection, night calculations, tax & service fee breakdown, guest forms)
- `/booking-success` — Celebration Page (Confetti animation, booking reference, receipt shortcuts)
- `/bookings` — My Bookings Dashboard (Upcoming, Completed, and Cancelled tabs with cancellation flow)
- `/bookings/:id` — Printable Booking Receipt & Voucher
- `/wishlist` — Saved Hotels Collection with real-time toggle
- `/reviews` — User Authored Reviews
- `/profile` — Traveler Profile Dashboard
- `/profile/settings` — Profile Information & Password Updates

### Admin Portal Routes (`#0B1317` Dark Theme)
- `/admin` — Executive Dashboard (KPI metrics: Hotels, Bookings, Users, Revenue with % growth, Monthly Revenue Chart, Recent Bookings, Recent Reviews)
- `/admin/hotels` — Inventory Management (Search, view live, edit, delete)
- `/admin/hotels/new` — Create New Hotel (Full property parameters, multi-image manager, amenities selector)
- `/admin/hotels/:id/edit` — Edit Hotel
- `/admin/bookings` — Booking Management (Filter by status, search by reference or guest, update status)
- `/admin/users` — User Directory (Search, promote/demote between User and Admin)
- `/admin/destinations` — Destination Catalog CRUD (Add, Edit, Delete)
- `/admin/reviews` — Review Moderation (Delete inappropriate reviews)
- `/admin/settings` — Financial & System Configuration (Tax rates, platform fees, concierge contact)

---

## 📡 REST API Reference

### Authentication
- `POST /api/auth/register` — Register new user
- `POST /api/auth/login` — Login & receive JWT token
- `GET /api/auth/me` — Fetch current user profile & travel stats (Protected)
- `PUT /api/auth/update-profile` — Update user name, phone, bio, avatar, preferences (Protected)
- `PUT /api/auth/change-password` — Change password (Protected)
- `POST /api/auth/forgot-password` — Forgot password link

### Hotels & Destinations
- `GET /api/hotels` — Search, filter by destination/price/stars/amenities, sort, paginate
- `GET /api/hotels/featured` — Top rated & featured stays
- `GET /api/hotels/:id` — Hotel details with reviews
- `GET /api/hotels/:id/related` — Related stays in destination
- `POST /api/hotels` — Create hotel (Admin)
- `PUT /api/hotels/:id` — Update hotel (Admin)
- `DELETE /api/hotels/:id` — Delete hotel (Admin)
- `GET /api/destinations` — List destinations with hotel counts
- `GET /api/destinations/:id` — Destination details with associated stays

### Bookings & Wishlist
- `POST /api/bookings` — Create hotel reservation with dynamic calculation (Protected)
- `GET /api/bookings` — Get current user's bookings (Protected)
- `GET /api/bookings/:id` — Get booking voucher by ID (Protected)
- `PUT /api/bookings/:id/cancel` — Cancel booking prior to check-in (Protected)
- `GET /api/wishlist` — Get user's saved wishlist items (Protected)
- `POST /api/wishlist/:hotelId` — Add hotel to wishlist (Protected)
- `DELETE /api/wishlist/:hotelId` — Remove hotel from wishlist (Protected)
- `DELETE /api/wishlist` — Clear user wishlist (Protected)

### Reviews
- `GET /api/reviews/hotel/:hotelId` — Get hotel reviews with star distribution percentages
- `GET /api/reviews/my` — Get user's authored reviews (Protected)
- `POST /api/reviews` — Submit or update hotel review with automatic rating aggregate recomputation (Protected)
- `DELETE /api/reviews/:id` — Delete review (Protected)

### Admin Management
- `GET /api/admin/stats` — Dashboard KPIs, % growth, monthly revenue chart, recent bookings (Admin)
- `GET /api/admin/bookings` — List all customer bookings with status filter (Admin)
- `PUT /api/admin/bookings/:id/status` — Update booking status (Admin)
- `GET /api/admin/users` — List all registered users (Admin)
- `PUT /api/admin/users/:id/role` — Update user role User <-> Admin (Admin)
- `GET /api/admin/reviews` — Moderate reviews (Admin)
- `GET /api/admin/settings` — Fetch system financial & platform settings (Admin)
- `PUT /api/admin/settings` — Update platform settings (Admin)

---

## 🏆 Quality & UX Checklist

- [x] Unifying WanderLust design system with emerald green accents & Manrope typography
- [x] Responsive layout across Desktop (1440px+), Laptop, Tablet (768px), and Mobile (320px)
- [x] Zero-setup resilient database connectivity with embedded in-memory fallback
- [x] Interactive floating search card with destination selector, date pickers, and guest counter
- [x] Live multi-facet filtering (price slider, star rating checkboxes, amenities multi-select, destination dropdown, sorting)
- [x] 5-photo collage hotel gallery with "+X photos" and full-screen lightbox viewer
- [x] Dynamic booking price computation (`nightly rate × nights × rooms + 12% tax + fee = total`)
- [x] Printable booking voucher & receipt view
- [x] Real-time wishlist bookmarking with instant optimistic heart animation
- [x] Complete dark-themed admin management suite with 4 KPI growth cards, revenue chart, and inventory CRUD
- [x] 1-Click Demo User and Demo Admin login shortcuts
- [x] Full error handling, animated toast alerts, skeleton loading placeholders, and friendly empty states
=======
# Wanderlust
>>>>>>> c7d5b55b196727f0e4bbcea641ab1cc9553d0bbb
