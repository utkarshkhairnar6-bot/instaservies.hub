import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { admin, logout } = useAuth();
  const location = useLocation();

  const isAdminRoute = location.pathname.startsWith('/admin');

  // Hardcode dummy current balance profile like in SS
  const balance = "₹0.01";

  const publicLinks = [
    { name: 'New Order', path: '/' },
    { name: 'Child Panels', path: '/child-panels' },
    { name: 'Orders', path: '/track' },
    { name: 'Refill History', path: '/refill' },
    { name: 'Services', path: '/services' },
    { name: 'Deposit', path: '/deposit' },
    { name: 'Tickets', path: '/tickets' },
    { name: 'API', path: '/api-docs' },
    { name: 'Refer & Earn', path: '/refer' },
    { name: 'IG Tools', path: '/tools' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-primary text-white shadow-md border-b border-blue-600">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 flex flex-wrap lg:flex-nowrap items-center justify-between min-h-[64px]">
        {/* Logo Section */}
        <div className="flex items-center mr-8 py-2">
          <Link to={isAdminRoute && admin ? "/admin/dashboard" : "/"} className="flex flex-shrink-0 items-center gap-2">
            <div className="flex flex-col">
              <span className="font-extrabold text-2xl tracking-tight text-white leading-none">instaservices.hub</span>
            </div>
          </Link>
        </div>

        {/* Links Section */}
        {!isAdminRoute ? (
          <div className="hidden lg:flex flex-grow items-center gap-1 overflow-x-auto no-scrollbar">
            {publicLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className={`text-[13px] font-semibold px-3 py-2 rounded-md whitespace-nowrap transition-colors ${
                  location.pathname === link.path 
                  ? 'text-white' 
                  : 'text-blue-100 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        ) : (
          <div className="hidden lg:flex flex-grow items-center gap-4 pl-4">
            {admin && (
              <>
                <Link to="/admin/dashboard" className="text-[13px] font-semibold text-blue-100 hover:text-white">Dashboard</Link>
                <Link to="/admin/orders" className="text-[13px] font-semibold text-blue-100 hover:text-white">Order Management</Link>
                <Link to="/admin/settings" className="text-[13px] font-semibold text-blue-100 hover:text-white">Settings</Link>
              </>
            )}
          </div>
        )}

        {/* Right Section (Balance & Profile) */}
        {!isAdminRoute ? (
          <div className="flex items-center gap-4 py-2 ml-auto">
            <div className="bg-[#8bc34a] text-white px-3 py-1 rounded text-sm font-bold shadow-sm whitespace-nowrap">
              {balance}
            </div>
            <div className="relative flex items-center cursor-pointer hover:opacity-80">
              <div className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white overflow-hidden flex items-center justify-center text-xs text-gray-500 font-bold bg-cover bg-center" style={{backgroundImage: "url('https://ui-avatars.com/api/?name=User&background=random')"}}>
              </div>
              <svg className="w-4 h-4 ml-1 text-white opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>
        ) : (
          admin && (
            <div className="flex items-center ml-auto">
              <button onClick={logout} className="text-sm font-semibold text-white/90 hover:text-white bg-red-500/80 hover:bg-red-500 px-4 py-1.5 rounded-md transition-colors">
                Logout
              </button>
            </div>
          )
        )}
      </div>
      
      {/* Mobile exact layout not fully detailed in SS but we standardise menu below if needed */}
    </nav>
  );
}
