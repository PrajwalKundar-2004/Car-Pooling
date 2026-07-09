import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleOfferRide = () => {
    if (user?.isVerified) {
      navigate('/offer-ride');
    } else {
      navigate('/verify-driver');
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg font-sans">
      {/* Navigation Bar */}
      <nav className="bg-brand-card border-b border-brand-border px-4 py-4 sm:px-8 flex justify-between items-center shadow-sm sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-cyan rounded-lg flex items-center justify-center text-white shadow-md">
            🚗
          </div>
          <span className="text-xl font-bold text-navy tracking-tight">Carpool</span>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden sm:block text-sm font-semibold text-brand-paragraph">
            Hey, {user?.name || 'User'} 👋
            {user?.isVerified && <span className="ml-2 text-primary" title="Verified Driver">✓</span>}
          </div>
          <button
            onClick={() => navigate('/my-trips')}
            className="text-sm font-semibold text-navy hover:text-primary transition-all hidden sm:block"
          >
            My Trips
          </button>
          <button
            onClick={handleLogout}
            className="text-sm font-semibold text-primary hover:text-white border border-primary hover:bg-primary px-4 py-2 rounded-xl transition-all"
          >
            Log Out
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-5xl mx-auto px-4 py-10 sm:py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-navy mb-4 tracking-tight">
            Where to next?
          </h1>
          <p className="text-lg text-brand-paragraph">
            Choose whether you want to offer a ride or find a ride today.
          </p>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 px-4 sm:px-0">
          
          {/* Find a Ride Card */}
          <div className="group bg-brand-card rounded-3xl p-8 border border-brand-border shadow-lg hover:shadow-primary/20 hover:border-primary/50 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-brand-bg rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
              <span className="text-4xl">🔍</span>
            </div>
            <h2 className="text-2xl font-bold text-navy mb-3">Find a Ride</h2>
            <p className="text-brand-paragraph mb-8 px-4">
              Looking for a trip? Search for drivers heading your way and book a seat instantly.
            </p>
            <button 
              onClick={() => navigate('/find-ride')}
              className="mt-auto w-full bg-primary hover:bg-secondary text-white font-bold py-3.5 px-6 rounded-2xl shadow-md transition-colors text-lg"
            >
              Search Rides
            </button>
          </div>

          {/* Offer a Ride Card */}
          <div className="group bg-brand-card rounded-3xl p-8 border border-brand-border shadow-lg hover:shadow-cyan/20 hover:border-cyan/50 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-brand-bg rounded-2xl flex items-center justify-center mb-6 group-hover:bg-cyan/10 transition-colors">
              <span className="text-4xl">🚘</span>
            </div>
            <h2 className="text-2xl font-bold text-navy mb-3">Offer a Ride</h2>
            <p className="text-brand-paragraph mb-8 px-4">
              Driving somewhere? Post your empty seats and split the cost with passengers.
            </p>
            <button 
              onClick={handleOfferRide}
              className="mt-auto w-full bg-brand-cyan hover:bg-primary text-white font-bold py-3.5 px-6 rounded-2xl shadow-md transition-colors text-lg"
            >
              Create a Trip
            </button>
          </div>

        </div>
      </main>
    </div>
  );
};

export default Dashboard;
