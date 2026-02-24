import { ShieldAlert, EyeOff, Clock, Users } from 'lucide-react';

export function Problem() {
  const problems = [
    {
      icon: ShieldAlert,
      title: 'Fraud & Scams',
      description: 'Investors lose thousands to unverified contractors and middlemen with no accountability.',
      color: 'bg-red-500'
    },
    {
      icon: EyeOff,
      title: 'Zero Transparency',
      description: 'No way to track progress or verify if funds are being used properly for projects.',
      color: 'bg-orange-500'
    },
    {
      icon: Clock,
      title: 'Poor Execution',
      description: 'Projects delayed indefinitely or abandoned halfway through with no recourse.',
      color: 'bg-amber-500'
    },
    {
      icon: Users,
      title: 'Informal Networks',
      description: 'Relying on family and friends without contracts, milestones, or legal protection.',
      color: 'bg-yellow-500'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-72 h-72 bg-red-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-500 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-8 tracking-tight">
            The Problem Diaspora<br className="hidden sm:block" /> Investors Face
          </h2>
          <p className="text-xl sm:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-light">
            Millions of Ethiopians abroad want to invest back home, but the current system is broken.
            Sending money through informal channels leads to devastating losses and broken dreams.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-10 shadow-sm border border-gray-100 hover:shadow-2xl hover:border-red-200 transition-all duration-500 hover:-translate-y-2"
            >
              <div className="flex items-start gap-6">
                <div className={`size-16 ${problem.color} rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <problem.icon className="size-8 text-white" />
                </div>
                <div className="pt-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-red-700 transition-colors">
                    {problem.title}
                  </h3>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {problem.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Impact Statement */}
        <div className="mt-20 text-center">
          <p className="text-gray-500 text-sm uppercase tracking-[0.2em] font-medium">
            These challenges affect thousands of diaspora investors every year
          </p>
        </div>
      </div>
    </section>
  );
}
