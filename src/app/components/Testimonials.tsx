import { Star, Quote } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Tesfaye',
      location: 'Washington DC, USA',
      role: 'Home Builder',
      image: 'https://images.unsplash.com/photo-1710778044102-56a3a6b69a1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxFdGhpb3BpYW4lMjBkaWFzcG9yYSUyMHByb2Zlc3Npb25hbCUyMGJ1c2luZXNzfGVufDF8fHx8MTc3MTg1ODczM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      quote: "After losing $20,000 to a contractor who disappeared, I found this platform. Built my dream home in Addis Ababa without ever visiting. The milestone tracking and escrow system gave me complete peace of mind."
    },
    {
      name: 'Michael Abebe',
      location: 'Toronto, Canada',
      role: 'Business Owner',
      image: 'https://images.unsplash.com/photo-1710778044102-56a3a6b69a1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxFdGhpb3BpYW4lMjBkaWFzcG9yYSUyMHByb2Zlc3Npb25hbCUyMGJ1c2luZXNzfGVufDF8fHx8MTc3MTg1ODczM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      quote: "Opened a coffee export business remotely through the platform. The verified partners and legal support made everything seamless. Now generating income while living abroad—exactly what I wanted."
    },
    {
      name: 'Hanna Solomon',
      location: 'London, UK',
      role: 'Farm Developer',
      image: 'https://images.unsplash.com/photo-1710778044102-56a3a6b69a1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxFdGhpb3BpYW4lMjBkaWFzcG9yYSUyMHByb2Zlc3Npb25hbCUyMGJ1c2luZXNzfGVufDF8fHx8MTc3MTg1ODczM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      quote: "Invested in farmland development and monitored everything through the real-time dashboard. Photos, videos, financial reports—all accessible instantly. This is the future of diaspora investment."
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Trusted by Diaspora Investors Worldwide
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hear from real investors who've successfully built their dreams in Ethiopia through our platform.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 relative">
              <Quote className="absolute top-6 right-6 size-10 text-emerald-100" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 mb-6 relative z-10">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="size-12 bg-emerald-100 rounded-full overflow-hidden">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="size-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                  <div className="text-xs text-gray-500">{testimonial.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Trust Indicator */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 mb-4">Trusted by investors in</p>
          <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-gray-700">
            <span>🇺🇸 United States</span>
            <span>🇨🇦 Canada</span>
            <span>🇬🇧 United Kingdom</span>
            <span>🇩🇪 Germany</span>
            <span>🇦🇪 UAE</span>
            <span>🇦🇺 Australia</span>
          </div>
        </div>
      </div>
    </section>
  );
}
