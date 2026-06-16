export default function NewsletterSection() {
  return (
    <section className="mx-auto section-width py-14 sm:py-18 mt-0 border-t border-rule">
      <div className="mx-auto max-w-md space-y-4 text-center">
        <h2 className="typo-heading">Stay in the loop</h2>
        <p className="typo-body text-ink-soft text-sm leading-5">
          Get notified about new releases and updates. No spam, unsubscribe
          anytime.
        </p>
        <iframe
          src="https://cogitoapp.substack.com/embed"
          className="mx-auto overflow-hidden rounded-xl border border-rule w-full"
          style={{ height: "80px" }}
          scrolling="no"
          title="Cogito newsletter"
        />
      </div>
    </section>
  );
}
