<div align="center">
  <img src="https://img.shields.io/badge/MERN-Stack-blue?style=for-the-badge&logo=mongodb" alt="MERN Stack" />
  <img src="https://img.shields.io/badge/React-19-cyan?style=for-the-badge&logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/TailwindCSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css" alt="TailwindCSS" />
  <img src="https://img.shields.io/badge/Node.js-Express-green?style=for-the-badge&logo=node.js" alt="Node.js" />
  
  <h1>🚗 RideSync: Next-Gen Carpooling Platform</h1>
  
  <p>
    <strong>A smart, peer-to-peer carpooling solution built to make travel affordable, eco-friendly, and convenient.</strong>
  </p>
</div>

<br />

## 📖 About the Project

This is a full-stack **MERN (MongoDB, Express.js, React, Node.js)** web application that connects drivers with empty seats to passengers traveling in the same direction. By sharing rides, users can split travel costs, reduce traffic congestion, and lower their carbon footprint.

With a sleek, modern UI built using **Tailwind CSS v4** and **Vite**, the platform offers a seamless experience from onboarding to seat booking.

---

## ✨ Key Features

### 👥 For Passengers
- **Search & Find Rides:** Easily search for rides based on origin, destination, and date.
- **Seat Booking:** Secure your seat in a verified driver's car.
- **Trip History:** Keep track of your past and upcoming trips in your dedicated Passenger Dashboard.

### 🚘 For Drivers
- **Offer Rides:** Publish your travel plans and specify available seats and pricing.
- **Driver Verification:** Built-in verification process requiring document uploads to ensure passenger safety.
- **Ride Management:** Manage requests, accept passengers, and view your earning history on the Driver Dashboard.

### 🛡️ For Administrators
- **Admin Dashboard:** A centralized hub to oversee users, monitor active rides, and manage the platform.
- **Support System:** Integrated ticketing system to resolve user queries and disputes efficiently.

### 🔒 Core Capabilities
- **Secure Authentication:** JWT & Bcrypt powered login/signup with role-based access control.
- **Payment Integration:** Secure financial transactions between riders and drivers.
- **Media Uploads:** Cloudinary integration for profile pictures and document verifications.
- **Automated Emails:** Nodemailer integration for notifications and confirmations.

---

## 🛠️ Technology Stack

### Frontend (Client)
- **Framework:** [React 19](https://react.dev/) via [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Routing:** React Router DOM v7
- **Forms & Validation:** React Hook Form
- **UI Feedback:** React Hot Toast

### Backend (Server)
- **Runtime:** [Node.js](https://nodejs.org/)
- **Framework:** Express.js
- **Database:** MongoDB & Mongoose
- **Authentication:** JSON Web Tokens (JWT)
- **File Uploads:** Multer & Cloudinary

---

## 🚀 Getting Started

Follow these instructions to set up the project locally on your machine.

### Prerequisites
Make sure you have the following installed:
- [Node.js](https://nodejs.org/en/) (v16 or higher)
- [MongoDB](https://www.mongodb.com/try/download/community) (Local or Atlas URI)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/PrajwalKundar-2004/Car-Pooling.git
   cd Car-Pooling/carpool-platform
   ```

2. **Setup the Backend (Server)**
   ```bash
   cd server
   npm install
   ```
   *Create a `.env` file in the `server` directory and add your variables (e.g., `MONGO_URI`, `JWT_SECRET`, Cloudinary credentials).*
   ```bash
   npm run dev # Starts the server on port (usually 5000)
   ```

3. **Setup the Frontend (Client)**
   Open a new terminal window:
   ```bash
   cd carpool-platform/client
   npm install
   ```
   *Create a `.env` file in the `client` directory if needed for your API URLs.*
   ```bash
   npm run dev # Starts the Vite dev server
   ```

---

## 📂 Folder Structure
```text
📦 Car-Pooling
 ┣ 📂 carpool-platform
 ┃ ┣ 📂 client                 # React Frontend
 ┃ ┃ ┣ 📂 src
 ┃ ┃ ┃ ┣ 📂 components
 ┃ ┃ ┃ ┣ 📂 pages            # AdminDashboard, CreateRide, Login, etc.
 ┃ ┃ ┃ ┗ 📂 services         # API calls and external services
 ┃ ┣ 📂 server                 # Node.js Backend
 ┃ ┃ ┣ 📂 controllers        # Route logic (auth, rides, admin)
 ┃ ┃ ┣ 📂 models             # Mongoose schemas (User, Ride, Booking, etc.)
 ┃ ┃ ┣ 📂 routes             # Express routes
 ┃ ┃ ┗ 📂 middleware         # JWT & Admin authorization
```

---

<div align="center">
  <p>Designed and built with ❤️ to make travel better.</p>
</div>
