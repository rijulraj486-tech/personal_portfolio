export type Certification = {
  title: string;
  issuer: string;
  earned: string;
  type: string;
  image: string;
  width: number;
  height: number;
  url?: string;
};

export const certifications: readonly Certification[] = [
  {
    title: "Microsoft Applied Skills: Develop a Generative AI Chat App Using the Microsoft Foundry SDK",
    issuer: "Microsoft",
    earned: "October 2, 2026",
    type: "Applied skill",
    image: "/image/certifications/microsoft-generative-ai.webp",
    width: 2288,
    height: 1238,
    url: "https://learn.microsoft.com/en-us/users/rijulraj-4278/credentials/applied-skill/build-a-generative-ai-chat-app",
  },
  {
    title: "Microsoft Applied Skills: Get Started Developing Agents in Microsoft Foundry",
    issuer: "Microsoft",
    earned: "September 23, 2026",
    type: "Applied skill",
    image: "/image/certifications/microsoft-ai-agents.webp",
    width: 2288,
    height: 1238,
    url: "https://learn.microsoft.com/en-us/users/rijulraj-4278/credentials/applied-skill/get-started-developing-agents-in-microsoft-foundry",
  },
  {
    title: "Introduction to Programming With C#",
    issuer: "Microsoft · Coursera",
    earned: "December 16, 2025",
    type: "Course completion certificate",
    image: "/image/certifications/microsoft-csharp.webp",
    width: 2420,
    height: 1870,
    url: "https://coursera.org/verify/144929IF6MKA",
  },
  {
    title: "Foundations of Coding Full-Stack",
    issuer: "Microsoft · Coursera",
    earned: "November 29, 2025",
    type: "Course completion certificate",
    image: "/image/certifications/microsoft-full-stack-foundations.webp",
    width: 2420,
    height: 1870,
    url: "https://coursera.org/verify/I9CO48B08TD9",
  },
  {
    title: "Certification in Web Designing, UI & UX",
    issuer: "Academy of Media and Design LLP",
    earned: "May 2024",
    type: "Professional certificate",
    image: "/image/certifications/web-design-ui-ux.webp",
    width: 2706,
    height: 1958,
  },
];
