import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Updates, guides, and tips from the Golos team — the free, open-source voice-to-text CLI for macOS.",
  alternates: { canonical: "https://www.golos.sh/blog" },
  openGraph: {
    title: "Blog | Golos",
    description:
      "Updates, guides, and tips from the Golos team.",
    url: "https://www.golos.sh/blog",
  },
};

const posts = [
  {
    href: "/docs#mac-dictation-shortcut",
    title: "Mac Dictation Shortcuts: Configure and Debug Golos",
    date: "Dec 4, 2026",
    summary:
      "A source-checked workflow for hotkeys, microphone capture, cloud transcription, clipboard output, and dictionary edge cases.",
  },
  {
    href: "/vs/wisprflow",
    title: "Golos vs Wispr Flow — An Open-Source macOS CLI Alternative",
    date: "Dec 1, 2026",
    summary:
      "Compare API costs, supported platforms, cloud processing, and terminal workflows before choosing a dictation tool.",
  },
  {
    href: "/vs/superwhisper",
    title: "Golos vs Superwhisper — Cloud CLI or Local Dictation?",
    date: "Feb 26, 2026",
    summary:
      "Updated December 7: compare local and cloud processing, free plans and API costs, and a source-checked dictionary migration example.",
  },
  {
    href: "/vs/dragon",
    title: "Dragon Dictation on Mac: When Golos Is an Alternative",
    date: "Feb 26, 2026",
    summary:
      "Updated December 10: audit text expansions versus voice macros, migrate a TOML dictionary, and check platform, cloud-cost, and output constraints.",
  },
];

export default function Blog() {
  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Blog</h1>
        <p className="mt-2 text-neutral-400">
          Updates, guides, and tips.
        </p>
      </div>

      <div className="space-y-6">
        {posts.map((post) => (
          <Link
            key={post.href}
            href={post.href}
            className="block space-y-1 rounded-lg border border-neutral-800 p-5 hover:border-neutral-600 transition-colors"
          >
            <time className="text-xs text-neutral-500">{post.date}</time>
            <h2 className="text-lg font-semibold">{post.title}</h2>
            <p className="text-sm text-neutral-400">{post.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
