# 📅 Eventify Client - Event Management System Frontend

A modern, comprehensive React application for managing events, tailored for Users, Admins, and Moderators. Built with React, Vite, Tailwind CSS, and Firebase Authentication.

## 🌐 Live URL

- **Frontend:** [https://eventify-client.vercel.app](https://eventify-client.vercel.app) (Placeholder)
- **Backend API:** [https://eventify-server-production.up.railway.app](https://eventify-server-production.up.railway.app)

---

## 🎯 Overview

Eventify Client is a feature-rich event management platform that facilitates seamless interaction between event organizers (Admins), moderators, and attendees (Users).

### Key Highlights

- ✅ **Role-Based Dashboards** - Dedicated interfaces for Users, Moderators, and Admins.
- ✅ **Secure Authentication** - Firebase-based login/register with Social Auth (Google, GitHub).
- ✅ **Dynamic Event Management** - Create, edit, and manage events with ease.
- ✅ **Real-Time Updates** - Interactive UI for bookings and reviews.
- ✅ **Responsive Design** - Fully optimized for mobile, tablet, and desktop.
- ✅ **Rich Media** - LightGallery and Swiper for immersive image viewing.

---

## 🚀 Features

### 🔐 Authentication

- **Login/Register** - Secure authentication via Firebase.
- **Social Login** - One-click login using Google and GitHub.

### 👤 User Features

- **Book Events** - Browse and book available events.
- **Payment History** - Track past payments.
- **Reviews** - Add and view reviews for events.
- **Profile Management** - Update personal information.
- **Support** - Access user support.

### 🛡️ Moderator Features

- **Event Management** - Oversee and moderate event listings.
- **Feedback** - Handle user feedback and reports.
- **Event Status** - specific status updates for events.
- **Staff Management** - Manage event staff.

### 👨💼 Admin Features

- **User Management** - View and manage all system users.
- **Add/Edit Events** - Full control over event creation and modification.
- **Assign Moderators** - Delegate responsibilities to moderators.
- **Business Reports** - View budget and revenue reports.
- **Media Management** - Add and manage gallery media.

### 🎨 Shared Features

- **Home Page** - Landing page with Gallery, Reels, and Event Cards.
- **Gallery** - Visual showcase of past events.
- **Interactive UI** - Animations using Framer Motion and Lottie.
- **Toast Notifications** - Real-time feedback (React Toastify).

---

## 🛠️ Tech Stack

| Technology | Purpose | Version |
|------------|---------|---------|
| **React** | UI framework | v18.x |
| **Vite** | Build tool | v5.x |
| **Tailwind CSS** | Styling | v3.x |
| **Redux Toolkit** | State management | v2.2.x |
| **Firebase** | Authentication | v10.x |
| **React Router** | Routing | v6.x |
| **React Hook Form** | Form handling | v7.x |
| **Axios** | HTTP client | v1.7.x |
| **Framer Motion** | Animations | v12.x |
| **TanStack Query** | Data fetching | v4.x |

---

## 📁 Project Structure

```
Eventify-Client/
├── src/
│   ├── AuthProvider/     # Firebase Authentication Context
│   ├── Components/       # Reusable components
│   ├── Layouts/          # Main and Dashboard layouts
│   ├── Pages/            # Application Pages
│   │   ├── AdminPages/   # Admin dashboard pages
│   │   ├── ModeratorPages/# Moderator dashboard pages
│   │   ├── UserPages/    # User dashboard pages
│   │   ├── SharedPages/  # Public pages (Home, Login, etc.)
│   │   └── Dashboard/    # Dashboard container
│   ├── Shared/           # Shared UI elements
│   ├── assets/           # Images, JSONs, Lottie files
│   ├── hooks/            # Custom React hooks (useAxiosSecure, etc.)
│   ├── routes/           # Route definitions (Routes.jsx)
│   ├── App.jsx
│   └── main.jsx
├── public/               # Static assets
├── .env.example          # Environment variables example
└── package.json
```

---

## 🚦 Routes

### Public Routes

| Path | Component | Description |
|------|-----------|-------------|
| `/` | Home | Landing page |
| `/gallery` | Gallery | Event Photo Gallery |
| `/reels` | EventifyReels | Video Reels |
| `/event` | EventCards | Browse Events |
| `/login` | Login | Authentication |
| `/register` | Register | User Registration |

### Protected Routes (User)

| Path | Component | Description |
|------|-----------|-------------|
| `/dashboard/user/booked-events` | UserBookedEvents | View Booked Events |
| `/dashboard/user/add-review` | AddReview | Submit Reviews |
| `/dashboard/user/payment-history` | Demo | Payment History |
| `/dashboard/user/support` | UserSupportPage | Support Page |

### Protected Routes (Admin)

| Path | Component | Description |
|------|-----------|-------------|
| `/dashboard/manage-users` | AdminManageUsers | Manage Platform Users |
| `/dashboard/add-event` | AdminAddEvent | Create New Event |
| `/dashboard/manage-event` | AdminManageEvents | Edit/Delete Events |
| `/dashboard/assign-mod` | AdminAssignMod | Assign Moderators |
| `/dashboard/business-reports` | AdminBudgetSection | Financial Reports |

### Protected Routes (Moderator)

| Path | Component | Description |
|------|-----------|-------------|
| `/dashboard/mod/manage-event` | ModeratorManageEvents | Moderate Events |
| `/dashboard/mod/feedbacks` | ModeratorFeedback | View Feedback |
| `/dashboard/mod/event-status` | ModeartorEventstatus | Update Event Status |

---

## ⚙️ Environment Variables

Create a `.env` file in the root directory:

```env
# API Configuration
VITE_API_URL=http://localhost:5000/

# Firebase Configuration
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/Eventify.git
   cd Eventify/Eventify-Client
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your Firebase and API configuration
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

The app will start on `http://localhost:5173`

---

## 🎮 Demo Login

For quick testing, you can use these demo credentials (if available) or create a new account:

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@example.com | 123456 |
| **Moderator** | moderator@example.com | 123456 |
| **User** | user@example.com | 123456 |

> **Note:** These are placeholders. Please register a new account if these do not work.

---

## 📄 License

This project is licensed under the ISC License.

---

## 📞 Support

For support, please contact the development team.
