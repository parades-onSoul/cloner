export default function Navbar() {
  return (
    <header className="mx-auto mb-8 flex w-full section-width items-center justify-between font-mono sm:mb-12">
      <a
        href="https://cogito.md"
        className="inline-flex items-center gap-2.5 text-xs font-semibold text-ink-soft transition-colors hover:text-ink-strong"
      >
        <span className="block size-6 opacity-70">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/glyph-raw-dark-nopadding.png"
            alt="Cogito app glyph"
            className="block h-auto w-full dark:hidden"
            width={24}
            height={24}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/glyph-raw-light-nopadding.png"
            alt="Cogito app glyph"
            className="hidden h-auto w-full dark:block"
            width={24}
            height={24}
          />
        </span>
        Cogito
      </a>

      <div className="flex items-center gap-6">
        <a
          href="https://cogito.md/release-notes"
          className="text-xs text-ink-soft transition-colors hover:text-ink-strong"
        >
          Release notes
        </a>
        <a
          href="https://cogito.md/help"
          className="text-xs text-ink-soft transition-colors hover:text-ink-strong"
        >
          Help
        </a>
        <a
          href="https://cogito.md/download"
          className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-1.5 text-xs font-medium text-canvas border border-rule-strong transition-colors duration-150 hover:bg-ink-strong"
          style={{ borderWidth: "0.667px" }}
        >
          Download
        </a>
      </div>
    </header>
  );
}
