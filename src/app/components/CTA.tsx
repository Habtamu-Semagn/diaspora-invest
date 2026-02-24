import { ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';

export function CTA() {
  const benefits = [
    'Start with no upfront platform fees',
    'Get matched with verified partners in 48 hours',
    'Full escrow protection for your investment',
    'Cancel anytime before project starts'
  ];

  return (
    <section id="cta" className="py-16 bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-800 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '48px 48px'
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Ready to Build Your Future in Ethiopia?
            </h2>
            <p className="text-xl text-emerald-100 mb-8">
              Join thousands of diaspora investors who are successfully building homes,
              businesses, and wealth back home—all with complete security and transparency.
            </p>

            <div className="space-y-3 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="size-6 text-emerald-300 flex-shrink-0" />
                  <span className="text-emerald-50">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-white text-emerald-700 hover:bg-emerald-50 px-8 py-6 text-lg">
                Start Your Project
                <ArrowRight className="ml-2 size-5" />
              </Button>
              <Button variant="outline" className="border-2 border-white text-white hover:bg-white/10 px-8 py-6 text-lg">
                Schedule a Demo
              </Button>
            </div>

            <p className="text-sm text-emerald-200 mt-6">
              🔒 Your information is secure. We never share your data.
            </p>
          </div>

          {/* Right - Image */}
          <div className="relative hidden lg:block">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1744726010540-bf318d4a691f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwZmFybWxhbmQlMjBhZ3JpY3VsdHVyZSUyMGRldmVsb3BtZW50fGVufDF8fHx8MTc3MTg1ODczNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Ethiopian development"
                className="w-full h-[400px] object-cover"
              />
            </div>

            {/* Floating stat */}
            <div className="absolute -bottom-6 -left-6 bg-white text-gray-900 p-6 rounded-xl shadow-xl">
              <div className="text-3xl font-bold text-emerald-600 mb-1">2,500+</div>
              <div className="text-sm text-gray-600">Active Investors</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
