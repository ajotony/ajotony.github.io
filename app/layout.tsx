import type { Metadata } from "next";
import "@fontsource/ibm-plex-sans/latin-400.css";
import "@fontsource/ibm-plex-sans/latin-600.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./globals.css";
import { site } from "@/content/site";
import Script from "next/script";
import { ResumeDialog } from "@/components/ResumeDialog";

export const metadata: Metadata = {
  metadataBase: site.url ? new URL(site.url) : undefined,
  title: { default: `${site.name} · ${site.title}`, template: `%s · ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: site.github }],
  openGraph: { type: "website", title: `${site.name} · ${site.title}`, description: site.description, siteName: site.name },
  twitter: { card: "summary" },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.title,
  address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
  email: `mailto:${site.email}`,
  sameAs: [site.github, site.linkedin],
};

// Applies a saved light or dark choice before the first paint, so the page never flashes.
const savedTheme = 'try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}';

// Only this site's own files may load. Next.js and the page's own style attributes need 'unsafe-inline'.
const csp = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'none'";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* GitHub Pages cannot send security headers, so the policy travels in the page. Off in `next dev`, which needs eval. */}
        {process.env.NODE_ENV === "production" && <meta httpEquiv="Content-Security-Policy" content={csp} />}
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <script dangerouslySetInnerHTML={{ __html: savedTheme }} />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <header className="sticky top-0 z-10 border-b border-line bg-paper">
          <div className="mx-auto flex max-w-4xl items-center gap-3 pr-5">
          <nav aria-label="Main" className="flex min-w-0 flex-1 items-center gap-5 overflow-x-auto py-3 pl-5 text-sm whitespace-nowrap">
            <a href="/" className="hidden font-semibold sm:inline">{site.name}</a>
            <span className="flex gap-5 text-muted sm:ml-auto">
              <a className="font-semibold text-accent" href="/resume/" data-resume>Resume</a>
              <a className="nav" href="/#work">Work</a>
              <a className="nav" href="/#experience">Experience</a>
              <a className="nav" href="/#projects">Projects</a>
              <a className="nav" href="/#writing">Writing</a>
              <a className="nav" href="/#contact">Contact</a>
            </span>
          </nav>
            <button type="button" className="theme-toggle" data-theme-toggle hidden />
          </div>
          <div className="progress" data-progress aria-hidden="true" />
        </header>
        {children}
        <ResumeDialog />
        <Script src="/resume.js" strategy="afterInteractive" />
        <Script src="/theme.js" strategy="afterInteractive" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
