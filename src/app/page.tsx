import {
  Image,
  Highlighter,
  Bold,
  List,
  Type,
  Search,
  LayoutTemplate,
  Star,
  GripVertical,
  FolderPlus,
  FileText,
  ShieldOff,
  Palette,
  Zap,
  ArrowDownUp,
  Code,
  LayoutGrid,
  Sparkles,
  BarChart2,
  CheckSquare,
  AlignLeft,
  Link2,
  Braces,
  CheckSquare2,
  FileDown,
  SendHorizontal,
  RefreshCcw,
  ExternalLink,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import DownloadCTA from "@/components/DownloadCTA";
import FeatureSection from "@/components/FeatureSection";
import BetaSection from "@/components/BetaSection";
import NewsletterSection from "@/components/NewsletterSection";
import Footer from "@/components/Footer";

const featureSections = [
  {
    label: "Writing",
    heading: "Write Markdown like it was meant to be written.",
    description:
      "Everything you'd expect from a modern Markdown editor, as a beautiful native Mac app.",
    bullets: [
      { text: "Drag-and-drop images and media inline", Icon: Image },
      { text: "Syntax dims so your prose stays readable", Icon: Highlighter },
      { text: "Shortcuts for bold, italic, links, tasks", Icon: Bold },
      {
        text: "Smart lists with auto-renumbering and indentation",
        Icon: List,
      },
      { text: "Curated typography with customization", Icon: Type },
    ],
    imageSrcLight: "/assets/section-writing-light.png",
    imageSrcDark: "/assets/section-writing-dark.png",
    imageAlt: "Markdown source with dimmed syntax in Cogito",
  },
  {
    label: "Navigation",
    reverse: true,
    heading: "Find any note in an instant.",
    description:
      "Your entire workspace is always within reach, no matter how many files you have.",
    bullets: [
      { text: "Quick Open (⌘P)", Icon: Search },
      { text: "Open files in tabs", Icon: LayoutTemplate },
      { text: "Favorites and pinned notes and folders", Icon: Star },
      {
        text: "Drag-and-drop to reorganize in the sidebar",
        Icon: GripVertical,
      },
      { text: "Add any folder as a location", Icon: FolderPlus },
    ],
    imageSrcLight: "/assets/section-navigation-light.png",
    imageSrcDark: "/assets/section-navigation-dark.png",
    imageAlt: "Quick Open in Cogito",
  },
  {
    label: "For agents and humans",
    heading: "A home for your agents' Markdown, too.",
    description:
      "Your notes live as plain files on disk, ready for any tool or workflow to read and write.",
    bullets: [
      { text: "Plain Markdown any tool can read and write", Icon: FileText },
      { text: "No sync service or database in the way", Icon: ShieldOff },
      { text: "200+ custom folder icons", Icon: Palette },
      { text: "Blazing fast with files of any size", Icon: Zap },
    ],
    imageSrcLight: "/assets/section-agents-light.png",
    imageSrcDark: "/assets/section-agents-dark.png",
    imageAlt: "An agent writing a Markdown file in Cogito",
    imageObjectPosition: "0% 0%",
  },
  {
    label: "Crafted details",
    reverse: true,
    heading: "Native editor and preview, built as one.",
    description:
      "A fast, native editor paired with a pixel-perfect preview. Every detail hand-tuned for focus and speed.",
    bullets: [
      { text: "Synced source and preview scrolling", Icon: ArrowDownUp },
      { text: "Syntax highlighting for 20+ languages", Icon: Code },
      { text: "Instant rendering, even on large files", Icon: Zap },
      { text: "Tables, Mermaid diagrams, math, and more", Icon: LayoutGrid },
    ],
    imageSrcLight: "/assets/section-details-light.png",
    imageSrcDark: "/assets/section-details-dark.png",
    imageAlt: "Cogito preview with syntax highlighting",
  },
  {
    label: "At a glance",
    heading: "Know your document, without reading it.",
    description:
      "Open the info sidebar to understand any document at a glance, no matter how long.",
    bullets: [
      { text: "AI-generated summary of your document", Icon: Sparkles },
      { text: "Word count, characters, and reading time", Icon: BarChart2 },
      { text: "Task completion tracking", Icon: CheckSquare },
      { text: "Live document outline", Icon: AlignLeft },
    ],
    imageSrcLight: "/assets/section-info-light.png",
    imageSrcDark: "/assets/section-info-dark.png",
    imageAlt: "Info sidebar showing document summary, stats, and outline in Cogito",
  },
  {
    label: "Power features",
    reverse: true,
    heading: "More than meets the eye.",
    description:
      "Simple on the surface, packed underneath. A minimal writing app built for power users.",
    bullets: [
      { text: "[[Wiki links]] with live resolution", Icon: Link2 },
      { text: "Obsidian-style ![[Embeds]] supported", Icon: Braces },
      { text: "Clickable task checkboxes", Icon: CheckSquare2 },
      { text: "Export preview as a polished PDF", Icon: FileDown },
    ],
    imageSrcLight: "/assets/section-wikilinks-light.png",
    imageSrcDark: "/assets/section-wikilinks-dark.png",
    imageAlt: "Wiki links and embeds in Cogito",
  },
  {
    label: "Typefully",
    heading: "From draft to published, without leaving your editor.",
    description:
      "Write in Markdown, publish to X and LinkedIn with Cogito's native Typefully integration.",
    bullets: [
      {
        text: "Push a note to Typefully as a linked draft",
        Icon: SendHorizontal,
      },
      { text: "Pull remote changes back into your note", Icon: RefreshCcw },
      {
        text: "Open in Typefully to schedule or publish",
        Icon: ExternalLink,
      },
      { text: "Inline images uploaded automatically", Icon: Image },
    ],
    imageSrcLight: "/assets/section-typefully-light.png",
    imageSrcDark: "/assets/section-typefully-dark.png",
    imageAlt: "Typefully integration context menu in Cogito",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen">
      {/* Subtle noise overlay */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Main content */}
      <div className="relative mx-auto flex min-h-screen w-full flex-col max-w-7xl px-6 py-6 sm:px-10 sm:py-10">
        <Navbar />

        <main className="flex-1">
          <div className="pt-14 sm:pt-20">
            <HeroSection />

            <DownloadCTA />

            {/* Feature sections */}
            <div className="mx-auto mt-16 sm:mt-22 max-w-[96rem] space-y-20 sm:space-y-36">
              {featureSections.map((section) => (
                <FeatureSection key={section.label} {...section} />
              ))}
            </div>

            <BetaSection />
            <NewsletterSection />
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}
