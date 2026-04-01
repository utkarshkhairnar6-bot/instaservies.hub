import React from 'react';
import { Card, CardBody } from '../components/ui/Card';

export default function Placeholder({ title }) {
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 w-full py-12 text-center h-[60vh] flex flex-col justify-center">
      <Card className="max-w-md mx-auto shadow-sm !border-gray-200">
        <CardBody className="p-8">
          <svg className="w-16 h-16 text-primary mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
          <h2 className="text-2xl font-bold tracking-tight text-gray-800 uppercase">{title}</h2>
          <p className="mt-2 text-sm text-gray-500">This section is currently under construction. Please check back later.</p>
        </CardBody>
      </Card>
    </div>
  );
}
