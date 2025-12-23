
import React from 'react';
import { useAuth } from '../context/AuthContext';

const GuideDashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="p-6 md:p-12 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Mentor Portal</h1>
          <p className="text-slate-500">Guide travelers through their next adventure.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm font-bold">Status: Online</p>
            <p className="text-xs text-green-500">Active Requests: 3</p>
          </div>
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="font-bold mb-4">Availability</h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium">Available for Chat</span>
              </label>
              <label className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium">Accepting Trips</span>
              </label>
            </div>
          </div>

          <div className="bg-blue-600 p-6 rounded-3xl text-white">
            <h3 className="font-bold mb-2">Guide Rating</h3>
            <div className="text-4xl font-black">4.95</div>
            <p className="text-blue-200 text-xs mt-1">From 128 reviews</p>
          </div>
        </div>

        <div className="lg:col-span-3 space-y-8">
          <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <h2 className="text-xl font-bold mb-6">Pending Tourist Requests</h2>
            <div className="space-y-4">
              {[1, 2].map(i => (
                <div key={i} className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-4">
                    <img src={`https://picsum.photos/seed/user${i}/100`} className="w-12 h-12 rounded-full border-2 border-white shadow-sm" alt="User" />
                    <div>
                      <h4 className="font-bold">John Doe</h4>
                      <p className="text-xs text-slate-500">Destination: Kyoto, Japan • Aug 10-17</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-xl text-sm font-bold hover:bg-slate-100">Ignore</button>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-blue-700">Accept</button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <h2 className="text-xl font-bold mb-6">Recent Conversations</h2>
            <div className="divide-y divide-slate-100">
              {[1, 2, 3].map(i => (
                <div key={i} className="py-4 flex items-center justify-between hover:bg-slate-50 transition-colors px-4 -mx-4 rounded-xl cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <img src={`https://picsum.photos/seed/chat${i}/100`} className="w-10 h-10 rounded-full" alt="User" />
                      <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">Sarah Miller</h4>
                      <p className="text-xs text-slate-400">"Thanks for the itinerary tips! Can we add..."</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium">10m ago</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default GuideDashboard;
