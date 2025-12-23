
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 glass-morphism py-4 px-6 border-b border-slate-200">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
          <span className="bg-blue-600 text-white w-10 h-10 flex items-center justify-center rounded-xl">W</span>
          WanderLust
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-slate-600 hover:text-blue-600 transition-colors">Home</Link>
          <Link to="/destinations" className="text-slate-600 hover:text-blue-600 transition-colors">Destinations</Link>
          {user && (
            <Link to="/dashboard" className="text-slate-600 hover:text-blue-600 transition-colors">Dashboard</Link>
          )}

          {user ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-slate-100 rounded-full px-3 py-1">
                <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full border border-white" />
                <span className="text-sm font-medium text-slate-700">{user.name}</span>
              </div>
              <button
                onClick={handleLogout}
                className="text-sm text-slate-500 hover:text-red-500 transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="bg-blue-600 text-white px-6 py-2 rounded-full font-medium hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
            >
              Sign In
            </Link>
          )}
        </div>

        {/* Mobile menu button */}
        <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-slate-200 p-6 flex flex-col gap-4 shadow-xl">
          <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/destinations" onClick={() => setIsOpen(false)}>Destinations</Link>
          {user && <Link to="/dashboard" onClick={() => setIsOpen(false)}>Dashboard</Link>}
          {!user ? (
            <Link to="/login" className="bg-blue-600 text-white text-center py-2 rounded" onClick={() => setIsOpen(false)}>Sign In</Link>
          ) : (
            <button onClick={handleLogout} className="text-left text-red-500">Logout</button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
