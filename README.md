# 🍔 Quickbite.ng - Premium Food Delivery Platform

Quickbite is a modern, high-performance food delivery web application designed for the Nigerian market. It features a stunning, responsive UI, real-time order tracking, and a robust Admin Management system.

---

## 🚀 Features

### 👤 User Features
- **Modern Landing Page**: Vibrant, high-converting hero section and categories.
- **Restaurant Discovery**: Browse and filter restaurants by Nigerian-centric categories (Local Cuisines, Sea Food, Rice Dishes, etc.).
- **Dynamic Cart**: Real-time cart management with local storage persistence.
- **User Dashboard**: Manage profiles, view order history, and track active deliveries.
- **Favorites**: Save your top-rated restaurants for quick access.
* **Responsive Design**: Fully optimized for mobile, tablet, and desktop with a custom mobile dropdown menu.

### 🛡️ Admin Features
- **Unified Dashboard**: Real-time analytics and statistics.
- **Restaurant Management**: Add, edit, or delete restaurant partners with complete profile control (Pricing, Rating, Categories).
- **Menu Control**: Link food items to specific restaurants dynamically.
- **Order Tracking**: Manage incoming orders and update delivery status.
- **User Management**: Overview of all registered customers.
- **Global Settings**: Control platform-wide settings like "Open/Closed" status and estimated delivery times.

---

## 🔐 Login Credentials (Demo/Reference)

> [!IMPORTANT]
> Admin access is restricted via Firestore roles. To make any user an admin, change their `role` field from `"user"` to `"admin"` in the Firebase Console.

### 👤 User Account
- **Email**: `[PLACEHOLDER: chinedujeremiah723@gmail.com]`
- **Password**: `[PLACEHOLDER: Jerry336]`

### 🛡️ Admin Account
- **Email**: `[PLACEHOLDER: chinedujeremiah723@icloud.com]`
- **Password**: `[PLACEHOLDER: Jerry336]`

---

## 🛠️ Tech Stack

- **Frontend**: React.js + Vite
- **Styling**: Tailwind CSS + Vanilla CSS (Custom animations)
- **Icons**: Lucide React
- **Backend**: Firebase (Authentication & Firestore)
- **Storage**: Cloudinary (Image uploads)
- **Feedback**: React Hot Toast

---

## 📦 Setup & Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Jerry336-prog/Quickbite.ng.git
   cd Quickbite.ng
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Environment Variables**:
   Create a `.env` file in the root directory and add your credentials:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   
   VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
   VITE_CLOUDINARY_UPLOAD_PRESET=your_upload_preset
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

---

## 🛡️ Security
This project uses **Role-Based Access Control (RBAC)**.
- Unauthorized users are automatically redirected away from protected routes (`/dashboard`, `/admin`).
- API keys are secured via `.env` and are not pushed to GitHub.
- Firestore Security Rules are implemented to prevent unauthorized data tampering.

---

## 📝 License
Proprietary. All rights reserved.
