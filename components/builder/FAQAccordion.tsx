'use client';
import { useState } from 'react';

interface FAQAccordionProps {
  title: string;
  subtitle: string;
  items: { question: string; answer: string }[];
}

export default function FAQAccordion({
  title = 'Frequently asked questions',
  subtitle = 'Everything you need to know about FlowStack.',
  items = [
    { question: 'How does the free trial work?', answer: 'Start with a 14-day free trial on any plan. No credit card required. You get full access to all features during the trial period.' },
    { question: 'Can I change plans later?', answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately and we prorate billing.' },
    { question: 'What integrations do you support?', answer: 'We integrate with 200+ tools including Salesforce, HubSpot, Slack, Jira, and more. We also offer a REST API and webhooks for custom integrations.' },
    { question: 'Is my data secure?', answer: 'Absolutely. We are SOC 2 Type II certified, GDPR compliant, and encrypt all data at rest and in transit. We also offer SSO and SAML for enterprise plans.' },
    { question: 'Do you offer custom contracts?', answer: 'Yes, our Enterprise plan includes custom contracts, SLAs, and dedicated customer success management. Contact our sales team to learn more.' },
  ],
}: FAQAccordionProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{title}</h2>
          <p className="mt-4 text-lg text-gray-600">{subtitle}</p>
        </div>
        <div className="divide-y divide-gray-200">
          {items.map((item, i) => (
            <div key={i}>
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between py-5 text-left">
                <span className="font-medium text-gray-900">{item.question}</span>
                <svg className={`w-5 h-5 text-gray-500 transition-transform ${open === i ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
              </button>
              {open === i && <p className="pb-5 text-gray-600 leading-relaxed">{item.answer}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
