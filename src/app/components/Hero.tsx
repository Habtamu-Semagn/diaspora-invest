import { useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1761877676992-0c232a7920f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjb25zdHJ1Y3Rpb24lMjBidWlsZGluZyUyMHByb2plY3R8ZW58MXx8fHwxNzcxODUyNDc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Build Your Future in Ethiopia',
    subtitle: 'Remotely. Securely.',
    description: 'The first end-to-end platform for diaspora investors to build homes, establish businesses, and develop projects in Ethiopia with complete transparency and zero fraud risk.',
  },
  {
    image: 'https://images.unsplash.com/photo-1744726010540-bf318d4a691f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwZmFybWxhbmQlMjBhZ3JpY3VsdHVyZSUyMGRldmVsb3BtZW50fGVufDF8fHx8MTc3MTg1ODczNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Invest in Agriculture',
    subtitle: 'Grow Your Wealth',
    description: 'Support farmland development and agricultural projects in Ethiopia. Monitor your investments and watch your portfolio grow with real-time updates.',
  },
  {
    image: 'https://images.unsplash.com/photo-1771350386143-20e64673331e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxFdGhpb3BpYSUyMGxhbmRzY2FwZSUyMGNpdHlTY2FwZXxlbnwxfHx8fDE3NzE4NTg3MzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Verified Partners',
    subtitle: '100% Vetted',
    description: 'All contractors, consultants, and suppliers are thoroughly vetted before joining our platform for your peace of mind.',
  },
  {
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGJ1aWxkaW5nfGVufDF8fHx8MTc3MTg1ODczNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Build Commercial Properties',
    subtitle: 'Hotels & Offices',
    description: 'Invest in commercial real estate development. From hotels to office buildings, build lasting wealth for the Ethiopian economy.',
  },
  {
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXNuZXNzJTIwc3RhcnR1cHxlbnwxfHx8fDE3NzE4NTg3NDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Start Your Business',
    subtitle: 'In Ethiopia',
    description: 'Launch your business remotely with our comprehensive setup services. From registration to operations, we handle the details.',
  },
  {
    image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBidWlsZGluZ3xlbnwxfHx8fDE3NzE4NTg3MzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Join the Community',
    subtitle: 'Diaspora United',
    description: 'Connect with thousands of Ethiopian diaspora investors worldwide. Share experiences and grow together.',
  },
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Slides Container */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-transform duration-500 ease-in-out ${index === currentSlide ? 'translate-x-0' : index < currentSlide ? '-translate-x-full' : 'translate-x-full'
            }`}
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slide.image})` }}
          />

          {/* Backdrop Brightness Overlay */}
          <div className="absolute inset-0 bg-black/60" />

          {/* Background Pattern (subtle) */}
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(0 0 0 / 0.15) 1px, transparent 0)',
              backgroundSize: '40px 40px'
            }} />
          </div>

          {/* Content */}
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
            <div className="text-left w-full max-w-2xl">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
                {slide.title}
                <span className="block text-emerald-400 mt-2">{slide.subtitle}</span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-200 max-w-2xl">
                {slide.description}
              </p>

              <button className="mt-8 bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 text-lg font-semibold transition-colors cursor-pointer flex items-center gap-2">
                Get Started
                <ArrowRight className="size-5" />
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Previous Button */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm p-3 rounded-full transition-colors cursor-pointer"
        aria-label="Previous slide"
      >
        <ChevronLeft className="size-8 text-white" />
      </button>

      {/* Next Button */}
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm p-3 rounded-full transition-colors cursor-pointer"
        aria-label="Next slide"
      >
        <ChevronRight className="size-8 text-white" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${index === currentSlide ? 'bg-emerald-500' : 'bg-white/50'
              }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
