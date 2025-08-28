import React from 'react';
import { Calendar, Clock, MapPin, User, RefreshCw, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

const PNRResults = ({ data, onReset }) => {
  /**
   * Get status color based on booking status
   * @param {string} status - Booking status
   * @returns {string} CSS classes for status styling
   */
  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'confirmed':
      case 'cnf':
        return 'text-green-700 bg-green-100 border-green-200';
      case 'waiting list':
      case 'wl':
        return 'text-yellow-700 bg-yellow-100 border-yellow-200';
      case 'rac':
        return 'text-blue-700 bg-blue-100 border-blue-200';
      case 'cancelled':
      case 'can':
        return 'text-red-700 bg-red-100 border-red-200';
      default:
        return 'text-gray-700 bg-gray-100 border-gray-200';
    }
  };

  /**
   * Get status icon based on booking status
   * @param {string} status - Booking status
   * @returns {JSX.Element} Icon component
   */
  const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case 'confirmed':
      case 'cnf':
        return <CheckCircle className="h-5 w-5" />;
      case 'cancelled':
      case 'can':
        return <XCircle className="h-5 w-5" />;
      default:
        return <AlertCircle className="h-5 w-5" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Train Information Card */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-1">{data.trainName}</h2>
              <p className="text-indigo-100">Train No: {data.trainNumber}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-indigo-100">PNR Number</p>
              <p className="text-xl font-mono font-bold">{data.pnrNumber}</p>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="flex items-center space-x-3">
              <Calendar className="h-5 w-5 text-gray-500" />
              <div>
                <p className="text-sm text-gray-600">Date of Journey</p>
                <p className="font-semibold text-gray-900">{data.dateOfJourney}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Clock className="h-5 w-5 text-gray-500" />
              <div>
                <p className="text-sm text-gray-600">Departure Time</p>
                <p className="font-semibold text-gray-900">{data.departureTime}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between bg-gray-50 rounded-xl p-4">
            <div className="flex items-center space-x-3">
              <MapPin className="h-5 w-5 text-gray-500" />
              <div>
                <p className="font-semibold text-gray-900">{data.from}</p>
                <p className="text-sm text-gray-600">From</p>
              </div>
            </div>
            <div className="flex-1 mx-4">
              <div className="border-t-2 border-dashed border-gray-300"></div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="text-right">
                <p className="font-semibold text-gray-900">{data.to}</p>
                <p className="text-sm text-gray-600">To</p>
              </div>
              <MapPin className="h-5 w-5 text-gray-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Passenger Details Card */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900 flex items-center">
            <User className="h-5 w-5 mr-2" />
            Passenger Details
          </h3>
          <span className="text-sm text-gray-500">
            {data.passengers.length} Passenger{data.passengers.length > 1 ? 's' : ''}
          </span>
        </div>

        <div className="space-y-4">
          {data.passengers.map((passenger, index) => (
            <div key={index} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="bg-indigo-100 text-indigo-700 rounded-full h-8 w-8 flex items-center justify-center text-sm font-semibold">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{passenger.name}</p>
                      <p className="text-sm text-gray-600">{passenger.age} years • {passenger.gender}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Coach</p>
                    <p className="font-semibold text-gray-900">{passenger.coach || 'N/A'}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Seat</p>
                    <p className="font-semibold text-gray-900">{passenger.seatNumber || 'N/A'}</p>
                  </div>
                  <div className={`px-3 py-2 rounded-lg border flex items-center space-x-2 ${getStatusColor(passenger.bookingStatus)}`}>
                    {getStatusIcon(passenger.bookingStatus)}
                    <span className="font-semibold text-sm">{passenger.bookingStatus}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Button */}
      <div className="text-center">
        <button
          onClick={onReset}
          className="inline-flex items-center px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-colors"
        >
          <RefreshCw className="h-4 w-4 mr-2" />
          Check Another PNR
        </button>
      </div>
    </div>
  );
};

export default PNRResults;