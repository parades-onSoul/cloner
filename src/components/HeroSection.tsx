"use client";

import { useState } from "react";

export default function HeroSection() {
  const [activeTab, setActiveTab] = useState<"source" | "preview">("source");

  return (
    <section className="mx-auto section-width space-y-8">
      {/* App icon + title area */}
      <div className="flex flex-col items-start gap-2">
        <span className="block drop-shadow-2xl size-18 sm:size-22">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/app-icon-light.png"
            alt="Cogito app icon"
            className="block h-auto w-full dark:hidden"
            width={88}
            height={88}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/app-icon-dark.png"
            alt="Cogito app icon"
            className="hidden h-auto w-full dark:block"
            width={88}
            height={88}
          />
        </span>

        <div className="space-y-4 max-w-[630px]">
          <p className="typo-body text-ink-soft">
            <span className="font-bold text-ink-strong">Cogito (beta).</span>{" "}
            Pronounced{" "}
            <span className="whitespace-nowrap">
              <span className="italic">koh-gee-toh</span>.
            </span>
          </p>

          <h1 className="typo-heading">
            A quiet, beautiful, native app for your{" "}
            <span className="text-accent-vivid">(and your agents&apos;)</span>{" "}
            Markdown files.
          </h1>

          <p className="typo-body text-ink-soft">
            Built for power users and developers, but with simplicity and
            minimalism in mind. It&apos;s fast, polished, and a pleasure to use.
          </p>
        </div>
      </div>

      {/* Screenshot with Source/Preview toggle */}
      <div className="-mx-6 mt-16 sm:-mx-[52px]">
        <div className="space-y-4 sm:space-y-0">
          {/* Toggle pill */}
          <div className="flex justify-center">
            <div className="relative inline-grid grid-cols-2 rounded-full bg-rule p-[3px] text-xs">
              {/* Sliding indicator */}
              <span
                className="absolute inset-y-[3px] rounded-full bg-canvas shadow-sm transition-all duration-200 ease-out"
                style={{
                  left: activeTab === "source" ? "3px" : "50%",
                  right: activeTab === "source" ? "50%" : "3px",
                }}
              />
              <button
                onClick={() => setActiveTab("source")}
                className={`relative z-10 rounded-full px-3 py-0.5 font-medium transition-colors ${
                  activeTab === "source" ? "text-ink-strong" : "text-ink-muted hover:text-ink-soft"
                }`}
              >
                Source
              </button>
              <button
                onClick={() => setActiveTab("preview")}
                className={`relative z-10 rounded-full px-3 py-0.5 font-medium transition-colors ${
                  activeTab === "preview" ? "text-ink-strong" : "text-ink-muted hover:text-ink-soft"
                }`}
              >
                Preview
              </button>
            </div>
          </div>

          {/* Screenshots */}
          <div className="relative overflow-hidden">
            {/* Source screenshots */}
            <div
              className="relative transition-opacity duration-200"
              style={{ opacity: activeTab === "source" ? 1 : 0 }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/hero-source-light.png"
                alt="Cogito Markdown editor showing source mode on macOS"
                className="block h-auto w-full dark:hidden"
                width={821}
                height={648}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/hero-source-dark.png"
                alt="Cogito Markdown editor showing source mode on macOS"
                className="hidden h-auto w-full dark:block"
                width={821}
                height={648}
              />
            </div>

            {/* Preview screenshots */}
            <div
              className="absolute inset-0 transition-opacity duration-200"
              style={{ opacity: activeTab === "preview" ? 1 : 0, pointerEvents: activeTab === "preview" ? "auto" : "none" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/hero-preview-light.png"
                alt="Cogito Markdown editor showing preview mode on macOS"
                className="block h-auto w-full dark:hidden"
                width={821}
                height={648}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/hero-preview-dark.png"
                alt="Cogito Markdown editor showing preview mode on macOS"
                className="hidden h-auto w-full dark:block"
                width={821}
                height={648}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
