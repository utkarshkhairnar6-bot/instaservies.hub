import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import axios from 'axios';

// Layout Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Public Pages
import LandingPage from './pages/LandingPage';
import Placeholder from './pages/Placeholder';
import ServicesPage from './pages/ServicesPage';
import PaymentPage from './pages/PaymentPage';
import TrackOrder from './pages/TrackOrder';

// Admin Pages
import AdminLogin from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import OrderManagement from './pages/admin/OrderManagement';
import Settings from './pages/admin/Settings';

// Set default axios base URL
axios.defaults.baseURL = 'http://localhost:5000/api';

const ProtectedRoute = ({ children }) => {
  const { admin, loading } = useAuth();
  
  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!admin) return <Navigate to="/admin" replace />;
  
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-secondary/20">
          <Toaster position="top-center" />
          <Navbar />
          <main className="flex-grow flex flex-col">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/payment/:orderId" element={<PaymentPage />} />
              <Route path="/track" element={<TrackOrder />} />
              
              {/* Placeholders for Top Nav */}
              <Route path="/child-panels" element={<Placeholder title="Child Panels" />} />
              <Route path="/refill" element={<Placeholder title="Refill History" />} />
              <Route path="/deposit" element={<Placeholder title="Deposit Funds" />} />
              <Route path="/tickets" element={<Placeholder title="Support Tickets" />} />
              <Route path="/api-docs" element={<Placeholder title="API Documentation" />} />
              <Route path="/refer" element={<Placeholder title="Refer & Earn" />} />
              <Route path="/tools" element={<Placeholder title="IG Tools" />} />

              {/* Admin Routes */}
              <Route path="/admin" element={<AdminLogin />} />
              <Route path="/admin/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/admin/orders" element={<ProtectedRoute><OrderManagement /></ProtectedRoute>} />
              <Route path="/admin/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
