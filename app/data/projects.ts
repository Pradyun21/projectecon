export type PublishedProject = {
  slug: string;
  name: string;
  industry: string;
  overview: string;
  challenge: string;
  analysis: string;
  findings: string[];
  recommendations: string;
};

// Add a case study here only after the business's explicit consent is documented.
// Keep unapproved drafts outside public application source and public assets.
export const projects: PublishedProject[] = [
  {
    slug: "basilico",
    name: "Basilico",
    industry: "Italian restaurant",
    overview: "Basilico serves Italian dishes including pasta, entrées, appetizers, and desserts.",
    challenge: "Basilico wanted to decide which dishes to keep, adjust, or promote while preserving variety on the menu.",
    analysis: "We compared average daily orders for each dish across sales periods using exact Poisson rate tests. We adjusted for the number of dishes tested to reduce false signals, then considered ingredient costs where available alongside demand.",
    findings: [
      "Most changes in demand were preliminary signals worth testing before making permanent menu decisions.",
      "Looking at demand alongside ingredient costs gave a fuller picture of which dishes to keep or promote.",
    ],
    recommendations: "Test one change at a time, such as pausing a dish, adjusting its price or description, or promoting it through better menu placement. Track what guests order and gather feedback before making changes permanent.",
  },
  {
    slug: "hot-tuna-wok-and-roll",
    name: "Hot Tuna Wok and Roll",
    industry: "Asian fusion restaurant",
    overview: "Hot Tuna Wok and Roll is an Asian fusion restaurant in Harrisburg, North Carolina.",
    challenge: "The restaurant wanted to help nearby diners discover it and give them more reasons to return.",
    analysis: "We reviewed the local market and compared how other small restaurants use online listings, loyalty programs, and community events to attract diners. We used those examples to identify ideas the restaurant could test and measure.",
    findings: [
      "The residential setting suggested that reaching diners as they plan where to eat could be especially useful.",
      "The weekday lunch special and recurring events offered starting points for testing ways to encourage return visits.",
    ],
    recommendations: "Keep the Google Business Profile current, count daily visits, promote recurring events and track attendance, and test a simple rewards program linked to the weekday lunch special.",
  },
];
