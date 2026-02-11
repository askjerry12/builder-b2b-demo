'use client';
import { useState } from 'react';

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
}

interface TestimonialCarouselProps {
  title: string;
  testimonials: Testimonial[];
}

export default function TestimonialCarousel({
  title = 'Loved by enterprise teams',
  testimonials = [
    { quote: 'FlowStack transformed how our team operates. We reduced onboarding time by 60% and increased deal velocity across the board.', author: 'Sarah Chen', role: 'VP of Operations', company: 'TechCorp Global', avatar: '' },
    { quote: 'The integrations are seamless. We connected our entire stack in under a week and saw ROI within the first month.', author: 'Marcus Johnson', role: 'CTO', company: 'ScaleUp Inc', avatar: '' },
    { quote: 'Finally, a platform that understands B2B complexity. The custom workflows alone saved us 200+ hours per quarter.', author: 'Emily Rodriguez', role: 'Director of Sales', company: 'Apex Industries', avatar: '' },
  ],
}: TestimonialCarouselProps) {
  const [active, setActive] = useState(0);
  const t = testimonials[active];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">{title}</h2>
        <blockquote className="text-xl md:text-2xl text-gray-700 font-medium leading-relaxed">&ldquo;{t.quote}&rdquo;</blockquote>
        <div className="mt-8 flex flex-col items-center">
          <div className="w-12 h-12 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-bold">
            {t.avatar ? <img src={t.avatar} alt={t.author} className="w-12 h-12 rounded-full object-cover" /> : t.author.charAt(0)}
          </div>
          <div className="mt-3 font-semibold text-gray-900">{t.author}</div>
          <div className="text-sm text-gray-500">{t.role}, {t.company}</div>
        </div>
        {testimonials.length > 1 && (
          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setActive(i)} className={`w-2.5 h-2.5 rounded-full transition ${i === active ? 'bg-brand-600' : 'bg-gray-300 hover:bg-gray-400'}`} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
