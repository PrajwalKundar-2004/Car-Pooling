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
  const [verificationCodes, setVerificationCodes] = useState({});
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedRideForPayment, setSelectedRideForPayment] = useState(null);
  const [paymentProcessing, setPaymentProcessing] = useState(false);

  const handleVerifyCode = async (rideId) => {
    const code = verificationCodes[rideId];
    if (!code) return toast.error('Please enter the verification code');
    
    try {
      const storedUser = JSON.parse(localStorage.getItem('user'));
      await rideService.verifyTripCode(rideId, code, storedUser.token);
      toast.success('Trip verified successfully!');
      fetchMyTrips();
      // Simulate redirect to payment
      setTimeout(() => {
        toast('Redirecting to Razorpay payment page...', { icon: '💸' });
      }, 1000);
    } catch (error) {
      toast.error(error.message || 'Invalid verification code');
    }
  };

  const handlePayment = (rideId) => {
    const ride = rides.find(r => r._id === rideId);
    setSelectedRideForPayment(ride);
    setShowPaymentModal(true);
  };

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
                      <div className="mt-2 border-t border-brand-border pt-4">
                        {(() => {
                          const myRecord = ride.passengers.find(p => p.user === user?._id || p.user?._id === user?._id);
                          if (!myRecord) return null;

                          if (myRecord.paymentStatus === 'Paid') {
                            return (
                              <div className="flex flex-col gap-3">
                                <div className="bg-gradient-to-r from-green-400 to-emerald-500 text-white p-4 rounded-xl flex items-center justify-center gap-2 font-bold text-sm shadow-md">
                                  <span>🎉</span> Trip Verified & Payment Completed!
                                </div>
                              </div>
                            );
                          } else if (myRecord.verificationStatus === 'Verified') {
                            return (
                              <div className="flex flex-col gap-3">
                                <div className="bg-green-50 text-green-700 p-3 rounded-lg flex items-center justify-center gap-2 font-bold text-sm border border-green-200">
                                  <span>✔</span> Trip Verified Successfully
                                </div>
                                <button
                                  onClick={() => handlePayment(ride._id)}
                                  className="w-full text-sm font-bold text-white bg-secondary hover:bg-secondary/90 py-3 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-md"
                                >
                                  <span>💳</span> Proceed to Payment
                                </button>
                              </div>
                            );
                          } else {
                            return (
                              <div className="flex flex-col gap-3">
                                <p className="text-xs text-brand-paragraph text-center">Ask your driver for the 6-digit Trip Verification Code</p>
                                <div className="flex gap-2">
                                  <input
                                    type="text"
                                    placeholder="Enter 6-digit code"
                                    maxLength={6}
                                    value={verificationCodes[ride._id] || ''}
                                    onChange={(e) => setVerificationCodes({ ...verificationCodes, [ride._id]: e.target.value })}
                                    className="flex-1 bg-white border border-brand-border rounded-lg px-4 py-2 text-center text-lg tracking-widest font-mono font-bold focus:ring-2 focus:ring-primary focus:outline-none"
                                  />
                                  <button
                                    onClick={() => handleVerifyCode(ride._id)}
                                    className="bg-primary hover:bg-secondary text-white font-bold px-6 rounded-lg transition-colors whitespace-nowrap"
                                  >
                                    Verify & Continue
                                  </button>
                                </div>
                              </div>
                            );
                          }
                        })()}
                        <button
                          onClick={() => handleCancelBooking(ride._id)}
                          className="w-full mt-4 text-xs font-bold text-red-500 bg-red-50 hover:bg-red-100 py-2 rounded-lg transition-colors"
                        >
                          Cancel Booking
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="bg-brand-bg rounded-xl p-4">
                     <p className="text-xs text-brand-paragraph font-bold uppercase tracking-wide mb-2">Passengers ({ride.passengers.length})</p>
                     {ride.passengers.length === 0 ? (
                       <p className="text-sm text-brand-muted">No passengers yet.</p>
                     ) : (
                       <div className="flex flex-col gap-3 mt-2">
                         {ride.passengers.map((p, idx) => (
                           <div key={idx} className="bg-white rounded-lg p-3 shadow-sm border border-brand-border flex justify-between items-center">
                             <div>
                               <p className="text-sm font-bold text-navy">{p.user?.name || 'Passenger'}</p>
                               <div className="flex items-center gap-2 mt-1">
                                 <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${p.verificationStatus === 'Verified' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                   {p.verificationStatus}
                                 </span>
                               </div>
                             </div>
                             <div className="text-right">
                               <p className="text-[10px] text-brand-muted uppercase font-bold tracking-wider mb-1">Verification Code</p>
                               <p className={`text-lg font-mono font-bold tracking-widest px-3 py-1 rounded-md ${p.verificationStatus === 'Verified' ? 'bg-green-50 text-green-600 line-through opacity-50' : 'bg-primary/10 text-primary'}`}>
                                 {p.tripVerificationCode || '------'}
                               </p>
                             </div>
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

      {/* Razorpay Dummy Modal */}
      {showPaymentModal && selectedRideForPayment && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in-up">
          <div className="bg-white w-full max-w-md rounded-2xl overflow-hidden shadow-2xl">
            {/* Razorpay Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 text-white text-center relative">
              <button 
                onClick={() => !paymentProcessing && setShowPaymentModal(false)}
                className="absolute top-4 right-4 text-white/70 hover:text-white"
                disabled={paymentProcessing}
              >
                ✕
              </button>
              <h2 className="text-2xl font-bold tracking-widest mb-1">RAZORPAY</h2>
              <p className="text-blue-100 text-sm">Secure Payment Gateway</p>
            </div>
            
            {/* Payment Details */}
            <div className="p-6">
              <div className="flex justify-between items-center mb-6 pb-6 border-b border-gray-100">
                <div>
                  <p className="text-sm text-gray-500">Pay to Carpool Platform</p>
                  <p className="font-bold text-navy">{selectedRideForPayment.origin} to {selectedRideForPayment.destination}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Amount</p>
                  <p className="text-2xl font-bold text-blue-600">₹{selectedRideForPayment.pricePerSeat}</p>
                </div>
              </div>
              
              {/* Dummy Options */}
              <div className="space-y-3 mb-6">
                <div className="border border-blue-500 bg-blue-50 p-4 rounded-xl flex items-center gap-3 cursor-pointer">
                  <span className="text-2xl">📱</span>
                  <div className="font-bold text-navy">UPI / QR Code</div>
                </div>
                <div className="border border-gray-200 p-4 rounded-xl flex items-center gap-3 cursor-not-allowed opacity-50">
                  <span className="text-2xl">💳</span>
                  <div className="font-bold text-navy">Credit / Debit Card</div>
                </div>
              </div>

              <button
                onClick={async () => {
                  setPaymentProcessing(true);
                  try {
                    const storedUser = JSON.parse(localStorage.getItem('user'));
                    await rideService.processPayment(selectedRideForPayment._id, storedUser.token);
                    setTimeout(() => {
                      toast.success('Payment successful! 🎉');
                      setPaymentProcessing(false);
                      setShowPaymentModal(false);
                      fetchMyTrips();
                    }, 2000);
                  } catch (error) {
                    toast.error(error.message || 'Payment failed');
                    setPaymentProcessing(false);
                  }
                }}
                disabled={paymentProcessing}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg transition-colors flex justify-center items-center gap-2"
              >
                {paymentProcessing ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing Secure Payment...
                  </>
                ) : (
                  `Pay ₹${selectedRideForPayment.pricePerSeat} Now`
                )}
              </button>
              <div className="text-center mt-4 text-xs text-gray-400 font-medium">
                🔒 100% Secure Payments by Razorpay
              </div>
            </div>
          </div>
        </div>
      )}
      </main>
    </div>
  );
};

export default MyTrips;
