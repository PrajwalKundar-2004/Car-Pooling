import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import supportService from '../../services/supportService';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [tickets, setTickets] = useState([]);
  const [users, setUsers] = useState([]);
  const [replyMessages, setReplyMessages] = useState({});
  const [replyLoading, setReplyLoading] = useState({});

  useEffect(() => {
    const isAdmin = localStorage.getItem('admin_logged_in');
    if (!isAdmin) {
      navigate('/admin-secret-portal');
    } else if (activeTab === 'support') {
      fetchTickets();
    } else if (activeTab === 'users') {
      fetchUsers();
    }
  }, [navigate, activeTab]);

  const fetchTickets = async () => {
    try {
      const adminToken = localStorage.getItem('admin_token') || (localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user'))?.token : '');
      const data = await supportService.getAllTickets(adminToken);
      setTickets(data);
    } catch (error) {
      toast.error('Failed to load tickets');
    }
  };

  const fetchUsers = async () => {
    try {
      const adminToken = localStorage.getItem('admin_token') || (localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user'))?.token : '');
      const data = await authService.getAllUsers(adminToken);
      setUsers(data);
    } catch (error) {
      toast.error('Failed to load users');
    }
  };

  const handleLogout = async () => {
    try {
      await authService.adminLogout();
      localStorage.removeItem('admin_logged_in');
      localStorage.removeItem('admin_token');
      toast.success('Admin logged out securely');
      navigate('/admin-secret-portal');
    } catch (error) {
      toast.error('Logout failed');
    }
  };

  const handleReply = async (ticketId) => {
    const replyMessage = replyMessages[ticketId];
    if (!replyMessage) return toast.error('Reply message cannot be empty');
    
    setReplyLoading({ ...replyLoading, [ticketId]: true });
    try {
      const adminToken = localStorage.getItem('admin_token') || (localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user'))?.token : '');
      await supportService.replyToTicket(ticketId, replyMessage, adminToken);
      toast.success('Reply sent successfully!');
      
      setTickets(tickets.map(t => 
        t._id === ticketId ? { ...t, status: 'Closed', adminReply: replyMessage } : t
      ));
      setReplyMessages({ ...replyMessages, [ticketId]: '' });
    } catch (error) {
      toast.error(error.message || 'Failed to send reply');
    } finally {
      setReplyLoading({ ...replyLoading, [ticketId]: false });
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg font-sans pb-16">
      
      {/* Vibrant Responsive Admin Navbar */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-brand-border sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Logo area */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-white shadow-lg transform transition-transform hover:scale-110">
                <span className="text-2xl">👑</span>
              </div>
              <div>
                <span className="text-2xl font-extrabold text-navy tracking-tight hidden sm:block bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">Admin Portal</span>
                <span className="text-2xl font-extrabold text-navy tracking-tight sm:hidden bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">Admin</span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-2">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-sm ${
                  activeTab === 'dashboard' ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-purple-500/30' : 'bg-white text-brand-paragraph hover:text-indigo-600 border border-brand-border hover:border-indigo-200'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab('support')}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-sm ${
                  activeTab === 'support' ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-purple-500/30' : 'bg-white text-brand-paragraph hover:text-indigo-600 border border-brand-border hover:border-indigo-200'
                }`}
              >
                Support Tickets
              </button>
              <button
                onClick={() => setActiveTab('users')}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-sm ${
                  activeTab === 'users' ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-purple-500/30' : 'bg-white text-brand-paragraph hover:text-indigo-600 border border-brand-border hover:border-indigo-200'
                }`}
              >
                Users Log
              </button>
              <div className="h-8 w-px bg-brand-border mx-2"></div>
              <button
                onClick={handleLogout}
                className="ml-2 text-sm font-bold text-red-500 bg-red-50 hover:bg-red-500 hover:text-white px-5 py-2.5 rounded-xl transition-all shadow-sm"
              >
                Logout
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-navy hover:text-indigo-600 focus:outline-none p-2 bg-brand-bg rounded-xl border border-brand-border"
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
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${isMobileMenuOpen ? 'max-h-60 border-t border-brand-border' : 'max-h-0'}`}>
          <div className="bg-white px-4 py-4 space-y-2 shadow-inner">
            <button
              onClick={() => { setActiveTab('dashboard'); setIsMobileMenuOpen(false); }}
              className={`block w-full text-left px-4 py-3 rounded-xl text-base font-bold ${
                activeTab === 'dashboard' ? 'bg-indigo-50 text-indigo-700' : 'text-brand-paragraph'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => { setActiveTab('support'); setIsMobileMenuOpen(false); }}
              className={`block w-full text-left px-4 py-3 rounded-xl text-base font-bold ${
                activeTab === 'support' ? 'bg-indigo-50 text-indigo-700' : 'text-brand-paragraph'
              }`}
            >
              Support Tickets
            </button>
            <button
              onClick={() => { setActiveTab('users'); setIsMobileMenuOpen(false); }}
              className={`block w-full text-left px-4 py-3 rounded-xl text-base font-bold ${
                activeTab === 'users' ? 'bg-indigo-50 text-indigo-700' : 'text-brand-paragraph'
              }`}
            >
              Users Log
            </button>
            <button
              onClick={handleLogout}
              className="block w-full text-left px-4 py-3 mt-2 rounded-xl text-base font-bold text-red-500 bg-red-50"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {activeTab === 'dashboard' ? (
          <div className="animate-fade-in-up">
            <div className="text-center mb-12">
              <h1 className="text-4xl sm:text-5xl font-extrabold text-navy tracking-tight mb-4">
                Welcome back, Admin! 👋
              </h1>
              <p className="text-lg text-brand-paragraph">
                Manage your platform, users, and tickets from this unified command center.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Stats Widget */}
              <div className="group bg-white rounded-3xl p-8 border border-brand-border shadow-xl hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-300 transform hover:-translate-y-2 col-span-1 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-sm group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300 relative z-10">
                  📈
                </div>
                <h3 className="text-lg font-bold text-navy mb-6 relative z-10">System Health</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-brand-border">
                    <span className="text-brand-paragraph font-medium">Server Status</span>
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase tracking-wide">Online</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-brand-paragraph font-medium">Database</span>
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase tracking-wide">Connected</span>
                  </div>
                </div>
              </div>

              {/* Action Area */}
              <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-3xl p-8 shadow-2xl col-span-1 md:col-span-2 flex flex-col justify-center text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-black opacity-10 rounded-full blur-3xl"></div>
                
                <h2 className="text-3xl font-extrabold mb-4 relative z-10">You have unresolved tickets!</h2>
                <p className="text-indigo-100 text-lg mb-8 relative z-10 max-w-md">
                  Users are waiting for your response. Switch to the Support Tickets tab to reply to them directly.
                </p>
                <button 
                  onClick={() => setActiveTab('support')}
                  className="bg-white text-indigo-600 font-bold py-3 px-8 rounded-xl w-fit hover:scale-105 transition-transform shadow-lg relative z-10"
                >
                  View Tickets Now →
                </button>
              </div>
            </div>
          </div>
        ) : activeTab === 'users' ? (
          <div className="animate-fade-in-up max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-extrabold text-navy tracking-tight">Users Log</h2>
                <p className="text-brand-paragraph mt-2">View all registered users on the platform.</p>
              </div>
              <div className="bg-indigo-100 text-indigo-700 font-bold px-4 py-2 rounded-xl shadow-sm">
                {users.length} Total Users
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-xl border border-brand-border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-brand-bg border-b border-brand-border text-xs font-bold text-brand-paragraph uppercase tracking-wider">
                      <th className="px-6 py-5">User</th>
                      <th className="px-6 py-5">Email</th>
                      <th className="px-6 py-5">Role Status</th>
                      <th className="px-6 py-5">Joined Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-border">
                    {users.map(u => (
                      <tr key={u._id} className="hover:bg-indigo-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center text-white font-bold shadow-md">
                              {u.name?.charAt(0) || 'U'}
                            </div>
                            <span className="font-bold text-navy text-base">{u.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 font-medium text-brand-paragraph">{u.email}</td>
                        <td className="px-6 py-4">
                          {u.isVerified ? (
                            <span className="bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide shadow-sm border border-green-200">Verified Driver</span>
                          ) : (
                            <span className="bg-brand-bg text-brand-paragraph px-4 py-1.5 rounded-full text-xs font-bold tracking-wide shadow-sm border border-brand-border">Passenger</span>
                          )}
                        </td>
                        <td className="px-6 py-4 font-medium text-brand-paragraph">
                          {new Date(u.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                        </td>
                      </tr>
                    ))}
                    {users.length === 0 && (
                      <tr>
                        <td colSpan="4" className="px-6 py-12 text-center text-brand-paragraph font-medium">
                          No users found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : (
          <div className="animate-fade-in-up max-w-5xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-extrabold text-navy tracking-tight">Support Inbox</h2>
                <p className="text-brand-paragraph mt-2">Manage and reply to customer inquiries.</p>
              </div>
              <div className="bg-indigo-100 text-indigo-700 font-bold px-4 py-2 rounded-xl">
                {tickets.filter(t => t.status === 'Open').length} Open Tickets
              </div>
            </div>

            {tickets.length === 0 ? (
              <div className="bg-white rounded-3xl p-16 text-center border border-brand-border border-dashed shadow-sm">
                <span className="text-6xl mb-4 block">🎉</span>
                <h3 className="text-xl font-bold text-navy mb-2">Inbox Zero!</h3>
                <p className="text-brand-paragraph">There are no support tickets right now.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {tickets.map(ticket => (
                  <div key={ticket._id} className="bg-white border border-brand-border rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-300 transform hover:-translate-y-1">
                    
                    <div className="flex flex-col sm:flex-row justify-between items-start mb-6 gap-4 border-b border-brand-border pb-6">
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="w-12 h-12 bg-brand-bg rounded-full flex items-center justify-center text-lg font-bold text-indigo-600 border border-indigo-100 shrink-0">
                          {ticket.user?.name?.charAt(0) || 'U'}
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-xl font-extrabold text-navy break-words break-all sm:break-normal">{ticket.subject}</h3>
                          <p className="text-sm text-brand-paragraph font-medium mt-1 break-words break-all sm:break-normal">
                            {ticket.user?.name} &lt;{ticket.user?.email}&gt; • {new Date(ticket.createdAt).toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <span className={`text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wide shadow-sm ${
                        ticket.status === 'Open' ? 'bg-yellow-100 text-yellow-700 border border-yellow-200' : 'bg-green-100 text-green-700 border border-green-200'
                      }`}>
                        {ticket.status}
                      </span>
                    </div>
                    
                    <div className="bg-brand-bg rounded-2xl p-6 mb-6 border border-brand-border/50">
                      <p className="text-xs font-bold text-brand-paragraph uppercase tracking-wider mb-3 flex items-center gap-2">
                        <span>💬</span> Customer Message
                      </p>
                      <p className="text-base text-navy whitespace-pre-wrap font-medium">{ticket.message}</p>
                    </div>

                    {ticket.status === 'Open' ? (
                      <div className="bg-indigo-50 rounded-2xl p-6 border border-indigo-100">
                        <label className="block text-xs font-bold text-indigo-600 uppercase tracking-wider mb-3">
                          Write a Reply
                        </label>
                        <textarea
                          value={replyMessages[ticket._id] || ''}
                          onChange={(e) => setReplyMessages({ ...replyMessages, [ticket._id]: e.target.value })}
                          className="w-full bg-white border border-indigo-200 rounded-xl p-4 text-navy font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-shadow min-h-[120px] resize-y"
                          placeholder="Type your response... (An email will be sent automatically to the customer)"
                        ></textarea>
                        <button
                          onClick={() => handleReply(ticket._id)}
                          disabled={replyLoading[ticket._id]}
                          className="mt-4 w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl transition-colors shadow-md disabled:opacity-50 flex justify-center items-center gap-2"
                        >
                          {replyLoading[ticket._id] ? 'Sending Reply...' : 'Send Reply & Close Ticket'}
                        </button>
                      </div>
                    ) : (
                      <div className="bg-green-50 rounded-2xl p-6 border border-green-100">
                        <p className="text-xs font-bold text-green-600 uppercase tracking-wider mb-3 flex items-center gap-2">
                          <span>✔</span> Admin Reply Sent
                        </p>
                        <p className="text-base text-navy whitespace-pre-wrap font-medium">{ticket.adminReply}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
