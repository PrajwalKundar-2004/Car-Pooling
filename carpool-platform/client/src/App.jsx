import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthContext } from './context/AuthContext';

import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import DriverVerification from './pages/DriverVerification';
import OfferRide from './pages/OfferRide';
import FindRide from './pages/FindRide';
import MyTrips from './pages/MyTrips';

// Temporary Home Component (Landing Page)
const Home = () => {
  return (
    <div className="min-h-screen bg-brand-bg flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl md:text-5xl font-extrabold text-navy mb-6 text-center tracking-tight">
        Welcome to Carpool Platform 🚗
      </h1>
      <p className="text-brand-paragraph mb-8 text-lg text-center max-w-2xl">
        Share your ride, save money, and make new friends. Join our community as a Driver or Passenger today!
      </p>
      <div className="flex gap-4">
        <a href="/login" className="bg-primary text-white px-6 py-3 rounded-lg font-bold shadow-md hover:bg-secondary transition-colors">
          Login
        </a>
        <a href="/signup" className="bg-brand-card text-primary border border-primary px-6 py-3 rounded-lg font-bold shadow-sm hover:bg-brand-bg transition-colors">
          Sign Up
        </a>
      </div>
    </div>
  );
};

function App() {
  const { user } = useContext(AuthContext);

  return (
    <Router>
      <Toaster position="top-center" reverseOrder={false} />
      <Routes>
        {/* If logged in, show Dashboard on the root path. Otherwise, show landing page. */}
        <Route path="/" element={user ? <Dashboard /> : <Home />} />
        
        {/* Redirect logged-in users away from auth pages */}
        <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login />} />
        <Route path="/signup" element={user ? <Navigate to="/" replace /> : <Signup />} />
        
        <Route path="/verify-driver" element={user ? <DriverVerification /> : <Navigate to="/login" replace />} />
        <Route path="/offer-ride" element={user ? <OfferRide /> : <Navigate to="/login" replace />} />
        <Route path="/find-ride" element={user ? <FindRide /> : <Navigate to="/login" replace />} />
        <Route path="/my-trips" element={user ? <MyTrips /> : <Navigate to="/login" replace />} />
        
        {/* Secret Admin Routes */}
        <Route path="/admin-secret-portal" element={<AdminLogin />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
