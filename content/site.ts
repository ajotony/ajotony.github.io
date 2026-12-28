export const site = {
  name: "Ajibola-Ajo Anthony",
  title: "Cloud & DevOps Engineer",
  location: "Lagos, Nigeria",
  headline: "I turn slow, manual releases into container deployments that take minutes.",
  intro:
    "Cloud & DevOps Engineer running production Linux across multiple clouds, with Docker Swarm, GitHub Actions, Ansible, Terraform and security built in.",
  description:
    "Ajibola-Ajo Anthony, Cloud & DevOps Engineer in Lagos. Containerised releases, CI/CD, production Linux, backups and security, with public code.",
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
  { value: "1 hr → mins", label: "deployment time after containerising" },
  { value: "10+", label: "applications containerised" },
  { value: "14+", label: "production Linux servers" },
  { value: "Dev → Prod", label: "development, UAT, staging, production" },
];
