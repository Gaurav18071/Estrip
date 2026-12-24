'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function DiscoverPage() {
  const [filters, setFilters] = useState({
    weather: '',
    safety: '',
    budget: '',
    type: '',
  });

  const trendingDestinations = [
    {
      name: 'Jaipur, Rajasthan',
      temp: '26°C',
      safety: 'Safe',
      tag: 'Cultural Hotspot',
      image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=400&h=300&fit=crop',
    },
    {
      name: 'Goa',
      temp: '29°C',
      safety: 'Safe',
      tag: 'Beaches & Parties',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&h=300&fit=crop',
    },
    {
      name: 'Alleppey, Kerala',
      temp: '24°C',
      safety: 'Very Safe',
      tag: 'Backwaters',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400&h=300&fit=crop',
    },
    {
      name: 'Ladakh',
      temp: '5°C',
      safety: 'Moderate',
      tag: 'Adventure',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
    },
    {
      name: 'Varanasi, UP',
      temp: '22°C',
      safety: 'Safe',
      tag: 'Spiritual',
      image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=400&h=300&fit=crop',
    },
    {
      name: 'Darjeeling',
      temp: '14°C',
      safety: 'Safe',
      tag: 'Tea Gardens',
      image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=400&h=300&fit=crop',
    },
  ];

  const categories = [
    { icon: '🏔️', name: 'Adventure', count: 45 },
    { icon: '🏖️', name: 'Beaches', count: 32 },
    { icon: '🕌', name: 'Cultural', count: 68 },
    { icon: '🌳', name: 'Nature', count: 54 },
    { icon: '🏛️', name: 'Historical', count: 41 },
    { icon: '⛷️', name: 'Hill Stations', count: 29 },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Discover Incredible India
          </h1>
          <p className="text-xl text-blue-100 mb-8">
            Find destinations tailored to weather, culture, safety, and your travel preferences
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-all">
              Smart Filters
            </button>
            <button className="bg-blue-700 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-800 transition-all border-2 border-white">
              Today's Top Pick
            </button>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white shadow-sm py-6">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <select
              value={filters.weather}
              onChange={(e) => setFilters({ ...filters, weather: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Weather</option>
              <option value="hot">Hot (25°C+)</option>
              <option value="pleasant">Pleasant (15-25°C)</option>
              <option value="cold">Cold (&lt;15°C)</option>
            </select>

            <select
              value={filters.safety}
              onChange={(e) => setFilters({ ...filters, safety: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Safety Level</option>
              <option value="very-safe">Very Safe</option>
              <option value="safe">Safe</option>
              <option value="moderate">Moderate</option>
            </select>

            <select
              value={filters.budget}
              onChange={(e) => setFilters({ ...filters, budget: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Budget Range</option>
              <option value="low">Budget Friendly</option>
              <option value="medium">Moderate</option>
              <option value="high">Luxury</option>
            </select>

            <select
              value={filters.type}
              onChange={(e) => setFilters({ ...filters, type: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Trip Type</option>
              <option value="solo">Solo</option>
              <option value="family">Family</option>
              <option value="couple">Couple</option>
              <option value="group">Group</option>
            </select>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {categories.map((category, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all cursor-pointer text-center group"
              >
                <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">
                  {category.icon}
                </div>
                <h3 className="font-semibold text-gray-900">{category.name}</h3>
                <p className="text-sm text-gray-500">{category.count} places</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Destinations */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Trending Destinations</h2>
              <p className="text-gray-600 mt-2">Top places loved by travelers right now</p>
            </div>
            <button className="text-blue-600 hover:text-blue-700 font-semibold">
              View All →
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trendingDestinations.map((dest, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2 cursor-pointer"
              >
                <div className="relative h-48">
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-semibold">
                    {dest.temp}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{dest.name}</h3>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {dest.safety}
                    </span>
                    <span>• {dest.tag}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Recommendations */}
      <section className="py-12 bg-gradient-to-r from-purple-50 to-blue-50">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="text-5xl mb-4">🤖</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Get AI-Powered Recommendations
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Tell us your preferences and let our AI suggest the perfect destinations for you
            </p>
            <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-all transform hover:scale-105">
              Try AI Recommender
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
