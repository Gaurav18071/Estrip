'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function TripPlannerSection() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    date: '',
    state: '',
    city: '',
    days: '',
    people: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Store data and navigate to trip planner
    router.push(`/trip-planner?${new URLSearchParams(formData as any).toString()}`);
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Design Your Dream Trip
          </h2>
          <p className="text-lg text-gray-600">
            Customize your journey — select date, destination, and travel group. Let EStrip do the heavy lifting.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
            <input
              type="text"
              placeholder="State"
              value={formData.state}
              onChange={(e) => setFormData({ ...formData, state: e.target.value })}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
            <input
              type="text"
              placeholder="Place / City"
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <input
              type="number"
              placeholder="Days"
              min="1"
              value={formData.days}
              onChange={(e) => setFormData({ ...formData, days: e.target.value })}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
            <input
              type="number"
              placeholder="Number of People"
              min="1"
              value={formData.people}
              onChange={(e) => setFormData({ ...formData, people: e.target.value })}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all transform hover:scale-105"
            >
              Plan My Trip
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
