'use client';

import { useState, useEffect } from 'react';

export default function SafetyPage() {
  const [location, setLocation] = useState('Detecting location...');
  const [weather, setWeather] = useState('Fetching weather...');
  const [safetyTip, setSafetyTip] = useState('Loading safety tips...');
  const [sosActive, setSosActive] = useState(false);

  useEffect(() => {
    // Simulate location and data fetch
    setTimeout(() => {
      setLocation('Delhi, India');
      setWeather('24°C, Clear Sky');
      setSafetyTip('Travel in groups after sunset. Keep emergency contacts handy.');
    }, 1500);
  }, []);

  const safeZones = [
    { name: 'Police Station - Connaught Place', distance: '0.5 km', type: 'police' },
    { name: 'Apollo Hospital', distance: '1.2 km', type: 'hospital' },
    { name: 'Cafe Coffee Day (24/7)', distance: '0.3 km', type: 'cafe' },
    { name: 'Metro Station - Rajiv Chowk', distance: '0.8 km', type: 'transport' },
  ];

  const femaleGuides = [
    {
      name: 'Anjali Verma',
      location: 'Jaipur, Rajasthan',
      rating: 4.8,
      trips: 150,
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    },
    {
      name: 'Priya Nair',
      location: 'Kerala, India',
      rating: 4.9,
      trips: 200,
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop',
    },
    {
      name: 'Sneha Patel',
      location: 'Gujarat, India',
      rating: 4.7,
      trips: 120,
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
    },
  ];

  const emergencyContacts = [
    { name: 'Women Helpline', number: '1091', icon: '👮‍♀️' },
    { name: 'Police Emergency', number: '100', icon: '🚨' },
    { name: 'Ambulance', number: '102', icon: '🚑' },
    { name: 'Tourist Helpline', number: '1363', icon: '🗺️' },
  ];

  const handleSOS = () => {
    setSosActive(true);
    // In production, this would trigger actual emergency protocols
    alert('🚨 SOS Alert Activated!\n\nYour location has been shared with:\n• Emergency contacts\n• Local authorities\n• EStrip safety team\n\nHelp is on the way!');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <header className="bg-gradient-to-r from-red-600 to-pink-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <h1 className="text-4xl md:text-5xl font-bold">Women Safety Layer</h1>
            </div>
            <p className="text-xl text-red-100 mb-8">
              Real-time safety, verified zones, and trusted guidance for every traveler
            </p>
            <button
              onClick={handleSOS}
              className={`${
                sosActive ? 'bg-white text-red-600' : 'bg-yellow-500 text-gray-900'
              } px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-all shadow-xl animate-pulse`}
            >
              <svg className="w-6 h-6 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {sosActive ? 'SOS ACTIVE - HELP COMING' : 'Emergency SOS Button'}
            </button>
          </div>
        </div>
      </header>

      {/* Safety Dashboard */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Safety Dashboard</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900">Current Location</h3>
              </div>
              <p className="text-gray-700 text-lg">{location}</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900">Weather</h3>
              </div>
              <p className="text-gray-700 text-lg">{weather}</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900">AI Safety Tip</h3>
              </div>
              <p className="text-gray-700">{safetyTip}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contacts */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Emergency Contacts</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {emergencyContacts.map((contact, index) => (
              <a
                key={index}
                href={`tel:${contact.number}`}
                className="bg-gradient-to-br from-red-50 to-red-100 p-6 rounded-xl shadow-md hover:shadow-xl transition-all group"
              >
                <div className="text-4xl mb-3">{contact.icon}</div>
                <h3 className="font-bold text-gray-900 mb-1">{contact.name}</h3>
                <p className="text-2xl font-bold text-red-600 group-hover:underline">{contact.number}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Safe Zones */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Nearby Safe Zones</h2>
          
          {/* Map Placeholder */}
          <div className="bg-gray-200 rounded-xl h-96 mb-8 flex items-center justify-center">
            <div className="text-center">
              <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
              <p className="text-gray-600 font-semibold">Interactive Map (Coming Soon)</p>
              <p className="text-sm text-gray-500 mt-2">Shows police stations, hospitals, and verified safe spots</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {safeZones.map((zone, index) => (
              <div key={index} className="bg-white p-4 rounded-lg shadow-md flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  zone.type === 'police' ? 'bg-blue-100' :
                  zone.type === 'hospital' ? 'bg-red-100' :
                  zone.type === 'cafe' ? 'bg-yellow-100' :
                  'bg-green-100'
                }`}>
                  {zone.type === 'police' && '👮'}
                  {zone.type === 'hospital' && '🏥'}
                  {zone.type === 'cafe' && '☕'}
                  {zone.type === 'transport' && '🚇'}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{zone.name}</h3>
                  <p className="text-sm text-gray-600">{zone.distance} away</p>
                </div>
                <button className="text-blue-600 hover:text-blue-700 font-semibold">
                  Navigate →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Female Guides */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Verified Local Female Guides</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {femaleGuides.map((guide, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all">
                <div className="relative h-48 bg-gray-200">
                  <img
                    src={guide.image}
                    alt={guide.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Verified
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{guide.name}</h3>
                  <p className="text-gray-600 mb-3">{guide.location}</p>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500">⭐</span>
                      <span className="font-semibold">{guide.rating}</span>
                    </div>
                    <span className="text-gray-600">{guide.trips} trips</span>
                  </div>
                  <button className="w-full mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-all">
                    Contact Guide
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Tips */}
      <section className="py-12 bg-gradient-to-r from-purple-50 to-pink-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Safety Tips for Travelers</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              { icon: '👥', title: 'Travel in Groups', tip: 'Especially after sunset' },
              { icon: '📱', title: 'Stay Connected', tip: 'Keep phone charged always' },
              { icon: '🏨', title: 'Verified Stays', tip: 'Book trusted accommodations' },
              { icon: '🚕', title: 'Licensed Transport', tip: 'Use registered cabs/autos' },
              { icon: '📍', title: 'Share Location', tip: 'With trusted contacts' },
              { icon: '💼', title: 'Keep Valuables Safe', tip: 'Don\'t display expensive items' },
            ].map((tip, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md">
                <div className="text-3xl mb-3">{tip.icon}</div>
                <h3 className="font-bold text-gray-900 mb-1">{tip.title}</h3>
                <p className="text-gray-600 text-sm">{tip.tip}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
