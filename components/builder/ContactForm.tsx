'use client';

interface Field {
  label: string;
  type: string;
  placeholder: string;
  required: boolean;
}

interface ContactFormProps {
  title: string;
  subtitle: string;
  fields: Field[];
  submitText: string;
}

export default function ContactForm({
  title = 'Get in touch',
  subtitle = 'Fill out the form below and our team will get back to you within 24 hours.',
  fields = [
    { label: 'Full Name', type: 'text', placeholder: 'John Smith', required: true },
    { label: 'Work Email', type: 'email', placeholder: 'john@company.com', required: true },
    { label: 'Company', type: 'text', placeholder: 'Acme Corp', required: true },
    { label: 'Message', type: 'textarea', placeholder: 'Tell us about your needs...', required: false },
  ],
  submitText = 'Send Message',
}: ContactFormProps) {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{title}</h2>
          <p className="mt-4 text-lg text-gray-600">{subtitle}</p>
        </div>
        <form onSubmit={(e) => e.preventDefault()} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 space-y-6">
          {fields.map((field, i) => (
            <div key={i}>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">{field.label}{field.required && <span className="text-red-500 ml-0.5">*</span>}</label>
              {field.type === 'textarea' ? (
                <textarea placeholder={field.placeholder} rows={4} className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition" />
              ) : (
                <input type={field.type} placeholder={field.placeholder} className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition" />
              )}
            </div>
          ))}
          <button type="submit" className="w-full bg-brand-600 text-white font-semibold py-3 rounded-lg hover:bg-brand-700 transition text-sm">
            {submitText}
          </button>
        </form>
      </div>
    </section>
  );
}
