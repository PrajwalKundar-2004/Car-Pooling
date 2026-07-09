import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import rideService from '../../services/rideService';
import { AuthContext } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const MyTrips = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('booked'); // 'booked' or 'posted'

  const fetchMyTrips = async () => {
    try {
      const storedUser = JSON.parse(localStorage.getItem('user'));
      if (!storedUser || !storedUser.token) {
        navigate('/login');
        return;
      }

      const data = await rideService.getMyRides(storedUser.token);
      setRides(data);
    } catch (error) {
      toast.error('Failed to load your trips');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyTrips();
  }, [navigate]);

  const handleCancelBooking = async (rideId) => {
    if (!window.confirm('Are you sure you want to cancel your seat?')) return;
    try {
      const storedUser = JSON.parse(localStorage.getItem('user'));
      await rideService.cancelBooking(rideId, storedUser.token);
      toast.success('Booking cancelled successfully');
      fetchMyTrips();
    } catch (error) {
      toast.error(error.message || 'Failed to cancel booking');
    }
  };

  const handleCancelRide = async (rideId) => {
    if (!window.confirm('Are you sure you want to cancel this ride? This will affect all booked passengers.')) return;
    try {
      const storedUser = JSON.parse(localStorage.getItem('user'));
      await rideService.cancelRide(rideId, storedUser.token);
      toast.success('Ride cancelled successfully');
      fetchMyTrips();
    } catch (error) {
      toast.error(error.message || 'Failed to cancel ride');
    }
  };

  // Filter rides based on active tab
  const bookedRides = rides.filter(ride => 
    ride.passengers.some(p => p.user === user?._id || p.user?._id === user?._id)
  );
  
  const postedRides = rides.filter(ride => 
    ride.driver?._id === user?._id || ride.driver === user?._id
  );

  const displayRides = activeTab === 'booked' ? bookedRides : postedRides;

  return (
    <div className="min-h-screen bg-brand-bg font-sans pb-16">
      
      {/* Header Section */}
      <div className="bg-brand-card border-b border-brand-border pt-10 pb-4 px-4 shadow-sm">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-extrabold text-navy tracking-tight flex items-center gap-3">
              <span className="text-4xl">🎫</span> My Trips
            </h1>
            <button 
              onClick={() => navigate('/dashboard')}
              className="text-sm font-bold text-brand-paragraph hover:text-primary transition-colors"
            >
              ← Back to Dashboard
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-4 border-b border-brand-border/50">
            <button
              onClick={() => setActiveTab('booked')}
              className={`pb-4 px-4 font-bold text-sm transition-all ${
                activeTab === 'booked'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-brand-paragraph hover:text-navy'
              }`}
            >
              Rides I've Booked ({bookedRides.length})
            </button>
            <button
              onClick={() => setActiveTab('posted')}
              className={`pb-4 px-4 font-bold text-sm transition-all ${
                activeTab === 'posted'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-brand-paragraph hover:text-navy'
              }`}
            >
              Rides I've Posted ({postedRides.length})
            </button>
          </div>
        </div>
      </div>

      {/* Results Section */}
      <main className="max-w-5xl mx-auto px-4 mt-8">
        {loading ? (
          <div className="text-center py-20 text-brand-paragraph">Loading your trips...</div>
        ) : displayRides.length === 0 ? (
          <div className="text-center py-20 bg-brand-card rounded-3xl border border-brand-border mt-8">
            <div className="text-6xl mb-4 opacity-50">💨</div>
            <h3 className="text-xl font-bold text-navy mb-2">No trips here yet</h3>
            <p className="text-brand-paragraph mb-6">You haven't {activeTab === 'booked' ? 'booked' : 'posted'} any rides.</p>
            <button 
              onClick={() => navigate(activeTab === 'booked' ? '/find-ride' : '/offer-ride')}
              className="bg-primary hover:bg-secondary text-white font-bold py-3 px-8 rounded-xl transition-colors shadow-md"
            >
              {activeTab === 'booked' ? 'Find a Ride' : 'Offer a Ride'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            {displayRides.map(ride => (
              <div key={ride._id} className="bg-brand-card border border-brand-border rounded-2xl p-6 shadow-md">
                
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className={`text-xs font-bold px-2 py-1 rounded-md uppercase tracking-wide ${
                      ride.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {ride.status}
                    </span>
                    <h3 className="text-xl font-bold text-navy mt-3">{ride.origin} → {ride.destination}</h3>
                  </div>
                  <div className="bg-light-cyan/20 text-secondary font-bold px-3 py-1.5 rounded-lg text-lg">
                    ₹{ride.pricePerSeat}
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-sm font-semibold text-brand-paragraph">
                    📅 {new Date(ride.date).toLocaleDateString()} at ⏰ {ride.time}
                  </p>
                </div>

                {activeTab === 'booked' ? (
                  <div className="bg-brand-bg rounded-xl p-4 flex flex-col gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-primary to-cyan rounded-full flex items-center justify-center text-white font-bold">
                        {ride.driver?.name?.charAt(0) || 'D'}
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-brand-paragraph font-bold uppercase tracking-wide">Your Driver</p>
                        <p className="font-semibold text-navy">{ride.driver?.name || 'Unknown'}</p>
                        <p className="text-xs text-brand-paragraph">{ride.driver?.carModel} • {ride.driver?.carRegistrationNumber}</p>
                      </div>
                    </div>
                    {ride.status === 'active' && (
                      <button
                        onClick={() => handleCancelBooking(ride._id)}
                        className="w-full mt-2 text-sm font-bold text-red-500 bg-red-50 hover:bg-red-100 py-2 rounded-lg transition-colors"
                      >
                        Cancel Booking
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="bg-brand-bg rounded-xl p-4">
                     <p className="text-xs text-brand-paragraph font-bold uppercase tracking-wide mb-2">Passengers ({ride.passengers.length})</p>
                     {ride.passengers.length === 0 ? (
                       <p className="text-sm text-brand-muted">No passengers yet.</p>
                     ) : (
                       <div className="flex -space-x-3">
                         {ride.passengers.map((p, idx) => (
                            <div key={idx} className="w-8 h-8 rounded-full bg-cyan border-2 border-white flex items-center justify-center text-white text-xs font-bold z-10" title="Passenger">
                              P
                            </div>
                         ))}
                       </div>
                     )}
                     <div className="mt-3 flex justify-between items-center">
                        <div className="text-sm font-medium text-brand-paragraph">
                          <span className="text-primary font-bold">{ride.availableSeats}</span> seats remaining
                        </div>
                        {ride.status === 'active' && (
                          <button
                            onClick={() => handleCancelRide(ride._id)}
                            className="text-xs font-bold text-red-500 hover:text-red-700 underline"
                          >
                            Cancel Ride
                          </button>
                        )}
                     </div>
                  </div>
                )}

              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default MyTrips;
