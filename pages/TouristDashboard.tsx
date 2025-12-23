
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Booking } from '../types';

const TouristDashboard: React.FC = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    // Mock bookings
    setBookings([
      {
        id: 'b1',
        userId: user!.id,
        destinationId: '1',
        destinationName: 'Santorini, Greece',
        date: '2024-08-15',
        travelers: 2,
        totalPrice: 2400,
        status: 'confirmed'
      },
      {
        id: 'b2',
        userId: user!.id,
        destinationId: '3',
        destinationName: 'Swiss Alps',
        date: '2024-12-20',
        travelers: 1,
        totalPrice: 2200,
        status: 'pending'
      }
    ]);
  }, [user]);

  return (
    <div className="p-6 md:p-12 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-1">Welcome back, {user?.name}!</h1>
          <p className="text-slate-500">Track your bookings and plan your next journey.</p>
        </div>
        <button className="bg-slate-900 text-white px-6 py-2 rounded-xl font-medium">Edit Profile</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Main Feed */}
        <div className="md:col-span-2 space-y-8">
          <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center text-sm">📅</span>
              My Upcoming Trips
            </h2>
            <div className="space-y-4">
              {bookings.map(booking => (
                <div key={booking.id} className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-200 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex flex-col items-center justify-center text-[10px] font-bold">
                      <span className="text-blue-600">{new Date(booking.date).toLocaleString('default', { month: 'short' }).toUpperCase()}</span>
                      <span className="text-lg leading-tight">{new Date(booking.date).getDate()}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{booking.destinationName}</h4>
                      <p className="text-xs text-slate-500">{booking.travelers} Travelers • Total: ${booking.totalPrice}</p>
                    </div>
                  </div>
                  <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                    booking.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {booking.status}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-3xl text-white">
            <h2 className="text-2xl font-bold mb-2">Need Help Planning?</h2>
            <p className="text-blue-100 mb-6">Ask our AI mentor about your next trip to {user?.preferences?.[0] || 'Europe'}.</p>
            <button className="bg-white text-blue-600 px-8 py-3 rounded-xl font-bold shadow-lg hover:bg-slate-50 transition-all">Start Chat</button>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="font-bold mb-6">Travel Preferences</h3>
            <div className="flex flex-wrap gap-2">
              {user?.preferences?.map(pref => (
                <span key={pref} className="px-3 py-1 bg-slate-100 rounded-full text-sm text-slate-600 font-medium">{pref}</span>
              ))}
              <button className="text-blue-600 text-sm font-bold ml-2">+ Add more</button>
            </div>
          </section>

          <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="font-bold mb-6">Notifications</h3>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-sm text-slate-600">Santorini trip confirmed! Check your email for details.</p>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-sm text-slate-600">New package available for Bali. Save 20% today.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TouristDashboard;
