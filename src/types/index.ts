export interface FeatureSectionProps {
  label: string;
  heading: string;
  description: string;
  bullets: BulletItem[];
  imageSrcLight: string;
  imageSrcDark: string;
  imageAlt: string;
}

export interface BulletItem {
  text: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}
