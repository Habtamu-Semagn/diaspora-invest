const features = [
  {
    category: 'Investment Protection',
    title: 'Verified Local Partners',
    description: 'All contractors, business consultants, legal experts, and suppliers are thoroughly vetted and verified before joining our platform.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800'
  },
  {
    category: 'Investment Protection',
    title: 'Milestone-Based Escrow System',
    description: 'Funds are released only when project milestones are completed and verified by independent inspectors.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800'
  },
  {
    category: 'Investment Protection',
    title: 'Secure Payment Processing',
    description: 'Multiple secure payment options including international wire transfers, cryptocurrency, and local payment methods.',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800'
  },
  {
    category: 'Transparency',
    title: 'Real-Time Progress Tracking',
    description: 'Monitor your project through photos, videos, documents, and KPI updates via a live dashboard accessible 24/7.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800'
  },
  {
    category: 'Support',
    title: 'Legal Compliance Support',
    description: 'Navigate local regulations and requirements with guidance from experienced legal professionals in your target market.',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800'
  },
  {
    category: 'Support',
    title: 'Dedicated Account Manager',
    description: 'Get personalized support with a dedicated account manager who speaks your language and understands your goals.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800'
  },
];

export function Features() {
  return (
    <section id="features" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need to Invest With Confidence
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Our platform provides end-to-end tools and services to ensure your remote investment
            is secure, transparent, and successful from start to finish.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow">
              {/* Image - Larger */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Category Heading */}
                <div className="text-xs font-semibold text-emerald-600 uppercase tracking-wider mb-2">
                  {feature.category}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
