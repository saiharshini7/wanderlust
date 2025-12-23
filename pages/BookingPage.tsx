
import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { DESTINATIONS } from '../constants';

const BookingPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dest = DESTINATIONS.find(d => d.id === id);
  
  const [travelers, setTravelers] = useState(1);
  const [date, setDate] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!dest) return <div className="p-20 text-center">Destination not found</div>;

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate API delay
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="max-w-xl mx-auto py-20 px-6 text-center">
        <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 text-4xl">✓</div>
        <h1 className="text-4xl font-bold mb-4">Trip Confirmed!</h1>
        <p className="text-slate-500 mb-10 text-lg">Pack your bags! Your journey to {dest.name} is all set. You'll receive an itinerary in your dashboard shortly.</p>
        <div className="flex flex-col gap-4">
          <Link to="/dashboard" className="bg-blue-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-100">Go to My Dashboard</Link>
          <Link to="/" className="text-slate-500 hover:text-blue-600 transition-colors">Return to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <Link to="/destinations" className="text-slate-400 hover:text-blue-600 transition-colors flex items-center gap-1 mb-6 text-sm">
            ← Back to explore
          </Link>
          <h1 className="text-4xl font-bold text-slate-900 mb-8">Confirm Your Journey</h1>
          
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 mb-8">
            <div className="flex gap-6 mb-8">
              <img src={dest.image} className="w-32 h-32 rounded-2xl object-cover" alt={dest.name} />
              <div>
                <h3 className="text-2xl font-bold">{dest.name}</h3>
                <p className="text-slate-500 mb-2">{dest.location}</p>
                <div className="flex items-center gap-2">
                  <span className="text-amber-500">★★★★★</span>
                  <span className="text-sm font-medium text-slate-400">4.9 Review Score</span>
                </div>
              </div>
            </div>

            <form onSubmit={handleBooking} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Select Date</label>
                <input 
                  type="date" 
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Number of Travelers</label>
                <input 
                  type="number" 
                  min="1" 
                  max="10" 
                  value={travelers}
                  onChange={(e) => setTravelers(Number(e.target.value))}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" 
                />
              </div>
              <div className="md:col-span-2 space-y-2 pt-4">
                <label className="text-sm font-bold text-slate-700">Special Requests</label>
                <textarea 
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none h-32" 
                  placeholder="e.g. dietary requirements, wheelchair access..."
                ></textarea>
              </div>
              <button 
                type="submit"
                disabled={isProcessing}
                className="md:col-span-2 bg-blue-600 text-white py-5 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 flex items-center justify-center gap-3 disabled:bg-blue-400"
              >
                {isProcessing ? 'Processing Secure Payment...' : `Complete Booking - $${dest.price * travelers}`}
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-28 bg-slate-900 text-white p-8 rounded-3xl shadow-xl">
            <h3 className="text-xl font-bold mb-6">Price Summary</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-slate-400">
                <span>Base Price (${dest.price} × {travelers})</span>
                <span>${dest.price * travelers}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Platform Fee</span>
                <span>$25.00</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Taxes</span>
                <span>$12.50</span>
              </div>
              <div className="pt-4 border-t border-slate-800 flex justify-between items-center">
                <span className="text-lg font-bold">Total Payable</span>
                <span className="text-2xl font-black text-blue-400">${dest.price * travelers + 37.5}</span>
              </div>
            </div>
            <div className="p-4 bg-slate-800 rounded-2xl flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600/20 text-blue-400 rounded-full flex items-center justify-center font-bold text-lg leading-none">🛡</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Your payment is encrypted and protected by WanderLust Secure Protocol.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
