import { UserPlus, Search, FileCheck, Rocket } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    {
      icon: UserPlus,
      number: '01',
      title: 'Create Your Account',
      description: 'Sign up in minutes and tell us about your project goals—whether it\'s building a home, starting a business, or developing farmland.',
      color: 'bg-emerald-500'
    },
    {
      icon: Search,
      number: '02',
      title: 'Browse Verified Partners',
      description: 'Explore our network of vetted contractors, consultants, and suppliers. Review profiles, ratings, and past projects.',
      color: 'bg-blue-500'
    },
    {
      icon: FileCheck,
      number: '03',
      title: 'Set Milestones & Escrow',
      description: 'Define clear project milestones with your partner. Funds are held in escrow and released only when milestones are verified.',
      color: 'bg-purple-500'
    },
    {
      icon: Rocket,
      number: '04',
      title: 'Track & Build Remotely',
      description: 'Monitor progress in real-time through your dashboard with photos, videos, documents, and instant updates—from anywhere in the world.',
      color: 'bg-orange-500'
    }
  ];

  return (
    <section id="how-it-works" className="py-16 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            How It Works
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            From idea to completion—your remote investment journey in four simple steps.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connection Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-gray-600 to-gray-700" style={{ width: 'calc(100% - 3rem)' }} />
              )}

              <div className="relative bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-emerald-500 transition-all duration-300 h-full">
                {/* Number Badge */}
                <div className={`absolute -top-4 -right-4 ${step.color} text-white size-12 rounded-full flex items-center justify-center font-bold text-lg shadow-lg`}>
                  {step.number}
                </div>

                {/* Icon */}
                <div className="size-14 bg-gray-700 rounded-lg flex items-center justify-center mb-4">
                  <step.icon className="size-7 text-emerald-400" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-gray-300">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-lg text-gray-300 mb-6">
            Ready to start building your future in Ethiopia?
          </p>
          <button
            onClick={() => {
              const element = document.getElementById('cta');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors"
          >
            Get Started Today
            <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
