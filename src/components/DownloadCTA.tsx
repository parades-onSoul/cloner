export default function DownloadCTA() {
  return (
    <div className="mx-auto mt-16 flex w-fit flex-col items-center gap-2 sm:mt-22">
      <a
        href="https://cogito.md/download"
        className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-2 text-sm font-medium text-canvas border border-rule-strong transition-colors duration-150 hover:bg-ink-strong"
        style={{ borderWidth: "0.667px" }}
      >
        Download for macOS
      </a>
      <p className="text-center text-xs leading-5 text-ink-soft">
        macOS Tahoe 26 required
      </p>
    </div>
  );
}
