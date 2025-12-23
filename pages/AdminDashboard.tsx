
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const data = [
  { name: 'Jan', bookings: 400, revenue: 2400 },
  { name: 'Feb', bookings: 300, revenue: 1398 },
  { name: 'Mar', bookings: 200, revenue: 9800 },
  { name: 'Apr', bookings: 278, revenue: 3908 },
  { name: 'May', bookings: 189, revenue: 4800 },
  { name: 'Jun', bookings: 239, revenue: 3800 },
  { name: 'Jul', bookings: 349, revenue: 4300 },
];

const AdminDashboard: React.FC = () => {
  return (
    <div className="p-6 md:p-12 max-w-7xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900">Platform Analytics</h1>
        <p className="text-slate-500">Monitor system performance and user growth.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <p className="text-slate-400 text-sm font-bold uppercase mb-1">Total Users</p>
          <p className="text-3xl font-black">12,482</p>
          <p className="text-xs text-green-500 font-bold mt-2">+12% from last month</p>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <p className="text-slate-400 text-sm font-bold uppercase mb-1">Active Guides</p>
          <p className="text-3xl font-black">456</p>
          <p className="text-xs text-slate-400 font-bold mt-2">Currently verified</p>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <p className="text-slate-400 text-sm font-bold uppercase mb-1">Total Revenue</p>
          <p className="text-3xl font-black">$452.8k</p>
          <p className="text-xs text-green-500 font-bold mt-2">+5.4% YoY</p>
        </div>
        <div className="bg-blue-600 p-6 rounded-3xl shadow-xl shadow-blue-100 text-white">
          <p className="text-blue-100 text-sm font-bold uppercase mb-1">Booking Rate</p>
          <p className="text-3xl font-black">68%</p>
          <p className="text-xs text-blue-100 font-bold mt-2">Optimized for conversion</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold mb-6">Monthly Bookings</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip cursor={{fill: '#f8fafc'}} />
                <Bar dataKey="bookings" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold mb-6">Revenue Growth</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip />
                <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={4} dot={{r: 4, fill: '#3b82f6'}} activeDot={{r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <section className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
        <div className="p-8 border-b border-slate-100 flex justify-between items-center">
          <h3 className="text-lg font-bold">Pending Guide Verifications</h3>
          <button className="text-blue-600 text-sm font-bold">Review All</button>
        </div>
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
            <tr>
              <th className="px-8 py-4">Name</th>
              <th className="px-8 py-4">Specialization</th>
              <th className="px-8 py-4">Applied On</th>
              <th className="px-8 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {[1, 2, 3].map(i => (
              <tr key={i}>
                <td className="px-8 py-4 font-bold">Alex Thompson</td>
                <td className="px-8 py-4 text-slate-600">Alpine Adventure</td>
                <td className="px-8 py-4 text-slate-600">May 12, 2024</td>
                <td className="px-8 py-4 text-right space-x-2">
                  <button className="text-red-500 font-bold text-xs hover:underline">Deny</button>
                  <button className="text-green-600 font-bold text-xs hover:underline">Approve</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default AdminDashboard;
