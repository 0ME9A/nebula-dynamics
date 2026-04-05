import type { JSX, ReactElement } from "react";

export type TLink = {
  id?: string;
  href: string;
  label: string;
  external?: boolean;
};

export type TFooterLink = {
  id: string;
  title: string;
  links: TLink[];
};

export type TEmailPrimary = string;

export type TPhonePrimary = {
  code: string;
  number: string;
};

export type TEmailConfig = {
  primary: TEmailPrimary;
  [key: string]: string; // support, pitches, etc.
};

export type TPhoneConfig = {
  primary: TPhonePrimary;
  [key: string]: TPhonePrimary; // support, sales, etc.
};

export type TAddress = {
  building: string;
  near: string;
  pinCode: string;
  city: string;
  state: string;
  country: string;
  fullAddress: string;
  googleMap?: string;
};

export type TCompanyInfo = {
  name: string;
  fullName: string;
  website: string;
  about: string;
  address: {
    headOffice: TAddress;
  };
  phone: {
    primary: {
      code: string;
      number: string;
    };
  };
  email: TEmailConfig;
  officeTime: {
    time: {
      open: string[];
      close: string[];
    };
    day: {
      open: string[];
      close: string[];
    };
  };
  registryId: string;
  ventureCode: string;
  copyRights: string;
};

export type TContactInfoCard = {
  id: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
  value: string;
  href?: string;
  isAddress?: boolean;
};

export type TTag = {
  label: string;
  color: string;
};

export type TWrapper = {
  l: string;
  r: string;
};

export type TImg = {
  src: string;
  alt: string;
};

export type SMINames =
  | "twitter"
  | "linkedin"
  | "instagram"
  | "facebook"
  | "youtube";

// country code
export type CountryCodeInt = {
  country: string;
  code: string;
  iso: string;
};

// faqs
export type TFaq = {
  id: string;
  question: string;
  answer: string;
};

export type TFaqCategory = {
  id: string;
  category: string;
  items: TFaq[];
};

// team
export type TMember = {
  id: string;
  img: TImg;
  name: string;
  role: string;
  about: string;
  location: string;
  team: string;
  follow: TLink[];
};

export type TTeams = {
  id: string;
  heading: string;
  members: TMember[];
};

// pitch form data
export type TPitchFormData = {
  founderName: string;
  email: string;
  phoneNumber?: string;
  linkedInProfile?: string;
  companyName: string;
  websiteLink?: string;
  yearFounded?: string;
  fundingStage: string;
  teamSize?: string;
  pitchDeck: File;
  startupDescription: string;
  fundingRequired?: string;
  uniqueQualification: string;
};

// impact stats
export type TImpactStats = {
  id: string;
  value: number;
  wrapper: {
    l: string;
    r: string;
  };
  label: string;
  icon?: JSX.Element;
  desc?: string;
  animate?: boolean;
};

// tailwindCss breakpoint
export type TBreakpointName = "base" | "sm" | "md" | "lg" | "xl" | "2xl";

export interface TBreakpointInfo {
  name: TBreakpointName;
  width: number;
}

// investment
export type TInvestment = {
  id: string;
  img: TImg;
  title: string;
  desc: string;
  link: TLink;
};

// program preview
export type TProgramPreview = {
  id: string;
  title: string;
  desc: string;
  icon: JSX.Element;
  link?: TLink;
};

// process
export type TProcess = {
  id: string;
  title: string;
  desc: string | ReactElement;
};

// simple card data
export type TCard = {
  id: string;
  title: string;
  desc: string;
  icon?: JSX.Element;
  link?: TLink;
};

// volunteer
export type TVolunteer = {
  id: string;
  title: string;
  desc: string;
  icon: JSX.Element;
  link: TLink;
};

// project
export type TProject = {
  id: string;
  title: string;
  desc: string;
  location: string;
  status: "ongoing" | "completed" | "upcoming";
  slug: string;
  preview: TImg;
  activity: string[];
  impact: string[];
  link: TLink;
};

// testimonial
export type TTestimonial = {
  id: string;
  name: string;
  role: string;
  message: string;
  img: TImg;
  location?: string;
  color?: string;
};

export type TFromFounder = {
  id: string;
  name: string;
  message: string;
  img: TImg;
};

// blogs
export type TBlogMeta = {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  img: TImg;
  slug: string;
  tags: string[];
};

export type TEventMeta = {
  id: string;
  date: string;
  title: string;
  location: string;
  desc: string;
  slug: string;
  img: TImg;
  status: string;
};

export type TOngoingProjectsMeta = {
  id: string;
  slug: string;
  title: string;
  desc: string;
  date: string;
  status: string;
  location: string;
  img: TImg;
};

export type TBlog = {
  id: string;
  attributes: {
    title: string;
    slug: string;
    content: string;
    featuredImage: {
      data: {
        attributes: {
          url: string;
          alternativeText: string;
        };
      };
    };
    author: {
      data: {
        attributes: {
          name: string;
        };
      };
    };
    publishedAt: string;
  };
};

// gallery
export type TGallery = {
  id?: string;
  img: TImg;
};

// research
export type TResearch = {
  id: number;
  title: string;
  summary: string;
  highlights: string[];
  published: string;
  downloadUrl: string;
  imageUrl: string;
  tags: string[];
};

// company portfolio
export type TCompanyPortfolio = {
  id: string;
  name: string;
  sector: string;
  stage: string;
  invested: number;
  hq: string;
  description: string;
  website: string;
};

export type TPortfolio = {
  id: string;
  category: string;
  companies: TCompanyPortfolio[];
};

// pitch us form
export type TPitchUsFormState = {
  name: string;
  email: string;
  phone: string;
  company: string;
  website: string;
  stage: string;
  sector: string;
  deck: string;
  pitch: string;
  teamSize: string;
  hq: string;
  referral: string;
  privacy: boolean;
};

// contact us form
export type TContactUsFormState = {
  name: string;
  email: string;
  phone?: string;
  message: string;
  privacy: boolean;
};

// donation
export type TSupport = {
  id: string;
  support: {
    min: number;
    max: number;
  };
  utilization: string;
};

// internship form
export type TInternshipFormState = {
  name: string;
  email: string;
  phone: string;
  institution: string;
  interest: string;
  duration: string;
  statement: string;
  privacy: boolean;
};
