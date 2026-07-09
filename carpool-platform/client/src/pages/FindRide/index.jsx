import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import rideService from '../../services/rideService';
import toast from 'react-hot-toast';

const FindRide = () => {
  const navigate = useNavigate();
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search state
  const [searchParams, setSearchParams] = useState({
    origin: '',
    destination: '',
    date: ''
  });

  const fetchRides = async (params = {}) => {
    setLoading(true);
    try {
      const data = await rideService.getAllRides(params);
      setRides(data);
    } catch (error) {
      toast.error('Failed to load rides');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRides();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchRides(searchParams);
  };

  const handleBook = async (rideId) => {
    try {
      const storedUser = JSON.parse(localStorage.getItem('user'));
      if (!storedUser || !storedUser.token) {
        toast.error('Please log in to book a ride');
        navigate('/login');
        return;
      }

      await rideService.bookRide(rideId, storedUser.token);
      toast.success('Seat booked successfully! 🎉');
      
      // Refresh the rides list to reflect the new available seats
      fetchRides(searchParams);
    } catch (error) {
      toast.error(error.message || 'Failed to book seat');
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg font-sans pb-16">
      
      {/* Header / Search Bar Section */}
      <div className="bg-brand-card border-b border-brand-border pt-10 pb-8 px-4 shadow-sm">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-extrabold text-navy tracking-tight flex items-center gap-3">
              <span className="text-4xl">🔍</span> Find a Ride
            </h1>
            <button 
              onClick={() => navigate('/dashboard')}
              className="text-sm font-bold text-brand-paragraph hover:text-primary transition-colors"
            >
              ← Back to Dashboard
            </button>
          </div>

          <form onSubmit={handleSearch} className="bg-white p-3 rounded-2xl shadow-lg shadow-primary/5 border border-brand-border flex flex-col md:flex-row gap-3">
            <input 
              type="text"
              placeholder="Leaving from..."
              value={searchParams.origin}
              onChange={(e) => setSearchParams({...searchParams, origin: e.target.value})}
              className="flex-1 bg-brand-bg px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <input 
              type="text"
              placeholder="Going to..."
              value={searchParams.destination}
              onChange={(e) => setSearchParams({...searchParams, destination: e.target.value})}
              className="flex-1 bg-brand-bg px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <input 
              type="date"
              min={new Date().toISOString().split('T')[0]}
              value={searchParams.date}
              onChange={(e) => setSearchParams({...searchParams, date: e.target.value})}
              className="flex-1 bg-brand-bg px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30 text-brand-paragraph"
            />
            <button type="submit" className="bg-primary hover:bg-secondary text-white font-bold py-3 px-8 rounded-xl transition-colors">
              Search
            </button>
          </form>
        </div>
      </div>

      {/* Results Section */}
      <main className="max-w-5xl mx-auto px-4 mt-10">
        {loading ? (
          <div className="text-center py-20 text-brand-paragraph">Loading rides...</div>
        ) : rides.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4 opacity-50">🏜️</div>
            <h3 className="text-xl font-bold text-navy mb-2">No rides found</h3>
            <p className="text-brand-paragraph">Try adjusting your search criteria or check back later.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rides.map(ride => (
              <div key={ride._id} className="bg-brand-card border border-brand-border rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
                
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-navy">{ride.origin} → {ride.destination}</h3>
                    <p className="text-sm text-brand-paragraph mt-1">
                      {new Date(ride.date).toLocaleDateString()} at {ride.time}
                    </p>
                  </div>
                  <div className="bg-light-cyan/20 text-secondary font-bold px-3 py-1.5 rounded-lg text-lg">
                    ₹{ride.pricePerSeat}
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-brand-border">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-cyan rounded-full flex items-center justify-center text-white font-bold text-xl shadow-inner">
                    {ride.driver?.name?.charAt(0) || '?'}
                  </div>
                  <div>
                    <p className="font-semibold text-navy">{ride.driver?.name || 'Unknown Driver'}</p>
                    <p className="text-xs text-brand-paragraph flex items-center gap-1 mt-0.5">
                      ⭐ 4.9 • {ride.driver?.carModel || 'Unknown Car'}
                    </p>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <div className="text-sm font-medium text-brand-paragraph">
                    <span className="text-primary font-bold">{ride.availableSeats}</span> seats left
                  </div>
                  {/* Hide the book button if the current user is the driver */}
                  {(!JSON.parse(localStorage.getItem('user')) || ride.driver?._id !== JSON.parse(localStorage.getItem('user'))._id) && (
                    <button 
                      onClick={() => handleBook(ride._id)}
                      className="bg-navy hover:bg-secondary text-white font-bold py-2 px-6 rounded-xl transition-colors shadow-md"
                    >
                      Book Seat
                    </button>
                  )}
                </div>

              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default FindRide;
