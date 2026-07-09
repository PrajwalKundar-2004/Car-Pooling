import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Basic UI check to prevent regular users from casually rendering this page
    const isAdmin = localStorage.getItem('admin_logged_in');
    if (!isAdmin) {
      navigate('/admin-secret-portal');
    }
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await authService.adminLogout();
      localStorage.removeItem('admin_logged_in');
      toast.success('Admin logged out securely');
      navigate('/admin-secret-portal');
    } catch (error) {
      toast.error('Logout failed');
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-300 font-mono">
      {/* Admin Navbar */}
      <nav className="bg-zinc-900 border-b border-zinc-800 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          <span className="text-xl font-bold text-white tracking-widest uppercase">Admin Command Center</span>
        </div>
        <button
          onClick={handleLogout}
          className="text-xs font-bold text-zinc-400 hover:text-white bg-zinc-800 hover:bg-red-600 px-4 py-2 rounded transition-colors uppercase tracking-widest border border-zinc-700 hover:border-red-600"
        >
          Terminate Session
        </button>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Stats Widget */}
          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-lg shadow-lg col-span-1">
            <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4">System Status</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-zinc-800">
                <span className="text-sm">Total Users</span>
                <span className="text-lg text-white font-bold">---</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-zinc-800">
                <span className="text-sm">Active Rides</span>
                <span className="text-lg text-white font-bold">---</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Server Health</span>
                <span className="text-green-500 text-sm font-bold">OPTIMAL</span>
              </div>
            </div>
          </div>

          {/* Action Area */}
          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-lg shadow-lg col-span-1 md:col-span-2 flex items-center justify-center border-dashed">
            <p className="text-zinc-600 text-sm">Additional admin controls will be mounted here.</p>
          </div>

        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
