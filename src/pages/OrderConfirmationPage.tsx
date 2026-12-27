import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const NEXT_STEPS = [
  {
    title: 'Watch your email',
    text: "A confirmation is on its way to you, and Davida has been notified of your order. She'll reach out within a couple of days to coordinate next steps.",
  },
  {
    title: 'Prepare your materials',
    text: 'Gather any photos, brand assets, or details you want highlighted in your feature — your order form notes are already on file.',
  },
  {
    title: 'Coordinate your coverage',
    text: 'For on-site packages, Davida will schedule your visit directly with you. For remote packages, she may request a few extra details by email.',
  },
];

export default function OrderConfirmationPage() {
  const { orderId } = useParams<{ orderId: string }>();

  useEffect(() => {
    document.title = 'Order Confirmed | Verified & Reviewed';
  }, []);

  return (
    <main className="max-w-2xl mx-auto px-4 sm:px-6 py-16 md:py-24">
      <div className="text-center mb-12">
        <CheckCircle2 className="h-16 w-16 text-green-600 mx-auto mb-6" />
        <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink-900 mb-4">
          Thank you — your order is confirmed.
        </h1>
        <p className="text-ink-600 leading-relaxed">
          Your business coverage order has been received
          {orderId && <span className="block text-xs text-ink-400 mt-2">Order reference: {orderId.slice(0, 8).toUpperCase()}</span>}
        </p>
      </div>

      <div className="space-y-5 mb-12">
        {NEXT_STEPS.map((step, i) => (
          <div key={i} className="card-line rounded-sm p-6 flex items-start gap-4">
            <span className="flex-shrink-0 h-9 w-9 rounded-full bg-coral-500 text-white font-serif font-semibold flex items-center justify-center">
              {i + 1}
            </span>
            <div>
              <h2 className="font-semibold text-ink-900 mb-1">{step.title}</h2>
              <p className="text-sm text-ink-600 leading-relaxed">{step.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center">
        <Link to="/" className="btn-secondary">
          Back to the homepage <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </main>
  );
}
