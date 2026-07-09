import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import supportService from '../../services/supportService';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('home'); // 'home' or 'support'
  const [tickets, setTickets] = useState([]);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    let intervalId;
    if (activeTab === 'support') {
      fetchTickets(); // Initial fetch
      intervalId = setInterval(() => {
        fetchTickets();
      }, 5000); // Poll every 5 seconds for real-time updates
    }
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [activeTab]);

  const fetchTickets = async () => {
    try {
      const storedUser = JSON.parse(localStorage.getItem('user'));
      if (storedUser && storedUser.token) {
        const data = await supportService.getMyTickets(storedUser.token);
        setTickets(data);
      }
    } catch (error) {
      console.error('Failed to load support tickets', error);
      toast.error('Failed to load your tickets from the server.');
    }
  };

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

  const handleCreateTicket = async (e) => {
    e.preventDefault();
    if (!subject || !message) {
      return toast.error('Subject and message are required');
    }
    try {
      setLoading(true);
      const storedUser = JSON.parse(localStorage.getItem('user'));
      await supportService.createTicket({ subject, message }, storedUser.token);
      toast.success('Support ticket submitted! Check your email.');
      setSubject('');
      setMessage('');
      fetchTickets();
    } catch (error) {
      toast.error(error.message || 'Failed to submit ticket');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg font-sans pb-16">
      {/* Navigation Bar */}
      <nav className="bg-brand-card/80 backdrop-blur-md border-b border-brand-border sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo area */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-brand-cyan rounded-xl flex items-center justify-center text-white shadow-lg transform transition-transform hover:scale-105">
                <span className="text-xl">🚗</span>
              </div>
              <span className="text-2xl font-extrabold text-navy tracking-tight hidden sm:block">Carpool</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              <div className="flex flex-col text-right">
                <span className="text-sm font-bold text-navy">Hey, {user?.name || 'User'} 👋</span>
                {user?.isVerified ? (
                  <span className="text-xs text-primary font-bold">✔ Verified Driver</span>
                ) : (
                  <span className="text-xs text-brand-muted">Passenger</span>
                )}
              </div>
              <button
                onClick={() => setActiveTab('home')}
                className={`text-sm font-bold transition-all ${activeTab === 'home' ? 'text-primary' : 'text-brand-paragraph hover:text-navy'}`}
              >
                Dashboard
              </button>
              <button
                onClick={() => navigate('/my-trips')}
                className="text-sm font-bold text-brand-paragraph hover:text-navy transition-all"
              >
                My Trips
              </button>
              <button
                onClick={() => setActiveTab('support')}
                className={`text-sm font-bold transition-all ${activeTab === 'support' ? 'text-primary' : 'text-brand-paragraph hover:text-navy'}`}
              >
                Support
              </button>
              <div className="h-6 w-px bg-brand-border mx-2"></div>
              <button
                onClick={handleLogout}
                className="text-sm font-bold text-white bg-navy hover:bg-primary px-5 py-2 rounded-xl transition-all shadow-md"
              >
                Log Out
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center gap-4">
              <div className="text-right">
                <span className="text-sm font-bold text-navy truncate max-w-[100px] block">Hi, {user?.name || 'User'}</span>
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-navy hover:text-primary focus:outline-none p-2 bg-brand-bg rounded-xl border border-brand-border"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${isMobileMenuOpen ? 'max-h-80 border-t border-brand-border' : 'max-h-0'}`}>
          <div className="bg-white px-4 py-4 space-y-2 shadow-inner">
            <button
              onClick={() => { setActiveTab('home'); setIsMobileMenuOpen(false); }}
              className={`block w-full text-left px-4 py-3 rounded-xl text-base font-bold ${
                activeTab === 'home' ? 'bg-primary/10 text-primary' : 'text-brand-paragraph'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => { navigate('/my-trips'); setIsMobileMenuOpen(false); }}
              className="block w-full text-left px-4 py-3 rounded-xl text-base font-bold text-brand-paragraph"
            >
              My Trips
            </button>
            <button
              onClick={() => { setActiveTab('support'); setIsMobileMenuOpen(false); }}
              className={`block w-full text-left px-4 py-3 rounded-xl text-base font-bold ${
                activeTab === 'support' ? 'bg-primary/10 text-primary' : 'text-brand-paragraph'
              }`}
            >
              Support
            </button>
            <button
              onClick={handleLogout}
              className="block w-full text-left px-4 py-3 mt-2 rounded-xl text-base font-bold text-white bg-navy"
            >
              Log Out
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-5xl mx-auto px-4 py-10 sm:py-16 animate-fade-in-up">
        {activeTab === 'home' ? (
          <>
            <div className="text-center mb-16 relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10"></div>
              <h1 className="text-5xl sm:text-6xl font-extrabold text-navy mb-6 tracking-tight">
                Where to next?
              </h1>
              <p className="text-xl text-brand-paragraph max-w-2xl mx-auto">
                Join our community of verified drivers and passengers. Save money, reduce emissions, and meet great people.
              </p>
            </div>

            {/* Action Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4 sm:px-0 relative z-10">
              
              {/* Find a Ride Card */}
              <div 
                onClick={() => navigate('/find-ride')}
                className="group bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-10 border border-white/60 shadow-xl shadow-brand-border/40 hover:shadow-2xl hover:shadow-primary/30 hover:border-primary/40 transition-all duration-500 transform hover:-translate-y-3 cursor-pointer flex flex-col items-center text-center overflow-hidden relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-brand-cyan transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-out"></div>
                <div className="w-28 h-28 bg-brand-bg rounded-[2rem] flex items-center justify-center mb-8 group-hover:bg-primary/10 transition-colors duration-500 shadow-inner relative z-10">
                  <span className="text-6xl transform group-hover:scale-125 group-hover:-rotate-12 transition-all duration-500 drop-shadow-md">🔍</span>
                </div>
                <h2 className="text-3xl font-extrabold text-navy mb-4 relative z-10 group-hover:text-primary transition-colors">Find a Ride</h2>
                <p className="text-brand-paragraph mb-10 text-lg leading-relaxed relative z-10">
                  Looking for a trip? Search for drivers heading your way and book a seat instantly.
                </p>
                <div className="mt-auto w-full bg-gradient-to-r from-primary to-cyan text-white font-bold py-4 px-6 rounded-2xl shadow-lg shadow-primary/30 group-hover:shadow-primary/50 transition-all text-lg flex items-center justify-center gap-3 transform group-hover:scale-105 relative z-10">
                  <span>Search Rides</span>
                  <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
                </div>
              </div>

              {/* Offer a Ride Card */}
              <div 
                onClick={handleOfferRide}
                className="group bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-10 border border-white/60 shadow-xl shadow-brand-border/40 hover:shadow-2xl hover:shadow-brand-cyan/30 hover:border-brand-cyan/40 transition-all duration-500 transform hover:-translate-y-3 cursor-pointer flex flex-col items-center text-center overflow-hidden relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-brand-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand-cyan to-primary transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-out"></div>
                <div className="w-28 h-28 bg-brand-bg rounded-[2rem] flex items-center justify-center mb-8 group-hover:bg-brand-cyan/10 transition-colors duration-500 shadow-inner relative z-10">
                  <span className="text-6xl transform group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 drop-shadow-md">🚘</span>
                </div>
                <h2 className="text-3xl font-extrabold text-navy mb-4 relative z-10 group-hover:text-brand-cyan transition-colors">Offer a Ride</h2>
                <p className="text-brand-paragraph mb-10 text-lg leading-relaxed relative z-10">
                  Driving somewhere? Post your empty seats and split the cost with passengers.
                </p>
                <div className="mt-auto w-full bg-gradient-to-r from-brand-cyan to-primary text-white font-bold py-4 px-6 rounded-2xl shadow-lg shadow-brand-cyan/30 group-hover:shadow-brand-cyan/50 transition-all text-lg flex items-center justify-center gap-3 transform group-hover:scale-105 relative z-10">
                  <span>Create a Trip</span>
                  <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
                </div>
              </div>

            </div>
          </>
        ) : (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h1 className="text-4xl font-extrabold text-navy tracking-tight mb-3">Support Center</h1>
              <p className="text-brand-paragraph">Need help? Submit a ticket and our admin team will reach out to you.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Create Ticket Form */}
              <div className="md:col-span-1 bg-white rounded-3xl p-6 border border-brand-border shadow-lg h-fit">
                <h2 className="text-xl font-bold text-navy mb-6 flex items-center gap-2">
                  <span>📝</span> New Ticket
                </h2>
                <form onSubmit={handleCreateTicket} className="flex flex-col gap-4">
                  <div>
                    <label className="block text-xs font-bold text-brand-paragraph uppercase tracking-wider mb-2">Subject</label>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full bg-brand-bg border border-brand-border rounded-xl px-4 py-3 text-navy font-semibold focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                      placeholder="e.g. Payment Issue"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-brand-paragraph uppercase tracking-wider mb-2">Message</label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-brand-bg border border-brand-border rounded-xl px-4 py-3 text-navy font-semibold focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow min-h-[120px] resize-y"
                      placeholder="Describe your issue..."
                      required
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-primary hover:bg-secondary text-white font-bold py-3 rounded-xl shadow-md transition-colors disabled:opacity-50 mt-2"
                  >
                    {loading ? 'Sending...' : 'Send to Support'}
                  </button>
                </form>
              </div>

              {/* Tickets List */}
              <div className="md:col-span-2 flex flex-col gap-4">
                <div className="flex justify-between items-center mb-2">
                  <h2 className="text-xl font-bold text-navy flex items-center gap-2">
                    <span>📥</span> My Tickets
                  </h2>
                  <button 
                    onClick={fetchTickets}
                    className="text-xs font-bold text-primary hover:text-secondary underline cursor-pointer"
                  >
                    Refresh Status
                  </button>
                </div>
                {tickets.length === 0 ? (
                  <div className="bg-brand-bg rounded-3xl p-10 text-center border border-brand-border border-dashed">
                    <span className="text-4xl opacity-50 block mb-4">📭</span>
                    <p className="text-brand-paragraph font-medium">You haven't submitted any support tickets yet.</p>
                  </div>
                ) : (
                  tickets.map((ticket) => (
                    <div key={ticket._id} className="bg-white rounded-2xl p-6 border border-brand-border shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-lg font-bold text-navy">{ticket.subject}</h3>
                          <p className="text-xs text-brand-muted mt-1">{new Date(ticket.createdAt).toLocaleString()}</p>
                        </div>
                        <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                          ticket.status === 'Open' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                        }`}>
                          {ticket.status}
                        </span>
                      </div>
                      
                      <div className="bg-brand-bg rounded-xl p-4 mb-4 border border-brand-border/30">
                        <p className="text-xs text-brand-paragraph font-bold uppercase tracking-wider mb-2">You wrote:</p>
                        <p className="text-sm text-navy whitespace-pre-wrap">{ticket.message}</p>
                      </div>

                      {ticket.adminReply ? (
                        <div className="bg-brand-bg/50 border-l-4 border-brand-cyan rounded-r-xl p-4 mt-2">
                          <p className="text-xs text-secondary font-bold uppercase tracking-wider mb-2 flex items-center gap-1">
                            <span className="text-green-500">✔</span> Admin Reply:
                          </p>
                          <p className="text-sm text-navy font-semibold whitespace-pre-wrap leading-relaxed">{ticket.adminReply}</p>
                        </div>
                      ) : (
                        <p className="text-xs text-brand-muted italic mt-2 animate-pulse">Waiting for admin response...</p>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
