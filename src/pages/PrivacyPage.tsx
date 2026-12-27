export default function PrivacyPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12 md:py-20">
      <h1 className="font-serif text-4xl font-semibold text-ink-900 mb-8">Privacy Policy</h1>
      <div className="prose-editorial">
        <p>
          Verified &amp; Reviewed respects your privacy. This policy explains what information is collected
          and how it is used.
        </p>
        <h2>Information you provide</h2>
        <p>
          When you subscribe to the newsletter, we collect your email address to send you updates about new
          reviews. When a business orders coverage, we collect the business and contact details submitted in
          the order form, which are used to fulfill the order and communicate with you.
        </p>
        <h2>Payments</h2>
        <p>
          Payments are processed securely by Stripe. We never see or store your full card details. Stripe
          handles payment information under its own privacy policy.
        </p>
        <h2>Analytics and cookies</h2>
        <p>
          We use only the minimal cookies and storage needed to operate the site, such as keeping an
          administrator signed in. We do not sell personal information to third parties.
        </p>
        <h2>Contact</h2>
        <p>
          For privacy questions or requests about your data, use the contact information in the site footer.
        </p>
      </div>
    </main>
  );
}
