import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Loader2, Upload, ShieldCheck, AlertCircle } from 'lucide-react';
import { getServicePackages } from '../services/content';
import { createOrder } from '../services/orders';
import type { ServicePackage } from '../types';

interface OrderFormState {
  business_name: string;
  business_category: string;
  contact_name: string;
  contact_email: string;
  contact_phone: string;
  business_address: string;
  business_website: string;
  social_links: string;
  business_description: string;
  notes: string;
  eligibility_confirmed: boolean;
}

const INITIAL: OrderFormState = {
  business_name: '',
  business_category: '',
  contact_name: '',
  contact_email: '',
  contact_phone: '',
  business_address: '',
  business_website: '',
  social_links: '',
  business_description: '',
  notes: '',
  eligibility_confirmed: false,
};

const CATEGORY_OPTIONS = [
  'Food & Dining', 'Coffee & Cafés', 'Beauty & Wellness', 'Shopping',
  'Entertainment', 'Travel & Hospitality', 'Local Services', 'Experiences',
  'Other',
];

export default function OrderPage() {
  const { packageSlug } = useParams<{ packageSlug: string }>();
  const navigate = useNavigate();
  const [pkg, setPkg] = useState<ServicePackage | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState<OrderFormState>(INITIAL);
  const [photoFiles, setPhotoFiles] = useState<File[]>([]);

  useEffect(() => {
    document.title = 'Order Business Coverage | Verified & Reviewed';
    getServicePackages()
      .then((pkgs) => {
        const found = pkgs.find((p) => p.slug === packageSlug && p.is_active) ?? null;
        setPkg(found);
      })
      .catch(() => setError('Could not load package details. Please try again.'))
      .finally(() => setLoading(false));
  }, [packageSlug]);

  const isVerifiedPkg = pkg?.slug === 'get-verified-reviewed';

  function update<K extends keyof OrderFormState>(key: K, value: OrderFormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handlePhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []).slice(0, 10);
    setPhotoFiles(files);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!pkg) return;
    if (isVerifiedPkg && !form.eligibility_confirmed) {
      setError('Please confirm service-area eligibility and appointment availability to continue.');
      return;
    }
    setSubmitting(true);
    try {
      const order = await createOrder(
        {
          package_id: pkg.id,
          package_slug: pkg.slug,
          ...form,
          social_links: form.social_links.split('\n').map((s) => s.trim()).filter(Boolean),
        },
        photoFiles
      );
      navigate(`/order/confirmation/${order.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong submitting your order.');
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <main className="py-32 flex justify-center">
        <div className="h-8 w-8 border-2 border-coral-400 border-t-transparent rounded-full animate-spin-slow" />
      </main>
    );
  }

  if (!pkg) {
    return (
      <main className="max-w-2xl mx-auto px-4 py-24 text-center">
        <h1 className="font-serif text-3xl text-ink-900 mb-4">Package not found</h1>
        <p className="text-ink-600 mb-8">This coverage package may no longer be available.</p>
        <Link to="/get-featured" className="btn-primary">View available packages</Link>
      </main>
    );
  }

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10 md:py-16">
      <div className="mb-10">
        <p className="eyebrow mb-2">Business coverage order</p>
        <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink-900">{pkg.name}</h1>
        <p className="text-ink-600 mt-2">
          ${(pkg.price_cents / 100).toFixed(0)} — {pkg.tagline}
        </p>
      </div>

      {error && (
        <div className="mb-6 flex items-start gap-2 bg-red-50 border border-red-200 rounded-sm px-4 py-3 text-sm text-red-700">
          <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        <fieldset className="card-line rounded-sm p-6 md:p-8 space-y-5">
          <legend className="eyebrow mb-2">About your business</legend>
          <div>
            <label htmlFor="business_name" className="input-label">Business name *</label>
            <input id="business_name" required maxLength={200} className="input-field"
              value={form.business_name} onChange={(e) => update('business_name', e.target.value)} />
          </div>
          <div>
            <label htmlFor="business_category" className="input-label">Business category *</label>
            <select id="business_category" required className="input-field"
              value={form.business_category} onChange={(e) => update('business_category', e.target.value)}>
              <option value="">Select a category…</option>
              {CATEGORY_OPTIONS.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="business_description" className="input-label">Business description *</label>
            <textarea id="business_description" required rows={4} maxLength={3000} className="input-field"
              placeholder="Tell us about your business — what you offer, what makes you special, and what you'd like highlighted."
              value={form.business_description} onChange={(e) => update('business_description', e.target.value)} />
          </div>
          <div>
            <label htmlFor="business_address" className="input-label">Business address or service area *</label>
            <input id="business_address" required maxLength={300} className="input-field"
              value={form.business_address} onChange={(e) => update('business_address', e.target.value)} />
          </div>
          <div>
            <label htmlFor="business_website" className="input-label">Business website</label>
            <input id="business_website" type="url" maxLength={300} className="input-field" placeholder="https://…"
              value={form.business_website} onChange={(e) => update('business_website', e.target.value)} />
          </div>
          <div>
            <label htmlFor="social_links" className="input-label">Social media links <span className="text-ink-400 font-normal">(one per line)</span></label>
            <textarea id="social_links" rows={3} maxLength={1000} className="input-field" placeholder={'https://instagram.com/…\nhttps://facebook.com/…'}
              value={form.social_links} onChange={(e) => update('social_links', e.target.value)} />
          </div>
        </fieldset>

        <fieldset className="card-line rounded-sm p-6 md:p-8 space-y-5">
          <legend className="eyebrow mb-2">Contact information</legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="contact_name" className="input-label">Contact person's name *</label>
              <input id="contact_name" required maxLength={150} className="input-field"
                value={form.contact_name} onChange={(e) => update('contact_name', e.target.value)} />
            </div>
            <div>
              <label htmlFor="contact_email" className="input-label">Email address *</label>
              <input id="contact_email" type="email" required maxLength={200} className="input-field"
                value={form.contact_email} onChange={(e) => update('contact_email', e.target.value)} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="contact_phone" className="input-label">Phone number</label>
              <input id="contact_phone" type="tel" maxLength={30} className="input-field"
                value={form.contact_phone} onChange={(e) => update('contact_phone', e.target.value)} />
            </div>
          </div>
        </fieldset>

        {pkg.slug === 'get-reviewed' && (
          <fieldset className="card-line rounded-sm p-6 md:p-8 space-y-4">
            <legend className="eyebrow mb-2">Photos &amp; brand materials</legend>
            <p className="text-sm text-ink-600 leading-relaxed">
              Share relevant photographs and brand materials (logo, menu, product shots) that can support
              your feature. Up to 10 files.
            </p>
            <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-ink-200 rounded-sm py-10 cursor-pointer hover:border-coral-400 hover:bg-coral-50/40 transition-colors">
              <Upload className="h-6 w-6 text-ink-400" />
              <span className="text-sm text-ink-600">Click to upload photos (PNG, JPG, WEBP)</span>
              <input type="file" accept="image/png,image/jpeg,image/webp" multiple className="sr-only" onChange={handlePhotoChange} />
            </label>
            {photoFiles.length > 0 && (
              <p className="text-sm text-ink-700 font-medium">{photoFiles.length} file{photoFiles.length === 1 ? '' : 's'} selected</p>
            )}
          </fieldset>
        )}

        {isVerifiedPkg && (
          <fieldset className="card-line rounded-sm p-6 md:p-8 space-y-4">
            <legend className="eyebrow mb-2">On-site visit eligibility</legend>
            <div className="flex items-start gap-3">
              <input
                id="eligibility"
                type="checkbox"
                className="mt-1 h-4 w-4 accent-coral-500"
                checked={form.eligibility_confirmed}
                onChange={(e) => update('eligibility_confirmed', e.target.checked)}
              />
              <label htmlFor="eligibility" className="text-sm text-ink-700 leading-relaxed">
                I confirm my business is within the coverage service area and that appointment times are
                available for an on-site visit. Davida will confirm scheduling details with me before the visit.
              </label>
            </div>
          </fieldset>
        )}

        <fieldset className="card-line rounded-sm p-6 md:p-8">
          <label htmlFor="notes" className="input-label">Additional notes</label>
          <textarea id="notes" rows={3} maxLength={2000} className="input-field"
            placeholder="Anything else Davida should know before coverage begins."
            value={form.notes} onChange={(e) => update('notes', e.target.value)} />
        </fieldset>

        <div className="bg-white border border-ink-100 rounded-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="font-medium text-ink-900">{pkg.name}</span>
            <span className="font-serif text-2xl font-semibold text-ink-900">${(pkg.price_cents / 100).toFixed(0)}</span>
          </div>
          {pkg.disclaimer && <p className="text-xs text-ink-400 leading-relaxed mb-4">{pkg.disclaimer}</p>}
          <button type="submit" className="btn-primary w-full text-base" disabled={submitting}>
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Submitting…
              </>
            ) : (
              <>
                <ShieldCheck className="h-4 w-4" /> Continue to secure payment
              </>
            )}
          </button>
          <p className="text-xs text-ink-400 mt-3 text-center leading-relaxed">
            You'll be redirected to Stripe's secure checkout. No account needed.
          </p>
        </div>
      </form>
    </main>
  );
}
