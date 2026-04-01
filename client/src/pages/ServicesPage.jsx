import React, { useState } from 'react';

const mockServices = [
  { id: '1', category: 'Instagram Followers Increase', icon: '👥' },
  { id: '2', category: 'Instagram Reels Views', icon: '📷' },
  { id: '3', category: 'Instagram Likes', icon: '❤️' },
  { id: '4', category: 'Instagram Comments', icon: '💬' },
  { id: '5', category: 'Instagram Repost', icon: '🔄' },
  { id: '6', category: 'Instagram Share', icon: '📤' }
];

export default function ServicesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedRow, setExpandedRow] = useState(null);

  const toggleRow = (id) => {
    if (expandedRow === id) {
      setExpandedRow(null);
    } else {
      setExpandedRow(id);
    }
  };

  const filteredServices = mockServices.filter(s => s.category.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 w-full py-6">
      
      {/* Top Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <button className="bg-primary hover:bg-blue-700 text-white font-bold py-2 px-4 rounded flex items-center gap-2 shadow-sm transition-colors text-sm w-full sm:w-auto">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path></svg>
          FILTER SERVICES
          <svg className="w-3 h-3 ml-2 border-l border-white/30 pl-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
        </button>

        <div className="w-full sm:w-64">
          <input
            type="text"
            placeholder="Search services"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full border border-[#4caf50] rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#4caf50] shadow-sm"
          />
        </div>
      </div>

      {/* Services List Table Structure */}
      <div className="bg-white shadow-sm border border-gray-200 rounded-md overflow-hidden">
        {filteredServices.map((service, index) => (
          <div key={service.id} className="border-b border-gray-200 last:border-b-0">
            {/* Row Header */}
            <div 
              onClick={() => toggleRow(service.id)}
              className="flex items-center px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors"
            >
              <div className="flex-shrink-0 w-8 flex items-center justify-center">
                <div className="w-5 h-5 rounded-full bg-gray-800 text-white flex items-center justify-center text-xs font-bold leading-none select-none">
                  {expandedRow === service.id ? '-' : '+'}
                </div>
              </div>
              <div className="flex-grow flex justify-center text-sm font-bold text-gray-800 tracking-wide text-center">
                <span className="mr-2 text-base select-none">{service.icon}</span> {service.category}
              </div>
              <div className="flex-shrink-0 w-8"></div> {/* Spacer to keep text centered */}
            </div>

            {/* Row Expanded Content (Mock Example data for layout purposes) */}
            {expandedRow === service.id && (
              <div className="bg-gray-50 p-4 border-t border-gray-200">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left border border-gray-200 bg-white">
                    <thead className="bg-gray-100/80 text-gray-700 uppercase font-medium border-b border-gray-200">
                      <tr>
                        <th className="px-4 py-2 border-r border-gray-200 w-16">ID</th>
                        <th className="px-4 py-2 border-r border-gray-200">Service</th>
                        <th className="px-4 py-2 border-r border-gray-200 text-center w-24">Rate per 1000</th>
                        <th className="px-4 py-2 border-r border-gray-200 text-center w-24">Min order</th>
                        <th className="px-4 py-2 border-r border-gray-200 text-center w-24">Max order</th>
                        <th className="px-4 py-2 text-center w-24">Details</th>
                      </tr>
                    </thead>
                    <tbody className="text-gray-600">
                      <tr className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="px-4 py-3 border-r border-gray-200 font-mono text-xs font-bold">10{service.id}</td>
                        <td className="px-4 py-3 border-r border-gray-200 font-semibold">{service.category} [Fastest Delivery]</td>
                        <td className="px-4 py-3 border-r border-gray-200 text-center font-bold">₹0.25</td>
                        <td className="px-4 py-3 border-r border-gray-200 text-center">100</td>
                        <td className="px-4 py-3 border-r border-gray-200 text-center">100000</td>
                        <td className="px-4 py-3 text-center">
                          <button className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-1 rounded text-xs transition-colors">View</button>
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="px-4 py-3 border-r border-gray-200 font-mono text-xs font-bold">10{service.id}7</td>
                        <td className="px-4 py-3 border-r border-gray-200 font-semibold">{service.category} [High Quality]</td>
                        <td className="px-4 py-3 border-r border-gray-200 text-center font-bold text-red-500">₹0.80</td>
                        <td className="px-4 py-3 border-r border-gray-200 text-center">50</td>
                        <td className="px-4 py-3 border-r border-gray-200 text-center">50000</td>
                        <td className="px-4 py-3 text-center">
                          <button className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-1 rounded text-xs transition-colors">View</button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        ))}
        {filteredServices.length === 0 && (
          <div className="p-8 text-center text-gray-500 font-medium">No services found matching your search.</div>
        )}
      </div>
    </div>
  );
}
