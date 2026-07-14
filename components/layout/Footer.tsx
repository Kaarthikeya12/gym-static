import Link from "next/link";
import { Dumbbell } from "lucide-react";
import { InstagramIcon, TwitterIcon, YoutubeIcon } from "@/components/ui/SocialIcons";

const socialLinks = [
  { label: "Instagram", icon: InstagramIcon },
  { label: "X (Twitter)", icon: TwitterIcon },
  { label: "YouTube", icon: YoutubeIcon },
];

const footerLinks = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "Programs", href: "#programs" },
    { label: "Pricing", href: "#pricing" },
    { label: "Dashboard", href: "/dashboard" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Contact", href: "#" },
    { label: "Blog", href: "#" },
  ],
  Legal: [
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-red-500">
                <Dumbbell className="h-5 w-5 text-white" />
              </div>
              <span className="font-display text-xl font-bold">
                Iron<span className="gradient-text">Forge</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-500">
              Premium fitness management platform built for modern gym owners.
              Attract members, manage operations, and grow your business.
            </p>
            <div className="mt-6 flex gap-3">
              {socialLinks.map(({ label, icon: Icon }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-zinc-500 transition-colors hover:border-orange-500/30 hover:text-orange-500"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="mb-4 text-sm font-semibold text-white">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-zinc-500 transition-colors hover:text-zinc-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-zinc-600">
            © 2026 IronForge Fitness. Demo presentation site.
          </p>
          <p className="text-sm text-zinc-600">
            Built with Next.js · Frontend preview only
          </p>
        </div>
      </div>
    </footer>
  );
}
