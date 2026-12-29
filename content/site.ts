export const site = {
  name: "Ajibola-Ajo Anthony",
  title: "Cloud & DevOps Engineer",
  location: "Lagos, Nigeria",
  headline: "I introduced containers and cut deployments from hours to minutes.",
  intro:
    "I run 14+ production Linux servers across AWS, DigitalOcean, MTN Cloud and Cybercloud, with the delivery pipelines, backups, hardening and incident response around them.",
  description:
    "Ajibola-Ajo Anthony, Cloud & DevOps Engineer in Lagos. Containerisation, CI/CD, cloud migration, production Linux, hardening and backups, with public code.",
  email: "ajibolaajoanthony@gmail.com",
  github: "https://github.com/ajotony",
  linkedin: "https://linkedin.com/in/anthony-ajibola-ajo",
  // Set NEXT_PUBLIC_SITE_URL when you know the domain, for example https://example.com
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "",
};

// What I do, in my own words.
export const whatIDo =
  "I take an application from a service someone deploys by hand to a release path the team can repeat: containerised, built and shipped by a pipeline, running on servers that are hardened, backed up and watched. When it breaks, I follow the evidence through application, database, network and operating system.";

export const principles = [
  { title: "Repeatable beats manual", text: "Releases go through pipelines and server setup goes into code." },
  { title: "Plan the way back", text: "Before a risky change, know how you get in again and how you undo it." },
  { title: "Evidence before theory", text: "Logs and performance history first, then the explanation." },
  { title: "Name the owner", text: "Say what is mine and what is a vendor's, and write down what happened." },
];

// The figures under the headline. Only keep what you can explain in an interview.
export const facts = [
  { value: "Hours → mins", label: "deployment time after containerising" },
  { value: "10+", label: "production and staging apps containerised" },
  { value: "14+", label: "production Linux servers" },
  { value: "Dev → Prod", label: "development, UAT, staging, production" },
];
