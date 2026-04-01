import React, { useState } from 'react';
import { Card, CardBody } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const MOCK_PACKAGES = {
  'Instagram Followers Increase': [
    { id: '1001', name: 'Instagram Followers (Min ₹30 - 200 followers)', price: 150.00, time: '30 minutes', desc: 'Min: 200, Max: 100000', min: 200, max: 100000 }
  ],
  'Instagram Reels Views': [
    { id: '2001', name: 'Instagram Reels Views - 500 views (₹15)', price: 30.00, time: '5 minutes', desc: 'Min: 500, Max: 1000000', min: 500, max: 1000000 },
    { id: '2002', name: 'Instagram Reels Views - 1000 views (₹25)', price: 25.00, time: '10 minutes', desc: 'Min: 1000, Max: 1000000', min: 1000, max: 1000000 },
    { id: '2003', name: 'Instagram Reels Views - 5000 views (₹30)', price: 6.00, time: '20 minutes', desc: 'Min: 5000, Max: 1000000', min: 5000, max: 1000000 },
    { id: '2004', name: 'Instagram Reels Views - 10000 views (₹40)', price: 4.00, time: '30 minutes', desc: 'Min: 10000, Max: 1000000', min: 10000, max: 1000000 },
  ],
  'Instagram Likes': [
    { id: '3001', name: 'Instagram Likes (Min ₹20 - 200 likes)', price: 100.00, time: '10 minutes', desc: 'Min: 200, Max: 50000', min: 200, max: 50000 }
  ],
  'Instagram Comments': [
    { id: '4001', name: 'Instagram Comments (Min ₹30 - 100 comments)', price: 300.00, time: '15 minutes', desc: 'Min: 100, Max: 10000', min: 100, max: 10000 }
  ],
  'Instagram Repost': [
    { id: '5001', name: 'Instagram Repost (Min ₹20 - 100 reposts)', price: 200.00, time: '1 hour', desc: 'Min: 100, Max: 10000', min: 100, max: 10000 }
  ],
  'Instagram Share': [
    { id: '6001', name: 'Instagram Share (Min ₹10 - 100 shares)', price: 100.00, time: '5 minutes', desc: 'Min: 100, Max: 50000', min: 100, max: 50000 }
  ]
};

export default function LandingPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('New Order');
  
  const [serviceCategory, setServiceCategory] = useState('Instagram Followers Increase');
  const [selectedPackage, setSelectedPackage] = useState(MOCK_PACKAGES['Instagram Followers Increase'][0]);
  const [link, setLink] = useState('');
  const [quantity, setQuantity] = useState('');
  const [loading, setLoading] = useState(false);
  const [aggTerms, setAggTerms] = useState(false);

  const handleCategoryChange = (e) => {
    const cat = e.target.value;
    setServiceCategory(cat);
    setSelectedPackage(MOCK_PACKAGES[cat][0]);
    setQuantity('');
  };

  const handlePackageChange = (e) => {
    const pkg = MOCK_PACKAGES[serviceCategory].find(p => p.id === e.target.value);
    setSelectedPackage(pkg);
    setQuantity('');
  };

  const calculateCharge = () => {
    if (!quantity || isNaN(quantity)) return "0.00";
    return ((selectedPackage.price / 1000) * parseInt(quantity)).toFixed(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!aggTerms) {
      toast.error('You must agree to Terms & Conditions before placing an order.');
      return;
    }
    if (!link || !quantity || quantity < selectedPackage.min || quantity > selectedPackage.max) {
      toast.error('Please enter valid link and quantity.');
      return;
    }

    // Simulate username extraction from link or prompt if missing for backend reqs
    let usernameMatch = link.match(/(?:instagram\.com\/)([a-zA-Z0-9_\.]+)/);
    let username = usernameMatch ? usernameMatch[1] : `user-${Math.floor(Math.random()*10000)}`;

    setLoading(true);
    try {
      const res = await axios.post('/orders', {
        username: username,
        serviceType: serviceCategory === 'Instagram Reels Views' ? 'Reel Views' : 'Likes', 
        package: quantity.toString(),
        contentLink: link,
      });
      toast.success('Order placed successfully!');
      navigate(`/payment/${res.data.orderId}`);
    } catch (err) {
      console.warn("Backend error, falling back to offline mode for payment display.");
      const fallbackId = `IST-${Math.floor(1000 + Math.random() * 9000)}`;
      
      const existing = JSON.parse(localStorage.getItem('offline_orders') || '[]');
      existing.unshift({
         _id: fallbackId,
         orderId: fallbackId,
         username: username,
         serviceType: serviceCategory,
         package: quantity.toString(),
         contentLink: link,
         status: 'Pending',
         createdAt: new Date().toISOString()
      });
      localStorage.setItem('offline_orders', JSON.stringify(existing));

      toast.success('Order placed (Offline Mode)!');
      navigate(`/payment/${fallbackId}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 w-full py-6 bg-secondary/50">
      
      {/* Top Statistic Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <Card className="flex items-center p-6 bg-white shadow-sm !border-gray-200 !rounded-md">
          <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white mr-6 shadow-md border-4 border-blue-100">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wide">TOTAL ORDERS AT SMMVAULT.IN</h3>
            <p className="text-3xl font-bold text-gray-800 mt-1">27950233</p>
            <p className="text-sm text-gray-500 mt-1">3+ years experience providing SMM services!</p>
          </div>
        </Card>

        <Card className="flex items-center justify-between p-6 bg-white shadow-sm !border-gray-200 !rounded-md">
          <div className="flex items-center">
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white mr-6 shadow-md border-4 border-blue-100">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wide">CURRENT BALANCE</h3>
              <p className="text-3xl font-bold text-gray-800 mt-1">₹0.01</p>
              <p className="text-sm text-gray-500 mt-1">Your total spendings : <span className="font-bold text-gray-700">₹62.99</span></p>
            </div>
          </div>
          <div className="text-right hidden sm:block">
            <p className="text-xs text-gray-500 mb-2 font-medium">looking to Deposit?</p>
            <LinkToDeposit />
          </div>
        </Card>
      </div>

      {/* Main Form area */}
      <div className="flex justify-center">
        
        {/* Order Form */}
        <div className="w-full max-w-4xl">
          <Card className="overflow-visible bg-white shadow-sm !border-gray-200 !rounded-md">
            {/* Tabs */}
            <div className="flex border-b border-gray-200">
              <button 
                onClick={() => setActiveTab('New Order')}
                className={`py-4 px-6 text-sm font-bold flex items-center gap-2 border-b-2 transition-colors ${activeTab === 'New Order' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                New Order
              </button>
              <button 
                onClick={() => setActiveTab('Mass Order')}
                className={`py-4 px-6 text-sm font-bold flex items-center gap-2 border-b-2 transition-colors ${activeTab === 'Mass Order' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                Mass Order
              </button>
            </div>

            <CardBody className="p-6">
              {activeTab === 'New Order' ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Search Service */}
                  <div>
                    <input type="text" placeholder="Search Service" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-sm" />
                  </div>

                  {/* Service Dropdown */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Service <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <select 
                        value={serviceCategory}
                        onChange={handleCategoryChange}
                        className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-sm appearance-none">
                        {Object.keys(MOCK_PACKAGES).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                         <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                      </div>
                    </div>
                  </div>

                  {/* Package Dropdown */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Package <span className="text-red-500">*</span> ⭐️</label>
                    <div className="relative">
                      <select 
                        value={selectedPackage.id}
                        onChange={handlePackageChange}
                        className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-gray-50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-sm appearance-none cursor-pointer">
                        {MOCK_PACKAGES[serviceCategory].map(pkg => (
                          <option key={pkg.id} value={pkg.id}>ID:{pkg.id} {pkg.name} -- ₹{pkg.price.toFixed(2)} per 1000</option>
                        ))}
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                         <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                      </div>
                    </div>
                  </div>

                  {/* Price ReadOnly */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Price</label>
                    <input type="text" readOnly value={`₹${selectedPackage.price.toFixed(2)} per 1000`} className="w-full border border-gray-200 rounded px-3 py-2 text-sm bg-gray-50 cursor-not-allowed text-gray-600" />
                  </div>

                  {/* Description Box */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Description</label>
                    <div className="w-full border border-gray-200 rounded p-4 text-sm bg-white shadow-sm space-y-3">
                      <div className="flex items-center gap-2 font-bold text-gray-800"><span className="text-lg">⭐</span> {selectedPackage.name.split('[')[0].trim()}</div>
                      <div className="flex items-center gap-2 text-gray-700"><span className="text-lg">⏳</span> Start - 1min/60min</div>
                      <div className="flex items-center gap-2 text-gray-700"><span className="text-lg">⚡</span> Speed - 5M/Day</div>
                      <div className="flex items-center gap-2 text-gray-700"><span className="text-red-500 text-lg">💥</span> Drop - Lifetime Non Drop</div>
                      <div className="flex items-center gap-2 text-gray-700"><span className="text-lg">🔗</span> Link - Reel & Video Link</div>
                    </div>
                  </div>

                  {/* Average Time ReadOnly */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Average Time (Last 10 Orders)</label>
                    <input type="text" readOnly value={selectedPackage.time} className="w-full border border-gray-200 rounded px-3 py-2 text-sm bg-gray-50 cursor-not-allowed text-gray-600" />
                  </div>

                  {/* Link Input */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Link <span className="text-red-500">*</span></label>
                    <input 
                      type="text" 
                      placeholder="Account Must be Public" 
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-sm"
                      value={link}
                      onChange={(e) => setLink(e.target.value)}
                      required 
                    />
                  </div>

                  {/* Quantity Input */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Quantity <span className="text-red-500">*</span></label>
                    <input 
                      type="number" 
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-sm"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      required 
                    />
                    <p className="text-xs text-gray-500 mt-1">Min: {selectedPackage.min} - Max: {selectedPackage.max}</p>
                  </div>

                  {/* Total Charge ReadOnly */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Total Charge</label>
                    <input type="text" readOnly value={`₹${calculateCharge()}`} className="w-full border border-gray-200 rounded px-3 py-2 text-sm bg-gray-50 cursor-not-allowed text-gray-600" />
                  </div>

                  {/* Terms Checkbox */}
                  <div className="flex items-center gap-2 pt-2">
                    <input type="checkbox" id="terms" checked={aggTerms} onChange={(e) => setAggTerms(e.target.checked)} className="rounded border-gray-300 text-primary focus:ring-primary" />
                    <label htmlFor="terms" className="text-sm font-bold text-gray-800">
                      I agree to the <span className="text-primary hover:underline cursor-pointer">Terms & Conditions</span>
                    </label>
                  </div>

                  {/* Place Order Button */}
                  <button type="submit" disabled={loading} className="w-full bg-primary hover:bg-blue-700 text-white font-bold py-3 px-4 rounded shadow-sm mt-4 transition-colors">
                    {loading ? 'PROCESSING...' : 'PLACE ORDER'}
                  </button>
                </form>
              ) : (
                <div className="space-y-4">
                  <h4 className="font-bold text-gray-800 mb-2">One order per line in format</h4>
                  <textarea 
                    placeholder="package_id | quantity | link"
                    className="w-full border border-gray-200 rounded p-3 h-64 bg-gray-50 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-inner"
                  />
                  <button className="w-full bg-primary hover:bg-blue-700 text-white font-bold py-3 px-4 rounded shadow-sm transition-colors">
                    PLACE MASS ORDER
                  </button>
                </div>
              )}
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}

// Simple internal helper component for Deposit Button
function LinkToDeposit() {
  return (
    <button className="bg-[#5cb85c] hover:bg-[#4cae4c] text-white font-bold py-2 px-4 rounded shadow-sm uppercase text-sm transition-colors cursor-pointer">
      DEPOSIT NOW
    </button>
  );
}
