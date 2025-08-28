import React, { useState } from 'react';
import PNRForm from './PNRForm';
import PNRResults from './PNRResults';
import Header from './Header';
import {fetchPNRStatusFromAPI} from "../services/pnrService"
import { Loader2 } from 'lucide-react';

const PNRChecker = () => {
  const [pnrData, setPnrData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Handle PNR search submission
   * @param {string} pnrNumber - The PNR number to search for
   */
  const handlePNRSubmit = async (pnrNumber) => {
    setLoading(true);
    setError(null);
    setPnrData(null);

    try {
      const data = await fetchPNRStatusFromAPI(pnrNumber);
      setPnrData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch PNR status');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Reset the application state
   */
  const handleReset = () => {
    setPnrData(null);
    setError(null);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Header />
      
      <div className="max-w-4xl mx-auto">
        <PNRForm onSubmit={handlePNRSubmit} disabled={loading} />
        
        {loading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
            <span className="ml-2 text-lg text-gray-600">Fetching PNR status...</span>
          </div>
        )}
        
        {error && (
          <div className="mt-6 bg-red-50 border border-red-200 rounded-lg p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">Error</h3>
                <p className="text-sm text-red-700 mt-1">{error}</p>
              </div>
            </div>
          </div>
        )}
        
        {pnrData && (
          <PNRResults data={pnrData} onReset={handleReset} />
        )}
      </div>
    </div>
  );
};

export default PNRChecker;