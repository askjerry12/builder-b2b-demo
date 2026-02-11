"use client";
import HeroBanner from "./builder/HeroBanner";
import LogoCloud from "./builder/LogoCloud";
import MetricsBar from "./builder/MetricsBar";
import FeatureShowcase from "./builder/FeatureShowcase";
import IntegrationGrid from "./builder/IntegrationGrid";
import TestimonialCarousel from "./builder/TestimonialCarousel";
import PricingTable from "./builder/PricingTable";
import FAQAccordion from "./builder/FAQAccordion";
import CTASection from "./builder/CTASection";

export default function FallbackHome() {
  return (
    <>
      <HeroBanner
        headline="Scale Your Enterprise Operations"
        subtitle="The all-in-one platform that helps B2B teams streamline workflows, close deals faster, and deliver exceptional customer experiences."
        ctaText="Start Free Trial"
        ctaLink="#"
        secondaryCtaText="Book a Demo"
        secondaryCtaLink="#"
        backgroundImage=""
        alignment="center"
        darkOverlay={true}
      />
      <LogoCloud
        title="Trusted by 10,000+ enterprise teams worldwide"
        logos={[
          { name: "Acme Corp", image: "" },
          { name: "GlobalTech", image: "" },
          { name: "Innovate Inc", image: "" },
          { name: "Nexus Systems", image: "" },
          { name: "Vertex AI", image: "" },
          { name: "Quantum Labs", image: "" },
        ]}
        columns={6}
      />
      <MetricsBar
        stats={[
          { number: "10,000", label: "Enterprise Customers", prefix: "", suffix: "+" },
          { number: "99.99", label: "Uptime SLA", prefix: "", suffix: "%" },
          { number: "150", label: "Countries Served", prefix: "", suffix: "+" },
          { number: "4.9", label: "Customer Rating", prefix: "", suffix: "/5" },
        ]}
        backgroundColor="#4f46e5"
      />
      <FeatureShowcase
        icon="⚡"
        title="Built for Enterprise Scale"
        description="Handle millions of transactions with our battle-tested infrastructure. 99.99% uptime SLA backed by our engineering team."
        layout="imageRight"
        image=""
        bulletPoints={[{ text: "Auto-scaling infrastructure" }, { text: "Global CDN distribution" }, { text: "Real-time monitoring & alerting" }]}
      />
      <FeatureShowcase
        icon="🔐"
        title="Enterprise-Grade Security"
        description="SOC 2 Type II certified with end-to-end encryption. Your data is protected by the same standards used by Fortune 500 companies."
        layout="imageLeft"
        image=""
        bulletPoints={[{ text: "SOC 2 Type II certified" }, { text: "GDPR & CCPA compliant" }, { text: "SSO & SAML support" }]}
      />
      <IntegrationGrid
        title="Connects with your entire stack"
        subtitle="200+ integrations to streamline your workflows."
        integrations={[
          { icon: "💼", name: "Salesforce", description: "Sync deals, contacts, and accounts in real-time", category: "CRM" },
          { icon: "💬", name: "Slack", description: "Get notifications and updates in your channels", category: "Communication" },
          { icon: "📋", name: "Jira", description: "Track issues and manage sprints seamlessly", category: "Project Management" },
          { icon: "📊", name: "HubSpot", description: "Automate marketing and sales workflows", category: "Marketing" },
          { icon: "📁", name: "Google Workspace", description: "Connect docs, sheets, and calendar", category: "Productivity" },
          { icon: "🔒", name: "Okta", description: "Enterprise SSO and identity management", category: "Security" },
          { icon: "💳", name: "Stripe", description: "Manage billing and subscriptions", category: "Payments" },
          { icon: "📈", name: "Snowflake", description: "Sync data to your warehouse", category: "Analytics" },
        ]}
      />
      <TestimonialCarousel
        title="Loved by enterprise teams"
        testimonials={[
          { quote: "FlowStack transformed how our team operates. We reduced onboarding time by 60% and increased deal velocity across the board.", author: "Sarah Chen", role: "VP of Operations", company: "TechCorp Global", avatar: "" },
          { quote: "The integrations are seamless. We connected our entire stack in under a week and saw ROI within the first month.", author: "Marcus Johnson", role: "CTO", company: "ScaleUp Inc", avatar: "" },
          { quote: "Finally, a platform that understands B2B complexity. The custom workflows alone saved us 200+ hours per quarter.", author: "Emily Rodriguez", role: "Director of Sales", company: "Apex Industries", avatar: "" },
        ]}
      />
      <PricingTable
        title="Simple, transparent pricing"
        subtitle="Choose the plan that fits your team. All plans include a 14-day free trial."
        tiers={[
          { name: "Starter", price: "$49", period: "/mo", description: "For small teams getting started", features: [{ feature: "5 team members" }, { feature: "10k API calls/mo" }, { feature: "Email support" }, { feature: "Basic analytics" }], ctaText: "Start Free Trial", highlighted: false },
          { name: "Professional", price: "$149", period: "/mo", description: "For growing businesses", features: [{ feature: "25 team members" }, { feature: "100k API calls/mo" }, { feature: "Priority support" }, { feature: "Advanced analytics" }, { feature: "Custom integrations" }], ctaText: "Start Free Trial", highlighted: true },
          { name: "Enterprise", price: "Custom", period: "", description: "For large organizations", features: [{ feature: "Unlimited members" }, { feature: "Unlimited API calls" }, { feature: "Dedicated CSM" }, { feature: "SLA guarantee" }, { feature: "SSO & SAML" }, { feature: "Custom contracts" }], ctaText: "Contact Sales", highlighted: false },
        ]}
      />
      <FAQAccordion
        title="Frequently asked questions"
        subtitle="Everything you need to know about FlowStack."
        items={[
          { question: "How does the free trial work?", answer: "Start with a 14-day free trial on any plan. No credit card required. You get full access to all features during the trial period." },
          { question: "Can I change plans later?", answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately and we prorate billing." },
          { question: "What integrations do you support?", answer: "We integrate with 200+ tools including Salesforce, HubSpot, Slack, Jira, and more. We also offer a REST API and webhooks for custom integrations." },
          { question: "Is my data secure?", answer: "Absolutely. We are SOC 2 Type II certified, GDPR compliant, and encrypt all data at rest and in transit." },
          { question: "Do you offer custom contracts?", answer: "Yes, our Enterprise plan includes custom contracts, SLAs, and dedicated customer success management. Contact our sales team to learn more." },
        ]}
      />
      <CTASection
        heading="Ready to transform your business?"
        description="Join thousands of enterprise teams already using FlowStack to scale their operations."
        primaryCtaText="Start Free Trial"
        primaryCtaLink="#"
        secondaryCtaText="Talk to Sales"
        secondaryCtaLink="#"
        backgroundColor="#1e1b4b"
      />
    </>
  );
}
