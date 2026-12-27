import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-24 text-center">
      <p className="eyebrow mb-3">Page not found</p>
      <h1 className="font-serif text-4xl font-semibold text-ink-900 mb-4">
        This page seems to have wandered off.
      </h1>
      <p className="text-ink-600 mb-8">
        The link may be outdated or the page may have moved. Let's get you back to something good.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link to="/" className="btn-primary">Back to home</Link>
        <Link to="/reviews" className="btn-secondary">Browse reviews</Link>
      </div>
    </main>
  );
}
