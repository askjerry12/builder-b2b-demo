'use client';

interface FeatureShowcaseProps {
  icon: string;
  title: string;
  description: string;
  layout: 'imageLeft' | 'imageRight';
  image: string;
  bulletPoints: { text: string }[];
}

export default function FeatureShowcase({
  icon = '⚡',
  title = 'Built for Enterprise Scale',
  description = 'Handle millions of transactions with our battle-tested infrastructure. 99.99% uptime SLA backed by our engineering team.',
  layout = 'imageRight',
  image = '',
  bulletPoints = [{ text: 'Auto-scaling infrastructure' }, { text: 'Global CDN distribution' }, { text: 'Real-time monitoring' }],
}: FeatureShowcaseProps) {
  const imgPlaceholder = (
    <div className="bg-gradient-to-br from-brand-100 to-brand-200 rounded-2xl aspect-[4/3] flex items-center justify-center">
      <div className="text-6xl">{icon}</div>
    </div>
  );

  const content = (
    <div className="flex flex-col justify-center">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-2xl md:text-3xl font-bold text-gray-900">{title}</h3>
      <p className="mt-4 text-lg text-gray-600 leading-relaxed">{description}</p>
      {bulletPoints.length > 0 && (
        <ul className="mt-6 space-y-3">
          {bulletPoints.map((bp, i) => (
            <li key={i} className="flex items-center gap-3 text-gray-700">
              <svg className="w-5 h-5 text-brand-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
              {bp.text}
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  const img = image ? (
    <img src={image} alt={title} className="rounded-2xl w-full object-cover aspect-[4/3]" />
  ) : imgPlaceholder;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid md:grid-cols-2 gap-12 md:gap-16 items-center ${layout === 'imageLeft' ? '' : 'md:[&>*:first-child]:order-2'}`}>
          {img}
          {content}
        </div>
      </div>
    </section>
  );
}
