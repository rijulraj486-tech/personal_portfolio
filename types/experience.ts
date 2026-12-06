export type Experience = {
  organization: string;
  organizationDetail: string;
  location: string;
  role: string;
  period: string;
  summary?: string;
  responsibilities: readonly string[];
  projectLinks?: readonly { label: string; href: string }[];
};
