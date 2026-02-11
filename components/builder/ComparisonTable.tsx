interface Plan {
  name: string;
}

interface Feature {
  name: string;
  values: { value: string }[];
}

interface ComparisonTableProps {
  title: string;
  plans: Plan[];
  features: Feature[];
}

export default function ComparisonTable({
  title = 'Compare plans',
  plans = [{ name: 'Starter' }, { name: 'Professional' }, { name: 'Enterprise' }],
  features = [
    { name: 'Team members', values: [{ value: '5' }, { value: '25' }, { value: 'Unlimited' }] },
    { name: 'API calls/month', values: [{ value: '10k' }, { value: '100k' }, { value: 'Unlimited' }] },
    { name: 'Custom integrations', values: [{ value: '—' }, { value: '✓' }, { value: '✓' }] },
    { name: 'Advanced analytics', values: [{ value: '—' }, { value: '✓' }, { value: '✓' }] },
    { name: 'SSO / SAML', values: [{ value: '—' }, { value: '—' }, { value: '✓' }] },
    { name: 'Dedicated CSM', values: [{ value: '—' }, { value: '—' }, { value: '✓' }] },
    { name: 'SLA guarantee', values: [{ value: '—' }, { value: '99.9%' }, { value: '99.99%' }] },
    { name: 'Custom contracts', values: [{ value: '—' }, { value: '—' }, { value: '✓' }] },
  ],
}: ComparisonTableProps) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">{title}</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="py-4 text-left text-sm font-medium text-gray-500 w-1/3">Feature</th>
                {plans.map((plan, i) => (
                  <th key={i} className="py-4 text-center text-sm font-semibold text-gray-900">{plan.name}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {features.map((feature, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="py-4 text-sm text-gray-700 font-medium">{feature.name}</td>
                  {feature.values.map((v, j) => (
                    <td key={j} className={`py-4 text-center text-sm ${v.value === '✓' ? 'text-brand-600 font-bold text-lg' : v.value === '—' ? 'text-gray-300' : 'text-gray-700'}`}>
                      {v.value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
