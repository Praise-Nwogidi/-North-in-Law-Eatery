import { Hero } from './components/Hero';
import { About } from './components/About';
import { FeaturedDishes } from './components/FeaturedDishes';
import { Menu } from './components/Menu';
import { Gallery } from './components/Gallery';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Reviews } from './components/Reviews';
import { OrderReservation } from './components/OrderReservation';
import { Location } from './components/Location';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <About />
      <FeaturedDishes />
      <Menu />
      <Gallery />
      <WhyChooseUs />
      <Reviews />
      <OrderReservation />
      <Location />
      <Footer />
    </div>
  );
}