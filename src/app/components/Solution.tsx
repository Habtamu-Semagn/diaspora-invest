import { Shield, CheckCircle, BarChart3, Globe } from 'lucide-react';

export function Solution() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwZGFzaGJvYXJkJTIwaW52ZXN0bWVudCUyMHRyYWNraW5nfGVufDF8fHx8MTc3MTg1ODczNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Investment dashboard"
                className="rounded-2xl shadow-2xl"
              />

              {/* Floating stat card */}
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl border border-gray-200">
                <div className="flex items-center gap-4">
                  <div className="size-14 bg-emerald-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="size-8 text-emerald-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">100%</div>
                    <div className="text-sm text-gray-600">Milestone-Based</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              A Secure Platform That Changes Everything
            </h2>

            <p className="text-lg text-gray-600 mb-8">
              We've built the first comprehensive digital platform that connects diaspora investors with verified local partners,
              providing complete transparency, escrow protection, and milestone-based execution for every project.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="size-12 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="size-6 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Escrow Protection</h3>
                  <p className="text-gray-600">Your funds are held securely and released only when milestones are verified and approved.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="size-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="size-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Verified Partners</h3>
                  <p className="text-gray-600">Every contractor, consultant, and supplier is thoroughly vetted before joining our platform.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="size-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <BarChart3 className="size-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Real-Time Tracking</h3>
                  <p className="text-gray-600">Monitor your project progress with photos, videos, documents, and KPI updates 24/7.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="size-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Globe className="size-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Multi-Sector Support</h3>
                  <p className="text-gray-600">From homes to businesses, farms to industrial projects—we support every type of investment.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
