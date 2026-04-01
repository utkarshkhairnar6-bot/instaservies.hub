import React from 'react';

export function Badge({ children, status = 'default' }) {
  const statusColors = {
    'Pending': 'bg-yellow-100 text-yellow-800',
    'Payment Submitted': 'bg-blue-100 text-blue-800',
    'Approved': 'bg-indigo-100 text-indigo-800',
    'In Progress': 'bg-purple-100 text-purple-800',
    'Completed': 'bg-green-100 text-green-800',
    'Rejected': 'bg-red-100 text-red-800',
    'default': 'bg-gray-100 text-gray-800'
  };

  const colorClass = statusColors[status] || statusColors.default;

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${colorClass}`}>
      {children || status}
    </span>
  );
}
