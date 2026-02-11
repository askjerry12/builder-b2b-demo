'use client';

interface HeroBannerProps {
  headline: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  backgroundImage: string;
  alignment: 'left' | 'center' | 'right';
  darkOverlay: boolean;
}

export default function HeroBanner({
  headline = 'Scale Your Enterprise Operations',
  subtitle = 'The all-in-one platform that helps B2B teams streamline workflows, close deals faster, and deliver exceptional customer experiences.',
  ctaText = 'Start Free Trial',
  ctaLink = '#',
  secondaryCtaText = 'Book a Demo',
  secondaryCtaLink = '#',
  backgroundImage = '',
  alignment = 'center',
  darkOverlay = true,
}: HeroBannerProps) {
  const alignClass = { left: 'text-left items-start', center: 'text-center items-center', right: 'text-right items-end' }[alignment];
  const hasBg = !!backgroundImage;

  return (
    <section
      className={`relative py-24 md:py-32 ${hasBg ? '' : 'bg-gradient-to-br from-brand-950 via-brand-900 to-brand-800'}`}
      style={hasBg ? { backgroundImage: `url(${backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}
    >
      {hasBg && darkOverlay && <div className="absolute inset-0 bg-black/60" />}
      <div className={`relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col ${alignClass}`}>
        <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-tight">{headline}</h1>
        <p className="mt-6 text-lg md:text-xl text-white/80 max-w-2xl">{subtitle}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href={ctaLink} className="bg-white text-brand-700 font-semibold px-8 py-3.5 rounded-lg hover:bg-gray-100 transition text-sm">
            {ctaText}
          </a>
          <a href={secondaryCtaLink} className="border border-white/30 text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-white/10 transition text-sm">
            {secondaryCtaText}
          </a>
        </div>
      </div>
    </section>
  );
}
