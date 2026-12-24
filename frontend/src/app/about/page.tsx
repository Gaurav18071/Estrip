export default function AboutPage() {
  const features = [
    {
      icon: '🤖',
      title: 'AI-Powered Planning',
      description: 'Smart trip recommendations based on your preferences, budget, and travel style',
    },
    {
      icon: '🛡️',
      title: 'Women Safety Mode',
      description: 'Real-time safety features, verified guides, and emergency SOS functionality',
    },
    {
      icon: '💰',
      title: 'Budget Management',
      description: 'Track expenses, manage budgets, and get cost-effective travel suggestions',
    },
    {
      icon: '🗺️',
      title: 'Smart Itineraries',
      description: 'AI-generated day-by-day plans optimized for time and experience',
    },
    {
      icon: '🌐',
      title: 'Community Insights',
      description: 'Real traveler experiences, reviews, and recommendations',
    },
    {
      icon: '🌡️',
      title: 'Live Data',
      description: 'Real-time weather, currency rates, and local event information',
    },
  ];

  const team = [
    { name: 'Gaurav Mishra', role: 'Full Stack Developer', avatar: '👨‍💻' },
    { name: 'Team Member 2', role: 'AI/ML Engineer', avatar: '👩‍💻' },
    { name: 'Team Member 3', role: 'UX Designer', avatar: '🎨' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">About EStrip</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Revolutionizing travel planning with AI-powered intelligence, safety-first approach, and community-driven insights
          </p>
        </div>
      </header>

      {/* Mission */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              EStrip aims to make travel planning effortless, safe, and personalized for everyone. 
              We combine cutting-edge AI technology with real-world traveler insights to create 
              the ultimate travel companion. Our focus on women's safety, budget optimization, 
              and smart recommendations sets us apart in the travel tech landscape.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            What Makes Us Different
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto text-center">
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-blue-200">Destinations Covered</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">10K+</div>
              <div className="text-blue-200">Happy Travelers</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50K+</div>
              <div className="text-blue-200">Trips Planned</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">4.8★</div>
              <div className="text-blue-200">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
              Meet Our Team
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <div key={index} className="text-center">
                  <div className="text-6xl mb-4">{member.avatar}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-gray-600">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-purple-50 to-blue-50">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Join thousands of travelers who trust EStrip for their adventures
            </p>
            <a
              href="/trip-planner"
              className="inline-block bg-blue-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-700 transition-all transform hover:scale-105 shadow-xl"
            >
              Plan Your Trip Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
