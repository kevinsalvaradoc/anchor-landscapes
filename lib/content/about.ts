// About page defaults: Kevin's copy and structure from Fiverr chat, 10 Dec 2026
// (docs/brief/2026-12-10/kevin-chat-copy.md). Seeded into the Payload
// "about-page" global; edits in /admin win.
import type { SitePhoto } from "./site";

export type AboutContent = {
  heroHeading: string;
  heroIntro: string;
  heroPhoto: SitePhoto;
  storyHeading: string;
  story: string[];
  founderName: string;
  founderRole: string;
  founderTagline: string;
  founderBio: string[];
  founderPhoto?: SitePhoto;
  timelineHeading: string;
  timeline: { period: string; title: string; body: string }[];
  backgroundHeading: string;
  backgroundIntro: string;
  companies: { name: string; body: string; photo?: SitePhoto }[];
  standardsHeading: string;
  standards: { title: string; body: string }[];
  philosophy: string;
  ctaHeading: string;
};

export const aboutDefaults: AboutContent = {
  heroHeading: "Thoughtfully Designed. Built with Purpose.",
  heroIntro:
    "At Anchor Landscapes, we believe your outdoor space should be a natural extension of your home, a place to gather, unwind and create lasting memories. We specialize in landscape design and construction throughout Chicago's North Shore and surrounding communities.",
  heroPhoto: {
    src: "/images/supplied/pergola-dining-terrace.webp",
    alt: "Backyard terrace with a timber pergola over an outdoor dining table, stone fireplace, lawn and hydrangeas",
    width: 1672,
    height: 941,
    placeholder: true,
  },
  storyHeading: "Rooted in Experience. Built with Purpose.",
  story: [
    "Our story began in early 2020 with a commitment to hard work, dependable service and building lasting relationships. What started in snow and ice management quickly expanded into landscape maintenance and installation services that same year.",
    "Over the following years, our experience, knowledge and capabilities continued to grow. From smaller landscape improvements to increasingly comprehensive construction projects, each opportunity helped shape the standards and expertise behind our work today.",
    "In 2025, Anchor Landscapes was established with a clear purpose: to specialize in exceptional landscape design, installation and outdoor construction.",
    "Backed by a broader background in residential construction and exterior improvements, we understand that creating a beautiful outdoor space requires more than an eye for design. It requires thoughtful planning, construction expertise, attention to detail and a dedicated team working toward one vision.",
    "Today, we focus on transforming outdoor spaces through an integrated design-build approach. From beautifully reimagined front yards to complete backyard transformations, we handle every stage of the project, from the initial vision to the finishing details.",
    "Our goal is to create timeless outdoor spaces that complement your home, reflect your lifestyle and bring people together.",
  ],
  founderName: "Kevin A.",
  founderRole: "Founder & General Manager",
  founderTagline:
    "Entrepreneur. Construction professional. Founder of Anchor Landscapes, KSA Construction and Alderline Exteriors.",
  founderBio: [
    "Kevin A. is the Founder and General Manager of Anchor Landscapes, bringing a diverse background in construction, landscaping, exterior improvements and business operations.",
    "Beginning his entrepreneurial journey in 2020, Kevin developed hands-on experience in snow and ice management, landscape maintenance and installations before expanding into larger and more complex construction projects.",
    "In 2024, he established KSA Construction, followed by Alderline Exteriors in 2025, further expanding his experience in construction, roofing, siding and exterior improvements.",
    "Through his involvement across these businesses, Kevin has developed a comprehensive understanding of project planning, construction methods, material selections, team management and quality control.",
    "His vision for Anchor Landscapes is to combine this experience with specialized expertise in landscape design and construction, providing homeowners with one dedicated team capable of bringing their entire outdoor vision to life.",
    "Kevin believes that exceptional results begin with thoughtful planning, strong communication, personal accountability and a commitment to craftsmanship.",
  ],
  timelineHeading: "Built Through Experience.",
  timeline: [
    { period: "2020", title: "Where It All Began", body: "Established snow removal operations before expanding into landscape maintenance and installations later that year." },
    { period: "2021 to 2023", title: "Building Our Foundation", body: "Continued growing our landscaping and snow management operations, developing practical experience, customer relationships and construction capabilities." },
    { period: "2024", title: "Expanding Into Construction", body: "Established KSA Construction, expanding our expertise into larger and more comprehensive construction projects." },
    { period: "2025", title: "A New Chapter", body: "Established Anchor Landscapes and Alderline Exteriors, creating specialized businesses focused on landscape construction and exterior improvements." },
    { period: "Today", title: "Complete Outdoor Transformations", body: "Anchor Landscapes specializes exclusively in landscape design, installation and outdoor construction, bringing years of experience and specialized expertise together under one dedicated team." },
  ],
  backgroundHeading: "More Than Landscape Expertise.",
  backgroundIntro:
    "Our leadership's diverse construction background brings a comprehensive understanding of how outdoor spaces connect with the architecture, structure and functionality of your home.",
  companies: [
    { name: "Anchor Landscapes", body: "Landscape design, installation and outdoor construction." },
    { name: "KSA Construction", body: "Comprehensive construction projects and project management." },
    { name: "Alderline Exteriors", body: "Roofing, siding, gutters and exterior improvements." },
  ],
  standardsHeading: "The Standards Behind Our Work.",
  standards: [
    { title: "Thoughtful Design", body: "Every project begins with understanding your home, vision and lifestyle." },
    { title: "Exceptional Craftsmanship", body: "Specialized expertise and attention to the details that matter." },
    { title: "Complete Project Management", body: "One dedicated team handling every stage of your project." },
    { title: "Personalized Service", body: "Clear communication, transparency and personal accountability." },
  ],
  philosophy: "One Vision. One Team. From Design to Completion.",
  ctaHeading: "Let's Create Something Exceptional.",
};
