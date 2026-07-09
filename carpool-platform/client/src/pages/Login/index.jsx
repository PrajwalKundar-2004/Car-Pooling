import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { AuthContext } from '../../context/AuthContext';

const Login = () => {
  const { register: registerForm, handleSubmit, formState: { errors } } = useForm();
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await login(data);
      toast.success('Welcome back! 🚗');
      navigate('/dashboard'); // Go to Dashboard after login
    } catch (error) {
      toast.error(error.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg flex items-center justify-center p-4 relative overflow-hidden font-sans">
      
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-light-cyan/30 blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[40vw] h-[40vw] rounded-full bg-primary/20 blur-[100px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Main Card */}
      <div className="relative z-10 w-[92%] sm:w-full max-w-[400px] bg-brand-card rounded-2xl shadow-xl shadow-primary/10 border border-brand-border overflow-hidden">
        
        {/* Card Header */}
        <div className="px-6 pt-8 pb-4 text-center">
          <div className="mx-auto w-12 h-12 bg-gradient-to-br from-primary to-cyan rounded-xl flex items-center justify-center shadow-lg shadow-primary/30 mb-4 transform -rotate-6">
            <span className="text-2xl text-white">🚗</span>
          </div>
          <h2 className="text-2xl font-extrabold text-navy tracking-tight mb-1">Welcome Back</h2>
          <p className="text-sm text-brand-paragraph">Ready for your next ride?</p>
        </div>

        {/* Form Section */}
        <div className="p-6 pt-2">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            
            <div>
              <label className="block text-xs font-semibold text-brand-text mb-1.5 ml-0.5 uppercase tracking-wide">Email Address</label>
              <input
                type="email"
                {...registerForm('email', { 
                  required: 'Email is required',
                  pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' }
                })}
                className="w-full px-4 py-2.5 bg-brand-bg border border-brand-border text-navy rounded-xl focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all outline-none placeholder-brand-muted text-sm"
                placeholder="you@example.com"
              />
              {errors.email && <p className="text-red-500 text-xs mt-1 ml-1 font-medium">{errors.email.message}</p>}
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5 ml-0.5">
                <label className="block text-xs font-semibold text-brand-text uppercase tracking-wide">Password</label>
                <a href="#" className="text-xs text-secondary hover:text-primary transition-colors font-medium">Forgot?</a>
              </div>
              <input
                type="password"
                {...registerForm('password', { required: 'Password is required' })}
                className="w-full px-4 py-2.5 bg-brand-bg border border-brand-border text-navy rounded-xl focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all outline-none placeholder-brand-muted text-sm"
                placeholder="••••••••"
              />
              {errors.password && <p className="text-red-500 text-xs mt-1 ml-1 font-medium">{errors.password.message}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-6 bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-primary/30 transition-all transform hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0 text-sm tracking-wide"
            >
              {loading ? 'Authenticating...' : 'Sign In'}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-sm text-brand-paragraph">
              Don't have an account?{' '}
              <button 
                onClick={() => navigate('/signup')} 
                className="text-primary font-bold hover:text-secondary transition-colors"
              >
                Sign up
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
