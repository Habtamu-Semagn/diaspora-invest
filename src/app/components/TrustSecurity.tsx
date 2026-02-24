import { Shield, Lock, CheckCircle2, FileCheck, Eye, AlertCircle } from 'lucide-react';

export function TrustSecurity() {
  const trustFeatures = [
    {
      icon: Shield,
      title: 'Bank-Grade Security',
      description: 'Your funds and data are protected with 256-bit encryption and multi-factor authentication.'
    },
    {
      icon: CheckCircle2,
      title: 'Verified Partner Network',
      description: 'All service providers undergo background checks, credential verification, and performance reviews.'
    },
    {
      icon: Lock,
      title: 'Escrow Protection',
      description: 'Funds are held in secure escrow accounts and released only upon milestone completion and approval.'
    },
    {
      icon: FileCheck,
      title: 'Legal Contracts',
      description: 'Every project includes legally binding contracts with clear terms, deliverables, and dispute resolution.'
    },
    {
      icon: Eye,
      title: 'Transparent Operations',
      description: 'Complete visibility into every transaction, milestone, and project activity through your dashboard.'
    },
    {
      icon: AlertCircle,
      title: 'Dispute Resolution',
      description: 'Fair mediation process and support team available to resolve any issues that arise during execution.'
    }
  ];

  return (
    <section id="trust" className="py-16 bg-gradient-to-br from-emerald-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Your Investment Is Protected at Every Step
            </h2>

            <p className="text-lg text-gray-600 mb-8">
              We've built multiple layers of security, verification, and transparency into our platform
              to ensure you can invest with complete peace of mind.
            </p>

            <div className="space-y-4">
              {trustFeatures.map((feature, index) => (
                <div key={index} className="flex gap-4 items-start bg-white p-4 rounded-lg border border-gray-200">
                  <div className="size-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon className="size-5 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Image & Stats */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1771350386143-20e64673331e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxFdGhpb3BpYSUyMGxhbmRzY2FwZSUyMGNpdHlzY2FwZXxlbnwxfHx8fDE3NzE4NTg3MzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Ethiopia cityscape"
                className="w-full h-[500px] object-cover"
              />
            </div>

            {/* Floating Stats Cards */}
            <div className="absolute top-6 right-6 bg-white p-4 rounded-xl shadow-xl">
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-600">100%</div>
                <div className="text-xs text-gray-600">Verified Partners</div>
              </div>
            </div>

            <div className="absolute bottom-6 left-6 bg-white p-4 rounded-xl shadow-xl">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">$0</div>
                <div className="text-xs text-gray-600">Fraud Loss Rate</div>
              </div>
            </div>

            <div className="absolute top-1/2 -right-6 bg-white p-6 rounded-xl shadow-xl">
              <div className="flex items-center gap-3">
                <Shield className="size-10 text-emerald-600" />
                <div>
                  <div className="text-lg font-bold text-gray-900">Fully Insured</div>
                  <div className="text-xs text-gray-600">Every Project Protected</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
