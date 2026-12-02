export type PublishedProject = {
  slug: string;
  name: string;
  industry: string;
  location: string;
  overview: string;
  challenge: string;
  analysis: string;
  findings: string[];
  recommendations: string;
};

// Add a case study here only after the business's explicit consent is documented.
// Keep unapproved drafts outside public application source and public assets.
export const projects: PublishedProject[] = [];
