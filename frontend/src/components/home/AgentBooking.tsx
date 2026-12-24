import Link from 'next/link';

export default function AgentBooking() {
  return (
    <section className="py-16 bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Book a Verified Travel Agent
        </h2>
        <p className="text-lg text-purple-100 mb-8 max-w-2xl mx-auto">
          Choose one of our trusted experts or filter based on your preferences
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/agents"
            className="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-purple-50 transition-all"
          >
            Book Our Best Agent
          </Link>
          <Link
            href="/agents/filter"
            className="bg-purple-700 text-white px-8 py-3 rounded-full font-semibold hover:bg-purple-800 transition-all border-2 border-white"
          >
            Filter Yourself
          </Link>
        </div>
      </div>
    </section>
  );
}
