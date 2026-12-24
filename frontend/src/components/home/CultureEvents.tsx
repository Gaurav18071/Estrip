import Image from 'next/image';

export default function CultureEvents() {
  const events = [
    {
      title: 'Jaipur Kite Festival',
      description: 'Sky full of colors',
      image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&h=600&fit=crop'
    },
    {
      title: 'Varanasi Ganga Aarti',
      description: 'A divine riverside ritual',
      image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800&h=600&fit=crop'
    },
    {
      title: 'Goa Carnival',
      description: 'Music, color, and joy',
      image: 'https://images.unsplash.com/photo-1562408590-e32931084e23?w=800&h=600&fit=crop'
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Culture & Events
          </h2>
          <p className="text-lg text-gray-600">
            Experience India Beyond Destinations
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {events.map((event, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2 cursor-pointer"
            >
              <div className="relative h-48">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                <p className="text-gray-600">{event.description}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center mt-10 text-lg text-gray-600">
          🎉 <span className="font-semibold">Local Events & Cultural Experiences</span> — Coming Soon
        </p>
      </div>
    </section>
  );
}
