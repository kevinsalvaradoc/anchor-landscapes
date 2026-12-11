import type { GlobalConfig } from "payload";
import { anyone, signedIn } from "../access";
import { revalidateGlobal } from "../hooks";
import { faqsField, paragraphsField, titleBodyList } from "../fields";

const access = { read: anyone, update: signedIn };

export const HomePage: GlobalConfig = {
  slug: "home-page",
  label: "Home page",
  admin: { group: "Pages" },
  access,
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    { name: "headline", type: "text", required: true },
    { name: "subheadline", type: "textarea", required: true },
    { name: "heroBuilt", label: "Hero photo", type: "upload", relationTo: "media" },
    titleBodyList("trustPoints", "Trust strip (under the hero)"),
    { name: "servicesHeading", type: "text" },
    { name: "servicesIntro", label: "Line under the services heading", type: "text" },
    { name: "whyHeading", label: "About Anchor: heading", type: "text" },
    { name: "intro", label: "About Anchor: paragraph", type: "textarea" },
    titleBodyList("whyPoints", "About Anchor: points (About page)"),
    { name: "processHeading", type: "text" },
    { name: "processIntro", label: "Line under the process heading", type: "text" },
    titleBodyList("processSteps", "Process steps"),
    faqsField,
    { name: "ctaHeading", type: "text" },
    { name: "ctaBody", type: "textarea" },
  ],
};

/** About page (Kevin's structure, 10 Dec 2026). Empty fields fall back to the site defaults. */
export const AboutPage: GlobalConfig = {
  slug: "about-page",
  label: "About page",
  admin: { group: "Pages" },
  access,
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    { type: "collapsible", label: "Hero", fields: [
      { name: "heroHeading", label: "Heading", type: "text" },
      { name: "heroIntro", label: "Intro", type: "textarea" },
      { name: "heroPhoto", label: "Photo", type: "upload", relationTo: "media" },
    ] },
    { type: "collapsible", label: "Our story", fields: [
      { name: "storyHeading", label: "Heading", type: "text" },
      paragraphsField("story", "Paragraphs"),
    ] },
    { type: "collapsible", label: "Founder", fields: [
      { name: "founderName", label: "Name", type: "text" },
      { name: "founderRole", label: "Role", type: "text" },
      { name: "founderTagline", label: "Short line under the name", type: "textarea" },
      paragraphsField("founderBio", "Biography"),
      { name: "founderPhoto", label: "Photo", type: "upload", relationTo: "media", admin: { description: "A real photo of Kevin. Leave empty to show text only." } },
    ] },
    { type: "collapsible", label: "Timeline", fields: [
      { name: "timelineHeading", label: "Heading", type: "text" },
      { name: "timeline", type: "array", fields: [
        { name: "period", label: "Year or period", type: "text", required: true },
        { name: "title", type: "text", required: true },
        { name: "body", type: "textarea", required: true },
      ] },
    ] },
    { type: "collapsible", label: "Broader construction background", fields: [
      { name: "backgroundHeading", label: "Heading", type: "text" },
      { name: "backgroundIntro", label: "Intro", type: "textarea" },
      { name: "companies", type: "array", fields: [
        { name: "name", type: "text", required: true },
        { name: "body", type: "textarea", required: true },
        { name: "photo", type: "upload", relationTo: "media" },
      ] },
    ] },
    { type: "collapsible", label: "Standards and closing", fields: [
      { name: "standardsHeading", label: "Standards heading", type: "text" },
      titleBodyList("standards", "Standards"),
      { name: "philosophy", label: "Philosophy line", type: "text" },
      { name: "ctaHeading", label: "Closing heading", type: "text" },
    ] },
  ],
};

export const globals = [HomePage, AboutPage];
