import type { GlobalConfig } from "payload";
import { anyone, signedIn } from "../access";
import { revalidateGlobal } from "../hooks";
import { faqsField, titleBodyList } from "../fields";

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
    { name: "intro", label: "Statement under the hero", type: "textarea" },
    { name: "heroBuilt", label: "Hero photo", type: "upload", relationTo: "media" },
    { name: "servicesHeading", type: "text" },
    { name: "processHeading", type: "text" },
    titleBodyList("processSteps", "Process steps"),
    faqsField,
    { name: "ctaHeading", type: "text" },
    { name: "ctaBody", type: "textarea" },
  ],
};

export const globals = [HomePage];
