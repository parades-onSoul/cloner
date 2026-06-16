const linkClass =
  "text-accent underline underline-offset-2 transition-colors hover:decoration-accent";
const linkStyle = {
  textDecorationColor: "color-mix(in srgb, var(--accent) 30%, transparent)",
};

export default function Footer() {
  return (
    <footer className="mx-auto mt-14 w-full section-width border-t border-rule py-6 font-mono text-xs text-ink-soft">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p>
          Built by{" "}
          <a
            href="https://x.com/linuz90"
            className={linkClass}
            style={linkStyle}
            target="_blank"
            rel="noopener noreferrer"
          >
            Fabrizio Rinaldi
          </a>
        </p>
        <div className="flex items-center gap-4">
          <a href="/privacy" className={linkClass} style={linkStyle}>
            Privacy
          </a>
          <a href="/terms" className={linkClass} style={linkStyle}>
            Terms
          </a>
          <a
            href="mailto:hello@cogito.md"
            className={linkClass}
            style={linkStyle}
          >
            hello@cogito.md
          </a>
        </div>
      </div>
    </footer>
  );
}
