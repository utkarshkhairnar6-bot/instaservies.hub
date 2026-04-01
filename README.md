# InstaService Hub

A minimal, secure platform for managing Instagram growth requests natively without relying on any exterior automation APIs.

## Tech Stack
- MongoDB
- Node.js (Express)
- React.js (Vite)
- Tailwind CSS v4

---

## Getting Started

### 1. Prerequisites
- Node.js (v18+)
- MongoDB running locally on `mongodb://127.0.0.1:27017` or change the `MONGODB_URI` in `server/.env`.

### 2. Setup Backend
1. Open a terminal and navigate to the `server` folder:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the initial seed script to create the admin account:
   ```bash
   node seed.js
   ```
   *The default admin account is:*
   - **Email:** `admin@instaservice.com`
   - **Password:** `admin123`
4. Start the backend development server:
   ```bash
   npm run dev
   ```
   *The API will be available at `http://localhost:5000`*

### 3. Setup Frontend
1. Open a new terminal and navigate to the `client` folder:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The UI will be available at `http://localhost:5173`*

---

## Important Usage Notes
- **Upload Restrictions**: The app handles payment screenshots dynamically via Multer storage locally within `server/uploads` (served via `/uploads`).
- **QR Code Configuration**: Log into the admin dashboard at `/admin`. Navigate to the "Settings" page and upload your UPI QR Code image so customers can pay during the ordering flow. Until this is done, the payment screen will not display a valid QR code.
