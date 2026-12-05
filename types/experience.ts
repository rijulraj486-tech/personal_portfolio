export type Experience = {
  organization: string;
  organizationDetail: string;
  location: string;
  role: string;
  period: string;
  responsibilities: readonly string[];
  projectLinks?: readonly { label: string; href: string }[];
};
