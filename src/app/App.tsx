import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Showcase } from './components/Showcase';
import { Problem } from './components/Problem';
import { Solution } from './components/Solution';
import { HowItWorks } from './components/HowItWorks';
import { Features } from './components/Features';
import { TrustSecurity } from './components/TrustSecurity';
import { Revenue } from './components/Revenue';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Showcase />
      <Features />
      <Problem />
      <Solution />
      <HowItWorks />
      <TrustSecurity />
      <Revenue />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}
