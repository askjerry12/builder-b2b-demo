'use client';

interface Tier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: { feature: string }[];
  ctaText: string;
  highlighted: boolean;
}

interface PricingTableProps {
  title: string;
  subtitle: string;
  tiers: Tier[];
}

export default function PricingTable({
  title = 'Simple, transparent pricing',
  subtitle = 'Choose the plan that fits your team. All plans include a 14-day free trial.',
  tiers = [
    { name: 'Starter', price: '$49', period: '/mo', description: 'For small teams getting started', features: [{ feature: '5 team members' }, { feature: '10k API calls/mo' }, { feature: 'Email support' }, { feature: 'Basic analytics' }], ctaText: 'Start Free Trial', highlighted: false },
    { name: 'Professional', price: '$149', period: '/mo', description: 'For growing businesses', features: [{ feature: '25 team members' }, { feature: '100k API calls/mo' }, { feature: 'Priority support' }, { feature: 'Advanced analytics' }, { feature: 'Custom integrations' }], ctaText: 'Start Free Trial', highlighted: true },
    { name: 'Enterprise', price: 'Custom', period: '', description: 'For large organizations', features: [{ feature: 'Unlimited members' }, { feature: 'Unlimited API calls' }, { feature: 'Dedicated CSM' }, { feature: 'SLA guarantee' }, { feature: 'SSO & SAML' }, { feature: 'Custom contracts' }], ctaText: 'Contact Sales', highlighted: false },
  ],
}: PricingTableProps) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{title}</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">{subtitle}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {tiers.map((tier, i) => (
            <div key={i} className={`rounded-2xl p-8 ${tier.highlighted ? 'bg-brand-600 text-white ring-4 ring-brand-200 scale-105' : 'bg-gray-50 text-gray-900'}`}>
              <h3 className="text-lg font-semibold">{tier.name}</h3>
              <p className={`mt-1 text-sm ${tier.highlighted ? 'text-brand-100' : 'text-gray-500'}`}>{tier.description}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-bold">{tier.price}</span>
                <span className={`text-sm ${tier.highlighted ? 'text-brand-200' : 'text-gray-500'}`}>{tier.period}</span>
              </div>
              <ul className="mt-8 space-y-3">
                {tier.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm">
                    <svg className={`w-5 h-5 flex-shrink-0 ${tier.highlighted ? 'text-brand-200' : 'text-brand-600'}`} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                    {f.feature}
                  </li>
                ))}
              </ul>
              <a href="#" className={`mt-8 block text-center py-3 rounded-lg font-semibold text-sm transition ${tier.highlighted ? 'bg-white text-brand-700 hover:bg-gray-100' : 'bg-brand-600 text-white hover:bg-brand-700'}`}>
                {tier.ctaText}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
