export default function Services() {
  const services = [
    { icon: '🏨', title: 'Hotel Booking', description: 'Find the perfect stay' },
    { icon: '🚕', title: 'Cab Booking', description: 'Comfortable rides' },
    { icon: '🎫', title: 'Place Tickets', description: 'Skip the queues' },
    { icon: '🚌', title: 'Bus Booking', description: 'Affordable travel' },
    { icon: '🚂', title: 'Train Booking', description: 'Rail journeys' },
    { icon: '✈️', title: 'Flight Booking', description: 'Fly anywhere' },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            All-in-One Travel Services
          </h2>
          <p className="text-lg text-gray-600">
            Everything you need — all in one place
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all transform hover:-translate-y-2 cursor-pointer text-center"
            >
              <div className="text-4xl mb-3">{service.icon}</div>
              <h3 className="font-semibold text-gray-900 mb-1">{service.title}</h3>
              <p className="text-sm text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
