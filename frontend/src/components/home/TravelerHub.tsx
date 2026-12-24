import Image from 'next/image';
import Link from 'next/link';

export default function TravelerHub() {
  const experiences = [
    {
      name: 'Ravi Sharma',
      location: 'Taj Mahal',
      description: 'Taj Mahal at sunrise — unforgettable!',
      image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400&h=300&fit=crop'
    },
    {
      name: 'Emma Collins',
      location: 'Goa Beach',
      description: 'Goa nightlife is unmatched in winter',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&h=300&fit=crop'
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Traveler Hub
          </h2>
          <p className="text-lg text-gray-600">
            Share your experiences with fellow travelers
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-10">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all"
            >
              <div className="relative h-48">
                <Image
                  src={exp.image}
                  alt={exp.location}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h4 className="font-bold text-lg text-gray-900 mb-1">{exp.name}</h4>
                <p className="text-sm text-gray-500 mb-2">{exp.location}</p>
                <p className="text-gray-700">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/community"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-all transform hover:scale-105"
          >
            Post Your Experience
          </Link>
        </div>
      </div>
    </section>
  );
}
