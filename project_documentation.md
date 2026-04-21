# 🦁 Chop Naija: Project Documentation

**Chop Naija** is a premium, localized food delivery and fitness ecosystem designed specifically for the Nigerian market (initially Lagos and Warri). It combines high-speed proximity-based food discovery with a robust order tracking system and a smart fitness assistant (ChopFit).

---

## 🚀 Core Functional Modules

### 1. Smart Discovery & Proximity System
- **Hierarchical Location Flow**: Users select their City, Area, and Street through a polished onboarding gate.
- **Proximity-Based Sorting**: The backend uses an intelligent scoring algorithm to show meals "On your street," "Nearby," and "In your city" first.
- **Functional Discovery**:
    - **Live Search**: Real-time filtering by dish name, restaurant, or tags.
    - **Category Filtering**: Instant categorization (Rice Meals, Swallow, Healthy, etc.).
    - **Promo Banners**: Premium auto-rotating hero carousel for user engagement.

### 2. End-to-End Order Tracking
- **Real-Time Lifecycle**: Orders transition through `pending` → `accepted` → `delivering` → `delivered`.
- **Proof of Delivery**: 
    - The vendor generates a unique **4-digit Verification Code** upon acceptance.
    - The user receives this code via **simulated SMS notification** and a prominent badge on their order card.
    - Delivery is only finalized when the user enters the correct code to "Approve Delivery."
- **Live Status Tracker**: A dedicated dashboard on the user's profile that refreshes every 5 seconds for a true "live" feel.

### 3. ChopFit: Health & Fitness Intelligence
- **AI-Powered Recommendations**: Curates meals based on user goals: *Lose weight*, *Gain muscle*, or *Stay fit*.
- **Dynamic BMR/TDEE Calculator**: Uses weight, height, and activity level (Mifflin-St Jeor formula) to calculate custom calorie and macro targets.
- **Granular Macro Tracking**: Displays targets in both percentages and grams (Protein, Carbs, Fats).
- **Nutritional Transparency**: 🔥 Calorie badges on every meal card across the platform.

### 4. Vendor Portal (The Kitchen)
- **Live Orders Dashboard**: Real-time view of incoming orders with action buttons (Accept, Dispatch, Deliver).
- **Menu Management**: 
    - Full CRUD for meals with category assignment.
    - **Nutrition Entry**: New ability to input Calories, Protein, Carbs, and Fat for every dish.
- **Seamless Switching**: One-tap "Buyer Mode" to return to the customer experience.

---

## 🛠️ Technical Architecture

### Frontend (React)
- **State Management**: `AppContext` for global session (location, user, search) and `CartContext` for the shopping flow.
- **Styling**: Premium Vanilla CSS + Tailwind utilities for high-performance, modern aesthetics.
- **Communication**: Centralized `api.js` service using `fetch` with automated error handling and protocol stabilization.

### Backend (NestJS + MongoDB)
- **Database**: MongoDB via Mongoose.
- **Key Schemas**:
    - **Meal**: Includes geolocation data (city/area/street) and nutrition facts.
    - **Order**: Tracks status, items (with vendor associations), and `deliveryCode`.
    - **Vendor**: Manages restaurant identity, access codes, and branding.
- **Proximity Logic**: Custom scoring mechanism based on hierarchical location matching.

---

## 📡 Key API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/meals` | Proximity-sorted meal feed |
| `POST` | `/orders` | Secure checkout with item validation |
| `PATCH` | `/orders/:id/status` | Transitions order lifecycle |
| `PATCH` | `/orders/:id/verify` | Completes delivery via code |
| `GET` | `/vendors/:id/details`| Fetches menu and vendor info |

---

## 🗓️ Recent Major Updates
- [x] **Persistence Fix**: Resolved critical bug where `vendorId` was not saving to the database.
- [x] **Search Performance**: Integrated live multi-criteria filtering on the home feed.
- [x] **ChopFit Logic**: Transitioned from static to dynamic calculation algorithms.
- [x] **UX Polish**: Added "SMS-style" notifications for codes and simplified the Role Switching flow.

---

> [!NOTE]
> **Environment Configuration**: The app is optimized for cross-device access over a local network using standard `http` protocols.
