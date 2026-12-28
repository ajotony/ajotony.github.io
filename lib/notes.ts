import fs from "node:fs";
import path from "node:path";

export interface Note { slug: string; title: string; date: string; summary: string; body: string; minutes: number }

const dir = path.join(process.cwd(), "content", "notes");

// A note is a Markdown file with a short header. Files starting with "_" or marked draft are skipped.
export function getNotes(): Note[] {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), "utf8");
      const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
      if (!match) throw new Error(`${file}: missing the header between --- lines`);
      const meta = Object.fromEntries(
        match[1].split(/\r?\n/).map((line) => {
          const i = line.indexOf(":");
          return [line.slice(0, i).trim(), line.slice(i + 1).trim()];
        }),
      );
      return { slug: file.replace(/\.md$/, ""), title: meta.title, date: meta.date, summary: meta.summary, body: match[2], minutes: Math.max(1, Math.round(match[2].split(/\s+/).length / 200)), draft: meta.draft === "true" };
    })
    .filter((n) => !n.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}
