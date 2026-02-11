interface Integration {
  icon: string;
  name: string;
  description: string;
  category: string;
}

interface IntegrationGridProps {
  title: string;
  subtitle: string;
  integrations: Integration[];
}

export default function IntegrationGrid({
  title = 'Connects with your entire stack',
  subtitle = '200+ integrations to streamline your workflows.',
  integrations = [
    { icon: '💼', name: 'Salesforce', description: 'Sync deals, contacts, and accounts in real-time', category: 'CRM' },
    { icon: '💬', name: 'Slack', description: 'Get notifications and updates in your channels', category: 'Communication' },
    { icon: '📋', name: 'Jira', description: 'Track issues and manage sprints seamlessly', category: 'Project Management' },
    { icon: '📊', name: 'HubSpot', description: 'Automate marketing and sales workflows', category: 'Marketing' },
    { icon: '📁', name: 'Google Workspace', description: 'Connect docs, sheets, and calendar', category: 'Productivity' },
    { icon: '🔒', name: 'Okta', description: 'Enterprise SSO and identity management', category: 'Security' },
    { icon: '💳', name: 'Stripe', description: 'Manage billing and subscriptions', category: 'Payments' },
    { icon: '📈', name: 'Snowflake', description: 'Sync data to your warehouse', category: 'Analytics' },
  ],
}: IntegrationGridProps) {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{title}</h2>
          <p className="mt-4 text-lg text-gray-600">{subtitle}</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {integrations.map((integ, i) => (
            <div key={i} className="bg-white rounded-xl p-6 hover:shadow-lg transition group border border-gray-100">
              <div className="text-3xl mb-3">{integ.icon}</div>
              <span className="text-xs font-medium text-brand-600 uppercase tracking-wider">{integ.category}</span>
              <h3 className="mt-1 font-semibold text-gray-900">{integ.name}</h3>
              <p className="mt-2 text-sm text-gray-500">{integ.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
