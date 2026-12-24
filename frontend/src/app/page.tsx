import Hero from '@/components/home/Hero';
import WeatherCurrencyWidgets from '@/components/home/WeatherCurrencyWidgets';
import AgentBooking from '@/components/home/AgentBooking';
import TripPlannerSection from '@/components/home/TripPlannerSection';
import Services from '@/components/home/Services';
import CultureEvents from '@/components/home/CultureEvents';
import TravelerHub from '@/components/home/TravelerHub';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <WeatherCurrencyWidgets />
      <AgentBooking />
      <TripPlannerSection />
      <Services />
      <CultureEvents />
      <TravelerHub />
    </div>
  );
}
