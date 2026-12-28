import fs from "node:fs";
import path from "node:path";
import { Download, Eye, X } from "lucide-react";
import { site } from "@/content/site";

const pdf = "/Ajibola-Ajo-Anthony-Resume.pdf";

// The pop-up behind the Resume button. public/resume.js opens it; without script the button goes to /resume/.
export function ResumeDialog() {
  const body = fs
    .readFileSync(path.join(process.cwd(), "content", "resume.html"), "utf8")
    .replace("<h1>", '<p class="cv-name">')
    .replace("</h1>", "</p>");
  return (
    <dialog className="cv" data-cv aria-labelledby="cv-title">
      <div className="cv-inner">
        <div className="cv-bar">
          <h2 id="cv-title">Resume</h2>
          <button type="button" data-cv-close aria-label="Close"><X size={18} aria-hidden="true" /></button>
        </div>
        <p className="cv-who">{site.name} · {site.title}</p>
        <div className="cv-actions">
          <button type="button" className="button-solid" data-cv-view><Eye size={16} aria-hidden="true" /> View</button>
          <a className="button-line" href={pdf} download data-pdf><Download size={16} aria-hidden="true" /> Download PDF</a>
        </div>
        {/* Your own file in this repository, so its HTML is trusted. */}
        <div className="resume cv-full" data-cv-full tabIndex={-1} hidden dangerouslySetInnerHTML={{ __html: body }} />
      </div>
    </dialog>
  );
}
