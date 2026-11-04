export interface TopicSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface TopicContent {
  /** meta title, already keyword-oriented */
  title: string;
  /** meta description */
  description: string;
  h1: string;
  lead: string;
  sections: TopicSection[];
  /** visible Q&A, also used for FAQPage JSON-LD */
  faqs: [string, string][];
}
