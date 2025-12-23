
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { DESTINATIONS } from '../constants';

const Destinations: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Beach', 'Cultural', 'Adventure', 'Tropical'];

  const filteredDestinations = filter === 'All' 
    ? DESTINATIONS 
    : DESTINATIONS.filter(d => d.category === filter);

  return (
    <div className="py-12 px-6 max-w-7xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Explore Destinations</h1>
        <p className="text-slate-500 text-lg">Find your next favorite spot among our curated list.</p>
      </div>

      <div className="flex flex-wrap gap-4 mb-10">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2 rounded-full font-medium transition-all ${
              filter === cat 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
                : 'bg-white border border-slate-200 text-slate-600 hover:border-blue-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredDestinations.map(dest => (
          <div key={dest.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 flex flex-col">
            <div className="h-72 overflow-hidden relative">
              <img src={dest.image} alt={dest.name} className="w-full h-full object-cover" />
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-4 py-1.5 rounded-full text-sm font-bold">
                {dest.category}
              </div>
            </div>
            <div className="p-8 flex-grow flex flex-col">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-2xl font-bold">{dest.name}</h3>
                <span className="text-amber-500 flex items-center gap-1 font-bold">★ {dest.rating}</span>
              </div>
              <p className="text-slate-400 mb-4 flex items-center gap-1 text-sm">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                {dest.location}
              </p>
              <p className="text-slate-600 line-clamp-2 mb-6 text-sm">{dest.description}</p>
              <div className="mt-auto flex justify-between items-center border-t border-slate-100 pt-6">
                <div>
                  <span className="text-slate-400 text-xs block uppercase tracking-wider font-bold">Starting from</span>
                  <span className="text-2xl font-black text-slate-900">${dest.price}</span>
                </div>
                <Link to={`/book/${dest.id}`} className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-md">
                  Book Trip
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Destinations;
