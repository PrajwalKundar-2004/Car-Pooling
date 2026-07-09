import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import rideService from '../../services/rideService';

const OfferRide = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const storedUser = JSON.parse(localStorage.getItem('user'));
      if (!storedUser || !storedUser.token) throw new Error('Not logged in');

      await rideService.createRide(data, storedUser.token);
      toast.success('Ride created successfully! 🚗');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.message || 'Failed to create ride');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg flex items-center justify-center p-4 relative overflow-hidden font-sans">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-light-cyan/30 blur-[120px] animate-pulse"></div>
      </div>

      <div className="relative z-10 w-full max-w-2xl bg-brand-card rounded-3xl shadow-xl border border-brand-border overflow-hidden my-8">
        <div className="px-8 pt-10 pb-6 text-center border-b border-brand-border">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-cyan to-primary rounded-2xl flex items-center justify-center shadow-lg shadow-cyan/30 mb-4 transform -rotate-3">
            <span className="text-3xl text-white">🚘</span>
          </div>
          <h2 className="text-3xl font-extrabold text-navy tracking-tight mb-2">Offer a Ride</h2>
          <p className="text-brand-paragraph">Share your journey and split the costs.</p>
        </div>

        <div className="p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Origin */}
              <div className="col-span-1">
                <label className="block text-xs font-semibold text-brand-text mb-2 uppercase tracking-wide">Leaving From</label>
                <input
                  type="text"
                  {...register('origin', { required: 'Required' })}
                  className="w-full px-4 py-3 bg-brand-bg border border-brand-border text-navy rounded-xl focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all outline-none placeholder-brand-muted"
                  placeholder="E.g., Bangalore"
                />
                {errors.origin && <p className="text-red-500 text-xs mt-1">{errors.origin.message}</p>}
              </div>

              {/* Destination */}
              <div className="col-span-1">
                <label className="block text-xs font-semibold text-brand-text mb-2 uppercase tracking-wide">Going To</label>
                <input
                  type="text"
                  {...register('destination', { required: 'Required' })}
                  className="w-full px-4 py-3 bg-brand-bg border border-brand-border text-navy rounded-xl focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all outline-none placeholder-brand-muted"
                  placeholder="E.g., Mangalore"
                />
                {errors.destination && <p className="text-red-500 text-xs mt-1">{errors.destination.message}</p>}
              </div>

              {/* Date */}
              <div className="col-span-1">
                <label className="block text-xs font-semibold text-brand-text mb-2 uppercase tracking-wide">Date</label>
                <input
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  {...register('date', { required: 'Required' })}
                  className="w-full px-4 py-3 bg-brand-bg border border-brand-border text-navy rounded-xl focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all outline-none text-sm"
                />
                {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date.message}</p>}
              </div>

              {/* Time */}
              <div className="col-span-1">
                <label className="block text-xs font-semibold text-brand-text mb-2 uppercase tracking-wide">Time</label>
                <input
                  type="time"
                  {...register('time', { required: 'Required' })}
                  className="w-full px-4 py-3 bg-brand-bg border border-brand-border text-navy rounded-xl focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all outline-none text-sm"
                />
                {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time.message}</p>}
              </div>

              {/* Seats */}
              <div className="col-span-1">
                <label className="block text-xs font-semibold text-brand-text mb-2 uppercase tracking-wide">Available Seats</label>
                <input
                  type="number"
                  min="1"
                  max="8"
                  {...register('availableSeats', { required: 'Required', min: 1, max: 8 })}
                  className="w-full px-4 py-3 bg-brand-bg border border-brand-border text-navy rounded-xl focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all outline-none"
                  placeholder="E.g., 3"
                />
                {errors.availableSeats && <p className="text-red-500 text-xs mt-1">{errors.availableSeats.message}</p>}
              </div>

              {/* Price */}
              <div className="col-span-1">
                <label className="block text-xs font-semibold text-brand-text mb-2 uppercase tracking-wide">Price per Seat (₹)</label>
                <input
                  type="number"
                  min="0"
                  {...register('pricePerSeat', { required: 'Required', min: 0 })}
                  className="w-full px-4 py-3 bg-brand-bg border border-brand-border text-navy rounded-xl focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all outline-none"
                  placeholder="E.g., 500"
                />
                {errors.pricePerSeat && <p className="text-red-500 text-xs mt-1">{errors.pricePerSeat.message}</p>}
              </div>
            </div>

            <div className="flex gap-4 pt-6">
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="w-1/3 bg-transparent border border-brand-border text-brand-paragraph hover:bg-brand-bg font-bold py-3.5 px-4 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="w-2/3 bg-gradient-to-r from-cyan to-primary hover:from-primary hover:to-cyan text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-primary/30 transition-all transform hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0 text-lg tracking-wide"
              >
                {loading ? 'Publishing...' : 'Publish Ride'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default OfferRide;
