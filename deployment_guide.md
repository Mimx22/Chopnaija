# 🚀 Chop Naija Deployment Guide

Follow these steps to take your app from local development to the world!

---

## 🏗️ Step 1: Database (MongoDB Atlas)
Since your app needs a cloud database to be accessible from Render:
1. Create a free account at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. Create a new **Free Cluster** (Shared Tier).
3. Under **Network Access**, click "Add IP Address" and select **"Allow Access from Anywhere"** (this is necessary for Render).
4. Under **Database Access**, create a user with a password.
5. Click **Connect** → **Drivers** → Copy the `connection string`.
   - It will look like: `mongodb+srv://<username>:<password>@cluster0.abcde.mongodb.net/?retryWrites=true&w=majority`
   - **Save this string!** You will need it for Render.

---

## 🧠 Step 2: Backend (Render)
1. Go to [dashboard.render.com](https://dashboard.render.com) and sign in with GitHub.
2. Click **New** → **Web Service**.
3. Select your `chop-naija` repository.
4. **Settings**:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run start:prod`
5. **Environment Variables**: Click "Advanced" or "Environment" and add:
   - `MONGODB_URI`: (The connection string from Step 1)
   - `PORT`: `10000`
6. Click **Create Web Service**. 
7. Once it's live, **copy the Render URL** (e.g., `https://chop-naija-backend.onrender.com`).

---

## 🎨 Step 3: Frontend (Vercel)
1. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **Add New** → **Project**.
3. Import your `chop-naija` repository.
4. **Settings**:
   - **Framework Preset**: `Vite` (Detects automatically)
   - **Root Directory**: `./` (The root folder)
   - **Build Command**: `npm run build`
   - **Environment Variables**: Add:
     - `VITE_API_BASE_URL`: (The Render URL from Step 2)
5. Click **Deploy**.

---

## ✅ Step 4: Verification
- Visit your Vercel URL.
- Open the **Discovery** page. If you see the "Hero Carousel" and "Nearby" meals, your connection is successful!
- Log in and place a test order to see the full tracking flow in action.

> [!IMPORTANT]
> **Cold Starts**: Remember that on Render's free tier, your backend will sleep after 15 mins. If the app feels stuck on "Loading" when you first visit, just wait 30 seconds for it to wake up!
