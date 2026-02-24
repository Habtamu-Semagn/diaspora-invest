import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

export function FAQ() {
  const faqs = [
    {
      question: "How does the escrow system work?",
      answer: "Your investment funds are held in a secure escrow account managed by licensed financial institutions. Funds are only released to service providers when you approve completed milestones. This ensures your money is never at risk and contractors are paid fairly for verified work."
    },
    {
      question: "What types of projects can I invest in?",
      answer: "We support a wide range of investments including home construction, land purchase, business establishment (restaurants, shops, manufacturing), farm development, industrial projects, and general asset acquisition. Each project type has specialized verified partners to ensure expertise."
    },
    {
      question: "How are local partners verified?",
      answer: "All partners go through a rigorous vetting process including background checks, credential verification, reference checks, past project reviews, and legal compliance verification. We also conduct ongoing performance monitoring and collect feedback from investors."
    },
    {
      question: "Can I visit my project in person?",
      answer: "Absolutely! While our platform is designed for remote management, you're welcome to visit your project at any time. We can also arrange guided site visits and coordinate with your local partners for inspections."
    },
    {
      question: "What happens if there's a dispute?",
      answer: "We have a structured dispute resolution process. Our mediation team reviews documentation, inspects work if needed, and facilitates resolution between all parties. Your escrow funds remain protected until disputes are fairly resolved."
    },
    {
      question: "How much does the platform cost?",
      answer: "We charge a transparent project management fee of 2-5% of total project value (varies by project size and complexity) plus small escrow transaction fees. There are no hidden costs, and all fees are clearly outlined before you start any project."
    },
    {
      question: "How do I track my project progress?",
      answer: "Your personal dashboard provides 24/7 access to project updates including photos, videos, documents, financial breakdowns, milestone status, and direct messaging with your partners. You'll receive automatic notifications for all significant updates."
    },
    {
      question: "Is my investment insured?",
      answer: "Yes, all projects can be covered by project insurance policies that protect against construction delays, material issues, and other risks. We work with reputable insurance providers to offer comprehensive coverage options."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept international wire transfers, major credit/debit cards, and popular digital payment platforms. We also integrate with local Ethiopian banking systems for seamless fund transfers to verified partners."
    },
    {
      question: "How long does a typical project take?",
      answer: "Timeline varies by project type: home construction typically takes 6-12 months, business setup 2-6 months, farm development 3-9 months. Your dashboard provides real-time timeline tracking and milestone completion estimates."
    }
  ];

  return (
    <section id="faq" className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600">
            Everything you need to know about investing through our platform.
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-gray-50 border border-gray-200 rounded-lg px-6"
            >
              <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-emerald-600">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 pt-2 pb-4">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-8 text-center p-8 bg-gradient-to-br from-emerald-50 to-blue-50 rounded-2xl border border-emerald-100">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Still have questions?
          </h3>
          <p className="text-gray-600 mb-4">
            Our support team is here to help you understand how the platform works.
          </p>
          <button className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
            Contact Support
            <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
