interface LogoCloudProps {
  title: string;
  logos: { name: string; image: string }[];
  columns: number;
}

export default function LogoCloud({
  title = 'Trusted by industry leaders',
  logos = [
    { name: 'Acme Corp', image: '' },
    { name: 'GlobalTech', image: '' },
    { name: 'Innovate Inc', image: '' },
    { name: 'Nexus Systems', image: '' },
    { name: 'Vertex AI', image: '' },
    { name: 'Quantum Labs', image: '' },
  ],
  columns = 6,
}: LogoCloudProps) {
  return (
    <section className="py-16 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-gray-500 uppercase tracking-wider mb-8">{title}</p>
        <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-${columns} gap-8 items-center justify-items-center`}>
          {logos.map((logo, i) => (
            logo.image ? (
              <img key={i} src={logo.image} alt={logo.name} className="h-8 object-contain opacity-60 hover:opacity-100 transition" />
            ) : (
              <div key={i} className="h-8 flex items-center text-gray-400 font-bold text-lg tracking-tight hover:text-gray-600 transition">
                {logo.name}
              </div>
            )
          ))}
        </div>
      </div>
    </section>
  );
}
