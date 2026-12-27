import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import FadeUp from '../components/FadeUp';
import { getServicePackages, getSiteSettings, DEFAULT_SETTINGS } from '../services/content';
import type { ServicePackage, SiteSettings } from '../types';

const HOW_IT_WORKS = [
  ['01', 'Choose your coverage', 'Select the editorial package that fits your business.'],
  ['02', 'Share your story', 'Send the details, materials and context Davida needs.'],
  ['03', 'Make it real', 'Coordinate your remote feature or firsthand visit.'],
  ['04', 'Go live', 'Your story is published and shared through the included channels.'],
];

const DEFAULT_FAQS: { question: string; answer: string }[] = [
  { question: 'What is included in each package?', answer: 'Every package includes a professionally written editorial article and promotional social shares. The Verified & Reviewed package adds an in-person visit with photography, video and a media kit.' },
  { question: 'What is the difference between Reviewed and Verified & Reviewed?', answer: 'Reviewed is an editorial feature researched and written by Davida without an in-person visit. Verified & Reviewed means Davida personally visited, experienced and documented your business firsthand.' },
  { question: 'Does payment guarantee a positive review?', answer: 'No. Payment covers professional content creation, editorial coverage and the agreed promotional deliverables. It never guarantees a particular opinion, verdict, score or result.' },
  { question: 'Which locations are eligible for on-site coverage?', answer: 'On-site coverage depends on service-area eligibility and appointment availability. Davida confirms those details before the visit.' },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-bottle/15">
      <button type="button" className="flex w-full items-center justify-between gap-6 py-5 text-left text-sm font-semibold text-bottle" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
        {question}
        <ChevronDown className={`h-4 w-4 flex-shrink-0 text-saffron transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <div className={`grid transition-all duration-300 ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <p className="overflow-hidden pb-5 text-sm leading-7 text-cedar">{answer}</p>
      </div>
    </div>
  );
}

export default function GetFeaturedPage() {
  const [packages, setPackages] = useState<ServicePackage[]>([]);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    document.title = 'Get Featured | Verified & Reviewed';
    Promise.all([getServicePackages(), getSiteSettings()]).then(([servicePackages, siteSettings]) => {
      setPackages(servicePackages.filter((servicePackage) => servicePackage.is_active));
      setSettings(siteSettings);
    }).catch((error) => console.error(error));
  }, []);

  const faqs = settings.faqs.length > 0 ? settings.faqs : DEFAULT_FAQS;

  return (
    <main>
      <section className="bg-bottle text-cream">
        <div className="mx-auto grid max-w-journal gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-24 lg:px-12">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-widest2 text-straw">For business owners</p>
            <h1 className="mt-5 max-w-3xl text-5xl font-bold leading-[0.98] tracking-[-0.05em] text-cream md:text-7xl">Your business deserves to be discovered.</h1>
          </div>
          <div className="max-w-md border-l border-straw pl-6 text-sm leading-8 text-cream/75">
            <p>I’m Davida Bostic, a business reviewer and digital content creator sharing the places and experiences worth knowing.</p>
            <p className="mt-5">Bring me the story behind your business and I’ll help make it visible through thoughtful editorial coverage.</p>
          </div>
        </div>
      </section>

      {settings.stats.length > 0 && (
        <section className="border-b border-bottle/15 bg-paper">
          <div className="mx-auto grid max-w-journal gap-8 px-5 py-10 sm:grid-cols-3 sm:px-8 md:py-14 lg:px-12">
            {settings.stats.map((stat, index) => <div key={index}><p className="text-2xl font-bold text-bottle">{stat.value}</p><p className="mt-2 text-[10px] uppercase tracking-editorial text-cedar">{stat.label}</p></div>)}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-journal px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mb-12 max-w-2xl">
          <p className="text-[10px] font-semibold uppercase tracking-widest2 text-saffron">Coverage packages</p>
          <h2 className="mt-4 text-4xl font-bold tracking-[-0.04em] text-bottle md:text-5xl">Choose your story.</h2>
        </div>
        <div className="grid gap-8 lg:grid-cols-2">
          {packages.map((pkg, index) => {
            const verified = pkg.slug === 'get-verified-reviewed';
            return (
              <FadeUp key={pkg.id} delay={index * 100}>
                <article className={`flex h-full flex-col p-7 md:p-10 ${verified ? 'bg-bottle text-cream' : 'border border-bottle/20 bg-paper text-bottle'}`}>
                  <div className="flex items-start justify-between gap-6">
                    <div><p className={`text-[10px] font-semibold uppercase tracking-widest2 ${verified ? 'text-straw' : 'text-saffron'}`}>{verified ? 'Firsthand coverage' : 'Editorial coverage'}</p><h3 className="mt-4 text-3xl font-bold">{pkg.name}</h3></div>
                    <p className={`text-3xl font-bold ${verified ? 'text-straw' : 'text-bottle'}`}>${(pkg.price_cents / 100).toFixed(0)}</p>
                  </div>
                  {pkg.tagline && <p className={`mt-6 max-w-lg text-sm leading-7 ${verified ? 'text-cream/75' : 'text-cedar'}`}>{pkg.tagline}</p>}
                  <ul className="mt-8 flex-1 space-y-4 border-t border-current/15 pt-7">
                    {pkg.inclusions.map((inclusion, inclusionIndex) => <li key={inclusionIndex} className={`flex gap-3 text-sm leading-6 ${verified ? 'text-cream/85' : 'text-cedar'}`}><Check className={`mt-1 h-4 w-4 flex-shrink-0 ${verified ? 'text-straw' : 'text-saffron'}`} />{inclusion}</li>)}
                  </ul>
                  <Link to={`/order/${pkg.slug}`} className={`mt-10 inline-flex items-center justify-center gap-2 border px-6 py-3 text-sm font-semibold uppercase tracking-editorial transition-colors ${verified ? 'border-straw bg-straw text-bottle hover:bg-cream' : 'border-bottle bg-bottle text-cream hover:bg-saffron hover:border-saffron'}`}>
                    Start your feature <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  {pkg.disclaimer && <p className={`mt-5 text-xs leading-6 ${verified ? 'text-cream/50' : 'text-cedar/75'}`}>{pkg.disclaimer}</p>}
                </article>
              </FadeUp>
            );
          })}
        </div>
      </section>

      <section className="border-y border-bottle/15 bg-paper">
        <div className="mx-auto max-w-4xl px-5 py-20 sm:px-8 md:py-28">
          <div className="mb-12"><p className="text-[10px] font-semibold uppercase tracking-widest2 text-saffron">A clear process</p><h2 className="mt-4 text-4xl font-bold text-bottle md:text-5xl">How it works.</h2></div>
          <ol className="grid gap-10 sm:grid-cols-2">
            {HOW_IT_WORKS.map(([number, title, text]) => <li key={number} className="border-t border-bottle/20 pt-4"><span className="text-xs font-semibold tracking-editorial text-saffron">{number}</span><h3 className="mt-5 text-lg font-bold text-bottle">{title}</h3><p className="mt-2 text-sm leading-7 text-cedar">{text}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-20 sm:px-8 md:py-28">
        <div className="mb-10"><p className="text-[10px] font-semibold uppercase tracking-widest2 text-saffron">Good to know</p><h2 className="mt-4 text-4xl font-bold text-bottle md:text-5xl">Questions, answered.</h2></div>
        <div className="border-t border-bottle/15">{faqs.map((faq, index) => <FAQItem key={index} question={faq.question} answer={faq.answer} />)}</div>
      </section>
    </main>
  );
}
