interface Stat {
  number: string;
  label: string;
  prefix: string;
  suffix: string;
}

interface MetricsBarProps {
  stats: Stat[];
  backgroundColor: string;
}

export default function MetricsBar({
  stats = [
    { number: '10,000', label: 'Enterprise Customers', prefix: '', suffix: '+' },
    { number: '99.99', label: 'Uptime SLA', prefix: '', suffix: '%' },
    { number: '150', label: 'Countries Served', prefix: '', suffix: '+' },
    { number: '4.9', label: 'Customer Rating', prefix: '', suffix: '/5' },
  ],
  backgroundColor = '#4f46e5',
}: MetricsBarProps) {
  return (
    <section style={{ backgroundColor }} className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white">
                {stat.prefix}{stat.number}{stat.suffix}
              </div>
              <div className="mt-2 text-sm text-white/70 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
