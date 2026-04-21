# 🦁 Chop Naija: Smart Food & Fitness Platform

**Chop Naija** is a high-performance food delivery ecosystem built for the Nigerian market. It seamlessly bridges the gap between local canteen discovery and modern fitness goals, featuring a robust multi-vendor marketplace and an intelligent tracking system.

![App Preview](https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=80)

---

## ✨ Key Features

### 🛒 For Buyers
- **Proximity Discovery**: Find meals listed by City, Area, and even your specific Street.
- **Order Tracking**: Real-time status updates from "Kitchen" to "Doorstep."
- **ChopFit**: AI-driven nutritional calculator that suggests meals based on your weight, height, and fitness goals.
- **Secure Verification**: Orders are protected by a unique 4-digit verification code system.

### 👨‍🍳 For Vendors
- **Live Orders Feed**: Manage incoming orders with a professional dashboard.
- **Menu Management**: Integrated tool for adding meals with nutritional facts.
- **Branding**: Customize your restaurant profile and menu categories.

---

## 🛠️ Technology Stack
- **Frontend**: React (Vite), Vanilla CSS, Framer Motion (for animations).
- **Backend**: NestJS (Node.js framework), Mongoose.
- **Database**: MongoDB (Atlas).
- **Hosting**: Recommended Vercel (FE) + Render (BE).

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas account (or local MongoDB)

### Installation
1. **Clone the repo**
   ```bash
   git clone https://github.com/your-username/chop-naija.git
   ```

2. **Setup Frontend**
   ```bash
   npm install
   npm run dev
   ```

3. **Setup Backend**
   ```bash
   cd backend
   npm install
   # Create a .env file with your MONGODB_URI
   npm run start:dev
   ```

---

## 🏗️ Project Structure
```text
├── backend/            # NestJS Backend source
├── public/             # Static assets
├── src/                # React Frontend source
│   ├── components/     # UI Components
│   ├── context/        # App & Cart Context
│   └── services/       # API Services
└── index.html          # Main entry point
```

---

## 🌍 Proximity Scoring System
Our unique algorithm sorts meals based on a 3-tier matching system:
1. **Score 3 (Street)**: Matches your exact street address.
2. **Score 2 (Area)**: Matches your neighborhood.
3. **Score 1 (City)**: Matches your city.

---

## 🛡️ License
Distributed under the MIT License. See `LICENSE` for more information.

---

*Made with ❤️ for the Naija Food Scene.*
