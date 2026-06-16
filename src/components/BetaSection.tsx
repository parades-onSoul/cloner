export default function BetaSection() {
  return (
    <section className="mx-auto section-width py-14 sm:py-18 mt-14 sm:mt-24 border-t border-rule">
      <div className="mx-auto max-w-xl space-y-4 text-center">
        <h2 className="typo-heading">Free while in beta</h2>
        <p className="typo-body text-pretty">
          I&apos;m working on this as a side project, my main focus is{" "}
          <a
            href="https://typefully.com"
            className="text-accent underline underline-offset-2 transition-colors hover:decoration-accent"
            style={{ textDecorationColor: "color-mix(in srgb, var(--accent) 30%, transparent)" }}
            target="_blank"
            rel="noopener noreferrer"
          >
            Typefully
          </a>
          . I&apos;ll figure out pricing eventually, but for now it&apos;s
          completely free.
        </p>
        <p className="typo-body text-pretty text-ink-soft">
          If you want to support me, give me a follow on{" "}
          <a
            href="https://x.com/linuz90"
            className="text-accent underline underline-offset-2 transition-colors hover:decoration-accent"
            style={{ textDecorationColor: "color-mix(in srgb, var(--accent) 30%, transparent)" }}
            target="_blank"
            rel="noopener noreferrer"
          >
            X
          </a>{" "}
          and check out{" "}
          <a
            href="https://typefully.com"
            className="text-accent underline underline-offset-2 transition-colors hover:decoration-accent"
            style={{ textDecorationColor: "color-mix(in srgb, var(--accent) 30%, transparent)" }}
            target="_blank"
            rel="noopener noreferrer"
          >
            Typefully
          </a>
          .
        </p>
      </div>
    </section>
  );
}
