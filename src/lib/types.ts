export type FaqItem = {
  question: string;
  answer: string;
};

export type Service = {
  slug: string;
  name: string;
  shortDescription: string;
  seoTitle: string;
  metaDescription: string;
  intro: string;
  benefits: string[];
  process: string[];
  faqs: FaqItem[];
  relatedSlugs: string[];
};

export type LocationPage = {
  slug: string;
  city: string;
  seoTitle: string;
  metaDescription: string;
  intro: string;
  localInsights: string[];
  projectFocus: string[];
  faqs: FaqItem[];
};

export type BlogPost = {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  excerpt: string;
  published: string;
  readTime: string;
  sections: {
    heading: string;
    body: string;
  }[];
  faqs: FaqItem[];
};
