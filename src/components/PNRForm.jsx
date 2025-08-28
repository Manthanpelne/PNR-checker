import React, { useState } from 'react';
import { Search, Train } from 'lucide-react';

const PNRForm = ({ onSubmit, disabled }) => {
  const [pnrNumber, setPnrNumber] = useState('');
  const [errors, setErrors] = useState('');

  /**
   * Validate PNR number format
   * @param {string} pnr - PNR number to validate
   * @returns {boolean} indicating if PNR is valid
   */
  const validatePNR = (pnr) => {
    // PNR should be exactly 10 digits
    const pnrRegex = /^\d{10}$/;
    return pnrRegex.test(pnr);
  };

  /**
   * Handle form submission
   * @param {React.FormEvent} e - Form event
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    setErrors('');

    if (!pnrNumber.trim()) {
      setErrors('Please enter a PNR number');
      return;
    }

    if (!validatePNR(pnrNumber)) {
      setErrors('PNR number must be exactly 10 digits');
      return;
    }

    onSubmit(pnrNumber);
  };

  /**
   * Handle input change with validation
   * @param {React.ChangeEvent<HTMLInputElement>} e - Input change event
   */
  const handleInputChange = (e) => {
    const value = e.target.value.replace(/\D/g, ''); // Only allow digits
    if (value.length <= 10) {
      setPnrNumber(value);
      if (errors) setErrors(''); // Clear errors when user starts typing
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 mb-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="pnr" className="block text-sm font-semibold text-gray-700 mb-3">
            PNR Number
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Train className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              id="pnr"
              value={pnrNumber}
              onChange={handleInputChange}
              placeholder="Enter 10-digit PNR number"
              className={`block w-full pl-12 pr-4 py-4 text-lg border rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors ${
                errors ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-gray-50'
              }`}
              disabled={disabled}
            />
          </div>
          {errors && (
            <p className="mt-2 text-sm text-red-600 font-medium">{errors}</p>
          )}
          <p className="mt-2 text-xs text-gray-500">
            Format: 1234567890 (10 digits only)
          </p>
        </div>

        <button
          type="submit"
          disabled={disabled || !pnrNumber}
          className={`w-full flex items-center justify-center px-6 py-4 text-lg font-semibold rounded-xl transition-all duration-200 ${
            disabled || !pnrNumber
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
          }`}
        >
          <Search className="h-5 w-5 mr-2" />
          {disabled ? 'Checking Status...' : 'Check PNR Status'}
        </button>
      </form>
    </div>
  );
};

export default PNRForm;