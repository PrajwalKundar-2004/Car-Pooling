import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { AuthContext } from '../../context/AuthContext';
import userService from '../../services/userService';

const DriverVerification = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { user, login } = useContext(AuthContext); // we might need to update user context
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const storedUser = JSON.parse(localStorage.getItem('user'));
      if (!storedUser || !storedUser.token) throw new Error('Not logged in');

      const response = await userService.verifyDriver(data, storedUser.token);
      
      // Update local storage user with isVerified = true
      const updatedUser = { ...storedUser, isVerified: true };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      // Force context to update by using a re-login hack or just letting them navigate
      // Since AuthContext doesn't have a strict update method, we can just navigate.
      // A full page reload is a dirty trick but ensures the context picks up the new localStorage.
      
      toast.success('Successfully verified! You can now offer rides. 🚘');
      
      setTimeout(() => {
        window.location.href = '/offer-ride';
      }, 1000);

    } catch (error) {
      toast.error(error.message || 'Verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg flex items-center justify-center p-4 relative overflow-hidden font-sans">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-cyan/20 blur-[120px] animate-pulse"></div>
      </div>

      <div className="relative z-10 w-full max-w-lg bg-brand-card rounded-2xl shadow-xl border border-brand-border overflow-hidden">
        <div className="px-6 pt-8 pb-4 text-center border-b border-brand-border">
          <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
            <span className="text-3xl">🪪</span>
          </div>
          <h2 className="text-2xl font-extrabold text-navy mb-2">Driver Verification</h2>
          {user?.isVerified ? (
            <div className="mt-2 inline-flex items-center gap-1 bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-sm font-bold border border-green-200">
              ✔ Verified Driver
            </div>
          ) : (
            <p className="text-brand-paragraph text-sm px-4">
              Safety first! Please provide your driving credentials before posting a ride.
            </p>
          )}
        </div>

        <div className="p-6">
          {user?.isVerified ? (
            <div className="text-center py-8">
              <p className="text-navy font-semibold mb-6">You have successfully verified your driver profile.</p>
              <button
                onClick={() => navigate('/offer-ride')}
                className="bg-gradient-to-r from-primary to-cyan hover:from-cyan hover:to-primary text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-primary/30 transition-all text-sm tracking-wide"
              >
                Go to Offer a Ride
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div>
                <label className="block text-xs font-semibold text-brand-text mb-1.5 ml-0.5 uppercase tracking-wide">Driving License Number</label>
                <input
                  type="text"
                  {...register('drivingLicense', { required: 'Required' })}
                  className="w-full px-4 py-3 bg-brand-bg border border-brand-border text-navy rounded-xl focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all outline-none placeholder-brand-muted text-sm"
                  placeholder="KA0120230001234"
                />
                {errors.drivingLicense && <p className="text-red-500 text-xs mt-1">{errors.drivingLicense.message}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-brand-text mb-1.5 ml-0.5 uppercase tracking-wide">Car Model</label>
                  <input
                    type="text"
                    {...register('carModel', { required: 'Required' })}
                    className="w-full px-4 py-3 bg-brand-bg border border-brand-border text-navy rounded-xl focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all outline-none placeholder-brand-muted text-sm"
                    placeholder="Toyota Swift"
                  />
                  {errors.carModel && <p className="text-red-500 text-xs mt-1">{errors.carModel.message}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-brand-text mb-1.5 ml-0.5 uppercase tracking-wide">Plate Number</label>
                  <input
                    type="text"
                    {...register('carRegistrationNumber', { required: 'Required' })}
                    className="w-full px-4 py-3 bg-brand-bg border border-brand-border text-navy rounded-xl focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all outline-none placeholder-brand-muted text-sm uppercase"
                    placeholder="KA19AB1234"
                  />
                  {errors.carRegistrationNumber && <p className="text-red-500 text-xs mt-1">{errors.carRegistrationNumber.message}</p>}
                </div>
              </div>

              <div className="bg-light-cyan/10 p-4 rounded-xl border border-light-cyan/30 text-sm text-navy">
                <span className="font-bold">Privacy Note:</span> Your details are securely encrypted and only used for community safety.
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => navigate('/dashboard')}
                  className="w-1/3 bg-transparent border border-brand-border text-brand-paragraph hover:bg-brand-bg font-bold py-3 px-4 rounded-xl transition-colors text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-2/3 bg-gradient-to-r from-primary to-cyan hover:from-cyan hover:to-primary text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-primary/30 transition-all disabled:opacity-70 text-sm tracking-wide"
                >
                  {loading ? 'Verifying...' : 'Verify & Continue'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default DriverVerification;
