import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import { Download } from "lucide-react";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Resume", description: `${site.name}, ${site.title}. Resume.` };

const pdf = "/Ajibola-Ajo-Anthony-Resume.pdf";

export default function ResumePage() {
  // content/resume.html holds the same text as the PDF in public/. Change both together.
  const body = fs.readFileSync(path.join(process.cwd(), "content", "resume.html"), "utf8");
  return (
    <main id="main" className="resume mx-auto max-w-3xl px-5 py-12">
      <p className="mb-6">
        <a className="button-solid" href={pdf} download data-pdf><Download size={16} aria-hidden="true" /> Download PDF</a>
      </p>
      {/* Your own file in this repository, so its HTML is trusted. */}
      <div dangerouslySetInnerHTML={{ __html: body }} />
      <p className="mt-10"><a className="link" href="/#main">Back to the portfolio</a></p>
    </main>
  );
}
