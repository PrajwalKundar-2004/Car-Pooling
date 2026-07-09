import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import toast from 'react-hot-toast';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [secretKey, setSecretKey] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await authService.adminLogin({ email, password, secretKey });
      toast.success('Admin authentication successful 🔒');
      localStorage.setItem('admin_logged_in', 'true');
      navigate('/admin-dashboard');
    } catch (error) {
      toast.error(error.message || 'Unauthorized');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 font-mono">
      <div className="w-full max-w-sm bg-zinc-900 border border-zinc-800 rounded-lg shadow-2xl p-8 relative overflow-hidden">
        {/* Hacker/Admin aesthetic details */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 to-orange-600"></div>
        
        <div className="text-center mb-8">
          <div className="text-red-500 text-4xl mb-4">🛡️</div>
          <h2 className="text-2xl font-bold text-white tracking-widest uppercase">System Admin</h2>
          <p className="text-xs text-zinc-500 mt-2">RESTRICTED ACCESS PORTAL</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-zinc-400 mb-2 uppercase tracking-widest">Admin Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-zinc-950 border border-zinc-700 text-green-500 px-4 py-3 focus:outline-none focus:border-red-500 transition-colors font-mono text-sm"
              placeholder="admin@carpool.com"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-400 mb-2 uppercase tracking-widest">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-zinc-950 border border-zinc-700 text-green-500 px-4 py-3 focus:outline-none focus:border-red-500 transition-colors font-mono text-sm tracking-widest"
              placeholder="••••••••"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-400 mb-2 uppercase tracking-widest">Secret Key</label>
            <input
              type="password"
              value={secretKey}
              onChange={(e) => setSecretKey(e.target.value)}
              required
              className="w-full bg-zinc-950 border border-zinc-700 text-red-500 px-4 py-3 focus:outline-none focus:border-red-500 transition-colors font-mono text-sm tracking-widest"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 transition-colors uppercase tracking-widest text-sm disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : 'Authorize'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
