'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function WeatherCurrencyWidgets() {
  const [weather, setWeather] = useState('Loading...');
  const [currency, setcurrency] = useState('Updating...');

  useEffect(() => {
    // Simulated weather data - replace with actual API call
    setTimeout(() => {
      setWeather('Delhi: 24°C, Clear Sky');
      setcurrency('1 USD = ₹83.45');
    }, 1000);
  }, []);

  return (
    <section className="bg-white py-8 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Weather Widget */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl shadow-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
                Live Weather
              </h3>
            </div>
            <p className="text-gray-700 mb-4">{weather}</p>
            <Link href="/weather" className="text-blue-600 hover:text-blue-700 font-medium text-sm">
              View Full Forecast →
            </Link>
          </div>

          {/* Currency Widget */}
          <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl shadow-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Currency Exchange
              </h3>
            </div>
            <p className="text-gray-700 mb-4">{currency}</p>
            <Link href="/currency" className="text-green-600 hover:text-green-700 font-medium text-sm">
              View All Rates →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
