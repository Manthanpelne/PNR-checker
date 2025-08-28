import React from 'react';
import { Train, Search } from 'lucide-react';

const Header = () => {
  return (
    <div className="text-center mb-8">
      <div className="flex items-center justify-center mb-4">
        <div className="bg-indigo-600 p-3 rounded-full">
          <Train className="h-8 w-8 text-white" />
        </div>
      </div>
      <h1 className="text-4xl font-bold text-gray-900 mb-2">
        PNR Status Checker
      </h1>
      <p className="text-lg text-gray-600 mb-6">
        Check your train reservation status instantly
      </p>
      <div className="flex items-center justify-center text-sm text-gray-500">
        <Search className="h-4 w-4 mr-2" />
        <span>Enter your 10-digit PNR number to get started</span>
      </div>
    </div>
  );
};

export default Header;