import { TrendingUp, Percent, Award, Building } from 'lucide-react';

export function Revenue() {
  const revenueStreams = [
    {
      icon: Percent,
      title: 'Project Management Fees',
      description: 'Small percentage fee on total project value for platform management and oversight.'
    },
    {
      icon: TrendingUp,
      title: 'Escrow Transaction Fees',
      description: 'Nominal fee for secure escrow services and milestone-based payment processing.'
    },
    {
      icon: Award,
      title: 'Verified Partner Subscriptions',
      description: 'Local partners pay subscription fees to access our diaspora investor network.'
    },
    {
      icon: Building,
      title: 'Premium Listings & Commissions',
      description: 'Featured partner listings and service commissions from completed projects.'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            How We Sustain Our Platform
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We believe in complete transparency. Here's exactly how we generate revenue
            to maintain and improve our platform while keeping your costs reasonable.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {revenueStreams.map((stream, index) => (
            <div key={index} className="text-center">
              <div className="size-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <stream.icon className="size-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{stream.title}</h3>
              <p className="text-gray-600 text-sm">{stream.description}</p>
            </div>
          ))}
        </div>

        {/* Value Proposition */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 lg:p-12 border border-blue-100">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Our Success = Your Success
            </h3>
            <p className="text-lg text-gray-700 mb-6">
              We only succeed when your projects succeed. Our revenue model aligns our interests with yours—
              we're incentivized to ensure every project is completed on time, on budget, and to your satisfaction.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="text-3xl font-bold text-emerald-600 mb-1">2-5%</div>
                <div className="text-sm text-gray-600">Platform Fee Range</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="text-3xl font-bold text-blue-600 mb-1">No Hidden</div>
                <div className="text-sm text-gray-600">Costs or Charges</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="text-3xl font-bold text-purple-600 mb-1">100%</div>
                <div className="text-sm text-gray-600">Transparent Pricing</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
