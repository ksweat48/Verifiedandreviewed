import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Check, ChevronDown, ShieldCheck } from 'lucide-react';
import FadeUp from '../components/FadeUp';
import { getServicePackages, getSiteSettings, DEFAULT_SETTINGS } from '../services/content';
import type { ServicePackage, SiteSettings } from '../types';

const HOW_IT_WORKS = [
  { title: 'Choose your package', text: 'Pick the coverage that fits your business goals.' },
  { title: 'Submit your business information', text: 'Tell us about your business so we can prepare.' },
  { title: 'Coordinate your coverage with Davida', text: 'Schedule your visit or share your materials.' },
  { title: 'Davida creates your professional content', text: 'Writing, photography, and video come together.' },
  { title: 'Your article is published and shared', text: 'Across the social channels included in your package.' },
];

const DEFAULT_FAQS: { question: string; answer: string }[] = [
  {
    question: 'What is included in each package?',
    answer: 'Every package includes a professionally written editorial article and promotional shares on social media. The Verified & Reviewed package adds an in-person visit with photography, video, and a media kit. See each package for the full list.',
  },
  {
    question: 'What is the difference between Reviewed and Verified & Reviewed?',
    answer: '"Reviewed" is an editorial feature researched and written by Davida without an in-person visit. "Verified & Reviewed" means Davida personally visited your business, experienced it firsthand, and documented it with original photo and video content.',
  },
  {
    question: 'How long does the process take?',
    answer: 'Timelines vary with scheduling and package type. After your order is confirmed, Davida will reach out to coordinate timing directly with you.',
  },
  {
    question: 'Which locations are eligible for on-site coverage?',
    answer: 'On-site coverage for the Verified & Reviewed package depends on service-area eligibility and appointment availability. Submit your business information and we will confirm before any payment is collected.',
  },
  {
    question: 'Who covers travel or product experience expenses?',
    answer: 'Expense arrangements are confirmed with you during scheduling, before your coverage begins.',
  },
  {
    question: 'Can businesses use their published content and badges?',
    answer: 'Yes. Each package includes a shareable published article link, and verified businesses receive official badge artwork they can display on their website and social media.',
  },
  {
    question: 'What happens if the review includes constructive criticism?',
    answer: 'Davida retains complete editorial control over her honest assessments. Coverage is professional and fair, but payment does not guarantee a positive review.',
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-ink-100">
      <button
        type="button"
        className="w-full flex items-center justify-between gap-4 py-5 text-left group"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="font-medium text-ink-900 group-hover:text-coral-600 transition-colors">{question}</span>
        <ChevronDown className={`h-5 w-5 text-ink-400 flex-shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <div className={`grid transition-all duration-300 ${open ? 'grid-rows-[1fr] opacity-100 pb-5' : 'grid-rows-[0fr] opacity-0'}`}>
        <p className="overflow-hidden text-sm text-ink-600 leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

function PackageIcon({ slug }: { slug: string }) {
  return slug === 'get-verified-reviewed' ? (
    <span className="h-12 w-12 rounded-full bg-coral-500 text-white flex items-center justify-center">
      <ShieldCheck className="h-6 w-6" />
    </span>
  ) : (
    <span className="h-12 w-12 rounded-full border-2 border-ink-900 text-ink-900 flex items-center justify-center">
      <BookOpen className="h-6 w-6" />
    </span>
  );
}

export default function GetFeaturedPage() {
  const [packages, setPackages] = useState<ServicePackage[]>([]);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    document.title = 'Get Featured — Business Coverage Services | Verified & Reviewed';
    Promise.all([getServicePackages(), getSiteSettings()])
      .then(([pkgs, s]) => {
        setPackages(pkgs.filter((p) => p.is_active));
        setSettings(s);
      })
      .catch((err) => console.error(err));
  }, []);

  const faqs = settings.faqs.length > 0 ? settings.faqs : DEFAULT_FAQS;

  return (
    <main>
      {/* Hero */}
      <section className="bg-white border-b border-ink-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 md:py-20 text-center">
          <p className="eyebrow mb-4">Business coverage services</p>
          <h1 className="font-serif text-4xl md:text-6xl font-semibold text-ink-900 mb-6 leading-tight">
            Your Business Deserves to Be Discovered.
          </h1>
          <div className="text-ink-600 leading-relaxed max-w-2xl mx-auto space-y-4">
            <p>
              I'm Davida Bostic, a business reviewer and digital content creator with over 10 million Google
              review views, 40,000 monthly Pinterest engagements, and thousands of local business reviews.
            </p>
            <p>
              Let me tell your business's story through professional content, honest experiences and meaningful
              social media exposure.
            </p>
          </div>
          {settings.stats.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-10 max-w-2xl mx-auto">
              {settings.stats.map((stat, i) => (
                <div key={i} className="border border-ink-100 rounded-sm px-4 py-5">
                  <p className="font-serif text-2xl font-semibold text-coral-600">{stat.value}</p>
                  <p className="text-xs text-ink-500 uppercase tracking-wide mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Packages */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-20">
        <div className="text-center mb-12">
          <p className="eyebrow mb-2">Coverage packages</p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-ink-900">Choose your coverage</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {packages.map((pkg, idx) => {
            const premium = pkg.slug === 'get-verified-reviewed';
            return (
              <FadeUp key={pkg.id} delay={idx * 100}>
                <div
                  className={`h-full flex flex-col rounded-sm p-8 md:p-10 transition-all duration-300 ${
                    premium
                      ? 'bg-ink-900 text-white shadow-xl ring-1 ring-coral-500/50'
                      : 'card-line'
                  }`}
                >
                  <div className="flex items-center justify-between mb-6">
                    <PackageIcon slug={pkg.slug} />
                    {premium && (
                      <span className="text-[10px] font-bold uppercase tracking-widest2 bg-coral-500 text-white px-3 py-1 rounded-full">
                        Most complete
                      </span>
                    )}
                  </div>
                  <h3 className={`font-serif text-2xl md:text-3xl font-semibold mb-2 ${premium ? 'text-white' : 'text-ink-900'}`}>
                    {pkg.name}
                  </h3>
                  <p className={`font-serif text-3xl font-semibold mb-4 ${premium ? 'text-coral-400' : 'text-coral-600'}`}>
                    ${(pkg.price_cents / 100).toFixed(0)}
                  </p>
                  {pkg.tagline && (
                    <p className={`text-sm leading-relaxed mb-6 ${premium ? 'text-ink-200' : 'text-ink-600'}`}>
                      {pkg.tagline}
                    </p>
                  )}
                  <ul className="space-y-3 mb-8 flex-1">
                    {pkg.inclusions.map((inc, i) => (
                      <li key={i} className={`flex items-start gap-2.5 text-sm ${premium ? 'text-ink-100' : 'text-ink-700'}`}>
                        <Check className={`h-4 w-4 mt-0.5 flex-shrink-0 ${premium ? 'text-coral-400' : 'text-coral-500'}`} />
                        {inc}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={`/order/${pkg.slug}`}
                    className={premium ? 'btn-primary w-full bg-coral-500 hover:bg-coral-400' : 'btn-primary w-full'}
                  >
                    {pkg.name} — ${(pkg.price_cents / 100).toFixed(0)}
                  </Link>
                  {pkg.disclaimer && (
                    <p className={`text-xs mt-4 leading-relaxed ${premium ? 'text-ink-400' : 'text-ink-400'}`}>
                      {pkg.disclaimer}
                    </p>
                  )}
                </div>
              </FadeUp>
            );
          })}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white border-y border-ink-100 py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="eyebrow mb-2">Simple process</p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-ink-900">How It Works</h2>
          </div>
          <ol className="space-y-6">
            {HOW_IT_WORKS.map((step, i) => (
              <li key={i} className="flex items-start gap-5">
                <span className="flex-shrink-0 h-10 w-10 rounded-full bg-coral-500 text-white font-serif font-semibold flex items-center justify-center">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-ink-900 mb-1">{step.title}</h3>
                  <p className="text-sm text-ink-600">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQs */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-12 md:py-20">
        <div className="text-center mb-10">
          <p className="eyebrow mb-2">Good to know</p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-ink-900">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="border-t border-ink-100">
          {faqs.map((f, i) => (
            <FAQItem key={i} question={f.question} answer={f.answer} />
          ))}
        </div>
      </section>
    </main>
  );
}
