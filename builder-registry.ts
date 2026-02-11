"use client";
import "@builder.io/widgets";
import { builder, Builder } from "@builder.io/react";

import HeroBanner from "./components/builder/HeroBanner";
import PricingTable from "./components/builder/PricingTable";
import FeatureShowcase from "./components/builder/FeatureShowcase";
import TestimonialCarousel from "./components/builder/TestimonialCarousel";
import LogoCloud from "./components/builder/LogoCloud";
import MetricsBar from "./components/builder/MetricsBar";
import CTASection from "./components/builder/CTASection";
import FAQAccordion from "./components/builder/FAQAccordion";
import IntegrationGrid from "./components/builder/IntegrationGrid";
import AnnouncementBar from "./components/builder/AnnouncementBar";
import ComparisonTable from "./components/builder/ComparisonTable";
import ContactForm from "./components/builder/ContactForm";
import DataBoundCard from "./components/builder/DataBoundCard";

builder.init(process.env.NEXT_PUBLIC_BUILDER_API_KEY!);

// ---------------------------------------------------------------------------
// Design Tokens — B2B SaaS brand
// ---------------------------------------------------------------------------
Builder.register("editor.settings", {
  styleStrictMode: false,
  allowOverridingTokens: true,
  models: ["page"],
  designTokens: {
    colors: [
      { name: "Primary", value: "var(--color-primary, #4f46e5)" },
      { name: "Primary Dark", value: "var(--color-primary-dark, #4338ca)" },
      { name: "Primary Light", value: "var(--color-primary-light, #818cf8)" },
      { name: "Secondary", value: "var(--color-secondary, #ffffff)" },
      { name: "Accent", value: "var(--color-accent, #06b6d4)" },
      { name: "Background", value: "var(--color-background, #ffffff)" },
      { name: "Surface", value: "var(--color-surface, #f9fafb)" },
      { name: "Text Primary", value: "var(--color-text-primary, #111827)" },
      { name: "Text Secondary", value: "var(--color-text-secondary, #6b7280)" },
      { name: "Border", value: "var(--color-border, #e5e7eb)" },
      { name: "Success", value: "var(--color-success, #10b981)" },
      { name: "Warning", value: "var(--color-warning, #f59e0b)" },
      { name: "Error", value: "var(--color-error, #ef4444)" },
    ],
    spacing: [
      { name: "xs", value: "4px" },
      { name: "sm", value: "8px" },
      { name: "md", value: "16px" },
      { name: "lg", value: "24px" },
      { name: "xl", value: "32px" },
      { name: "2xl", value: "48px" },
      { name: "3xl", value: "64px" },
      { name: "4xl", value: "96px" },
    ],
    fontFamily: [
      { name: "Sans", value: "Inter, system-ui, -apple-system, sans-serif" },
      { name: "Mono", value: "ui-monospace, SFMono-Regular, monospace" },
    ],
    fontSize: [
      { name: "xs", value: "0.75rem" },
      { name: "sm", value: "0.875rem" },
      { name: "base", value: "1rem" },
      { name: "lg", value: "1.125rem" },
      { name: "xl", value: "1.25rem" },
      { name: "2xl", value: "1.5rem" },
      { name: "3xl", value: "1.875rem" },
      { name: "4xl", value: "2.25rem" },
      { name: "5xl", value: "3rem" },
    ],
  },
});

// ---------------------------------------------------------------------------
// Component Registrations
// ---------------------------------------------------------------------------

Builder.registerComponent(HeroBanner, {
  name: "HeroBanner",
  inputs: [
    { name: "headline", type: "string", defaultValue: "Scale Your Enterprise Operations" },
    { name: "subtitle", type: "string", defaultValue: "The all-in-one platform that helps B2B teams streamline workflows, close deals faster, and deliver exceptional customer experiences." },
    { name: "ctaText", type: "string", defaultValue: "Start Free Trial" },
    { name: "ctaLink", type: "url", defaultValue: "#" },
    { name: "secondaryCtaText", type: "string", defaultValue: "Book a Demo" },
    { name: "secondaryCtaLink", type: "url", defaultValue: "#" },
    { name: "backgroundImage", type: "file", allowedFileTypes: ["jpeg", "jpg", "png", "webp"] },
    { name: "alignment", type: "string", enum: ["left", "center", "right"], defaultValue: "center" },
    { name: "darkOverlay", type: "boolean", defaultValue: true },
  ],
});

Builder.registerComponent(PricingTable, {
  name: "PricingTable",
  inputs: [
    { name: "title", type: "string", defaultValue: "Simple, transparent pricing" },
    { name: "subtitle", type: "string", defaultValue: "Choose the plan that fits your team. All plans include a 14-day free trial." },
    {
      name: "tiers",
      type: "list",
      defaultValue: [
        { name: "Starter", price: "$49", period: "/mo", description: "For small teams getting started", features: [{ feature: "5 team members" }, { feature: "10k API calls/mo" }, { feature: "Email support" }], ctaText: "Start Free Trial", highlighted: false },
        { name: "Professional", price: "$149", period: "/mo", description: "For growing businesses", features: [{ feature: "25 team members" }, { feature: "100k API calls/mo" }, { feature: "Priority support" }, { feature: "Advanced analytics" }], ctaText: "Start Free Trial", highlighted: true },
        { name: "Enterprise", price: "Custom", period: "", description: "For large organizations", features: [{ feature: "Unlimited members" }, { feature: "Unlimited API calls" }, { feature: "Dedicated CSM" }, { feature: "SSO & SAML" }], ctaText: "Contact Sales", highlighted: false },
      ],
      subFields: [
        { name: "name", type: "string", required: true },
        { name: "price", type: "string", required: true },
        { name: "period", type: "string" },
        { name: "description", type: "string" },
        { name: "features", type: "list", subFields: [{ name: "feature", type: "string" }] },
        { name: "ctaText", type: "string", defaultValue: "Get Started" },
        { name: "highlighted", type: "boolean", defaultValue: false },
      ],
    },
  ],
});

Builder.registerComponent(FeatureShowcase, {
  name: "FeatureShowcase",
  inputs: [
    { name: "icon", type: "string", defaultValue: "⚡" },
    { name: "title", type: "string", defaultValue: "Built for Enterprise Scale" },
    { name: "description", type: "longText", defaultValue: "Handle millions of transactions with our battle-tested infrastructure. 99.99% uptime SLA backed by our engineering team." },
    { name: "layout", type: "string", enum: ["imageLeft", "imageRight"], defaultValue: "imageRight" },
    { name: "image", type: "file", allowedFileTypes: ["jpeg", "jpg", "png", "webp"] },
    { name: "bulletPoints", type: "list", subFields: [{ name: "text", type: "string" }], defaultValue: [{ text: "Auto-scaling infrastructure" }, { text: "Global CDN distribution" }, { text: "Real-time monitoring" }] },
  ],
});

Builder.registerComponent(TestimonialCarousel, {
  name: "TestimonialCarousel",
  inputs: [
    { name: "title", type: "string", defaultValue: "Loved by enterprise teams" },
    {
      name: "testimonials",
      type: "list",
      defaultValue: [
        { quote: "FlowStack transformed how our team operates. We reduced onboarding time by 60%.", author: "Sarah Chen", role: "VP of Operations", company: "TechCorp Global", avatar: "" },
        { quote: "The integrations are seamless. We saw ROI within the first month.", author: "Marcus Johnson", role: "CTO", company: "ScaleUp Inc", avatar: "" },
      ],
      subFields: [
        { name: "quote", type: "longText", required: true },
        { name: "author", type: "string", required: true },
        { name: "role", type: "string" },
        { name: "company", type: "string" },
        { name: "avatar", type: "file", allowedFileTypes: ["jpeg", "jpg", "png", "webp"] },
      ],
    },
  ],
});

Builder.registerComponent(LogoCloud, {
  name: "LogoCloud",
  inputs: [
    { name: "title", type: "string", defaultValue: "Trusted by industry leaders" },
    {
      name: "logos",
      type: "list",
      defaultValue: [{ name: "Acme Corp", image: "" }, { name: "GlobalTech", image: "" }, { name: "Innovate Inc", image: "" }, { name: "Nexus Systems", image: "" }, { name: "Vertex AI", image: "" }, { name: "Quantum Labs", image: "" }],
      subFields: [
        { name: "name", type: "string" },
        { name: "image", type: "file", allowedFileTypes: ["jpeg", "jpg", "png", "svg", "webp"] },
      ],
    },
    { name: "columns", type: "number", defaultValue: 6 },
  ],
});

Builder.registerComponent(MetricsBar, {
  name: "MetricsBar",
  inputs: [
    {
      name: "stats",
      type: "list",
      defaultValue: [
        { number: "10,000", label: "Enterprise Customers", prefix: "", suffix: "+" },
        { number: "99.99", label: "Uptime SLA", prefix: "", suffix: "%" },
        { number: "150", label: "Countries Served", prefix: "", suffix: "+" },
        { number: "4.9", label: "Customer Rating", prefix: "", suffix: "/5" },
      ],
      subFields: [
        { name: "number", type: "string", required: true },
        { name: "label", type: "string", required: true },
        { name: "prefix", type: "string" },
        { name: "suffix", type: "string" },
      ],
    },
    { name: "backgroundColor", type: "color", defaultValue: "#4f46e5" },
  ],
});

Builder.registerComponent(CTASection, {
  name: "CTASection",
  inputs: [
    { name: "heading", type: "string", defaultValue: "Ready to transform your business?" },
    { name: "description", type: "string", defaultValue: "Join thousands of enterprise teams already using FlowStack to scale their operations." },
    { name: "primaryCtaText", type: "string", defaultValue: "Start Free Trial" },
    { name: "primaryCtaLink", type: "url", defaultValue: "#" },
    { name: "secondaryCtaText", type: "string", defaultValue: "Talk to Sales" },
    { name: "secondaryCtaLink", type: "url", defaultValue: "#" },
    { name: "backgroundColor", type: "color", defaultValue: "#1e1b4b" },
  ],
});

Builder.registerComponent(FAQAccordion, {
  name: "FAQAccordion",
  inputs: [
    { name: "title", type: "string", defaultValue: "Frequently asked questions" },
    { name: "subtitle", type: "string", defaultValue: "Everything you need to know about FlowStack." },
    {
      name: "items",
      type: "list",
      defaultValue: [
        { question: "How does the free trial work?", answer: "Start with a 14-day free trial on any plan. No credit card required." },
        { question: "Can I change plans later?", answer: "Yes, you can upgrade or downgrade your plan at any time." },
        { question: "What integrations do you support?", answer: "We integrate with 200+ tools including Salesforce, HubSpot, Slack, and more." },
      ],
      subFields: [
        { name: "question", type: "string", required: true },
        { name: "answer", type: "longText", required: true },
      ],
    },
  ],
});

Builder.registerComponent(IntegrationGrid, {
  name: "IntegrationGrid",
  inputs: [
    { name: "title", type: "string", defaultValue: "Connects with your entire stack" },
    { name: "subtitle", type: "string", defaultValue: "200+ integrations to streamline your workflows." },
    {
      name: "integrations",
      type: "list",
      defaultValue: [
        { icon: "💼", name: "Salesforce", description: "Sync deals and contacts in real-time", category: "CRM" },
        { icon: "💬", name: "Slack", description: "Get notifications in your channels", category: "Communication" },
        { icon: "📋", name: "Jira", description: "Track issues and manage sprints", category: "Project Management" },
        { icon: "📊", name: "HubSpot", description: "Automate marketing workflows", category: "Marketing" },
      ],
      subFields: [
        { name: "icon", type: "string", defaultValue: "🔧" },
        { name: "name", type: "string", required: true },
        { name: "description", type: "string" },
        { name: "category", type: "string" },
      ],
    },
  ],
});

Builder.registerComponent(AnnouncementBar, {
  name: "AnnouncementBar",
  inputs: [
    { name: "message", type: "string", defaultValue: "🚀 FlowStack 3.0 is here — now with AI-powered workflows." },
    { name: "linkText", type: "string", defaultValue: "Learn more →" },
    { name: "linkUrl", type: "url", defaultValue: "#" },
    { name: "backgroundColor", type: "color", defaultValue: "#4f46e5" },
    { name: "dismissible", type: "boolean", defaultValue: true },
  ],
});

Builder.registerComponent(ComparisonTable, {
  name: "ComparisonTable",
  inputs: [
    { name: "title", type: "string", defaultValue: "Compare plans" },
    {
      name: "plans",
      type: "list",
      defaultValue: [{ name: "Starter" }, { name: "Professional" }, { name: "Enterprise" }],
      subFields: [{ name: "name", type: "string", required: true }],
    },
    {
      name: "features",
      type: "list",
      defaultValue: [
        { name: "Team members", values: [{ value: "5" }, { value: "25" }, { value: "Unlimited" }] },
        { name: "API calls/month", values: [{ value: "10k" }, { value: "100k" }, { value: "Unlimited" }] },
        { name: "SSO / SAML", values: [{ value: "—" }, { value: "—" }, { value: "✓" }] },
      ],
      subFields: [
        { name: "name", type: "string", required: true },
        { name: "values", type: "list", subFields: [{ name: "value", type: "string" }] },
      ],
    },
  ],
});

Builder.registerComponent(DataBoundCard, {
  name: "DataBoundCard",
  inputs: [
    { name: "title", type: "string", defaultValue: "Card Title", helperText: "Bind this to API data for dynamic content" },
    { name: "description", type: "longText", defaultValue: "Card description goes here." },
    { name: "imageUrl", type: "file", allowedFileTypes: ["jpeg", "jpg", "png", "webp"], helperText: "Upload or bind to an API image URL" },
    { name: "linkUrl", type: "url", defaultValue: "#" },
    { name: "linkText", type: "string", defaultValue: "Learn more" },
    { name: "category", type: "string", defaultValue: "Guide" },
  ],
});

Builder.registerComponent(ContactForm, {
  name: "ContactForm",
  inputs: [
    { name: "title", type: "string", defaultValue: "Get in touch" },
    { name: "subtitle", type: "string", defaultValue: "Fill out the form below and our team will get back to you within 24 hours." },
    {
      name: "fields",
      type: "list",
      defaultValue: [
        { label: "Full Name", type: "text", placeholder: "John Smith", required: true },
        { label: "Work Email", type: "email", placeholder: "john@company.com", required: true },
        { label: "Company", type: "text", placeholder: "Acme Corp", required: true },
        { label: "Message", type: "textarea", placeholder: "Tell us about your needs...", required: false },
      ],
      subFields: [
        { name: "label", type: "string", required: true },
        { name: "type", type: "string", enum: ["text", "email", "tel", "textarea", "select"], defaultValue: "text" },
        { name: "placeholder", type: "string" },
        { name: "required", type: "boolean", defaultValue: false },
      ],
    },
    { name: "submitText", type: "string", defaultValue: "Send Message" },
  ],
});
