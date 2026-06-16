import { type LucideIcon } from "lucide-react";

interface BulletItem {
  text: string;
  Icon: LucideIcon;
}

interface FeatureSectionProps {
  label: string;
  heading: string;
  description: string;
  bullets: BulletItem[];
  imageSrcLight: string;
  imageSrcDark: string;
  imageAlt: string;
  imageObjectPosition?: string;
  reverse?: boolean;
}

export default function FeatureSection({
  label,
  heading,
  description,
  bullets,
  imageSrcLight,
  imageSrcDark,
  imageAlt,
  imageObjectPosition = "top",
  reverse = false,
}: FeatureSectionProps) {
  return (
    <section className="flex flex-col gap-10 lg:items-center lg:gap-16 lg:flex-row">
      {/* Text content — pushed to order-2 (right) when reverse=true */}
      <div className={`space-y-3 sm:space-y-4 lg:w-[420px] lg:shrink-0${reverse ? " lg:order-2" : ""}`}>
        <div className="space-y-2">
          <p className="typo-label">{label}</p>
          <h2 className="typo-heading">{heading}</h2>
        </div>
        <p className="typo-body text-ink-soft">{description}</p>
        <ul className="space-y-3">
          {bullets.map((bullet, i) => (
            <li key={i} className="typo-small flex items-center gap-3">
              <bullet.Icon
                size={14}
                className="shrink-0 text-accent"
                strokeWidth={2}
              />
              {bullet.text}
            </li>
          ))}
        </ul>
      </div>

      {/* Right: screenshot */}
      <div className="min-w-0 lg:flex-1">
        <div className="relative overflow-hidden rounded-2xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageSrcLight}
            alt={imageAlt}
            className="w-full dark:hidden"
            style={{ objectPosition: imageObjectPosition, objectFit: "cover" }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageSrcDark}
            alt={imageAlt}
            className="hidden w-full dark:block"
            style={{ objectPosition: imageObjectPosition, objectFit: "cover" }}
          />
        </div>
      </div>
    </section>
  );
}
