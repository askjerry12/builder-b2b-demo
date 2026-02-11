interface CTASectionProps {
  heading: string;
  description: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  backgroundColor: string;
}

export default function CTASection({
  heading = 'Ready to transform your business?',
  description = 'Join thousands of enterprise teams already using FlowStack to scale their operations.',
  primaryCtaText = 'Start Free Trial',
  primaryCtaLink = '#',
  secondaryCtaText = 'Talk to Sales',
  secondaryCtaLink = '#',
  backgroundColor = '#1e1b4b',
}: CTASectionProps) {
  return (
    <section style={{ backgroundColor }} className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white">{heading}</h2>
        <p className="mt-4 text-lg text-white/70 max-w-2xl mx-auto">{description}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a href={primaryCtaLink} className="bg-white text-gray-900 font-semibold px-8 py-3.5 rounded-lg hover:bg-gray-100 transition text-sm">
            {primaryCtaText}
          </a>
          {secondaryCtaText && (
            <a href={secondaryCtaLink} className="border border-white/30 text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-white/10 transition text-sm">
              {secondaryCtaText}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
