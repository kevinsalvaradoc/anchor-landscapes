/**
 * Wording retired by the client brief of 5 Dec 2026 (no in-house-only claims,
 * five-step process names). scripts/seed-content.ts swaps these exact phrases
 * in content already loaded into Payload; text edited in /admin no longer
 * matches and is left alone.
 */
export const briefWording: [old: string, next: string][] = [
  ["Both. The same team draws the plan and builds it, so you have one point of contact from the first consultation to the final walkthrough.", "Both. We design the project with you, then manage construction and coordinate the qualified trades it needs, so you have one point of contact from the first consultation to the final walkthrough."],
  ["When one team draws all of it and the same team builds it, nothing gets lost between the plan and the yard.", "When one company designs all of it and manages the build, nothing gets lost between the plan and the yard."],
  ["We start with how you want to use the space, draw it to scale, agree the materials with you, and then build exactly what was drawn.", "We start with how you want to use the space, draw it to scale, agree the materials with you, and then manage construction so the result matches what was drawn."],
  ["Because the same team designs and builds it, the plan is built the way it was drawn.", "Because Anchor designs it and manages the construction, the plan is built the way it was drawn."],
  ["Outdoor spaces for Glencoe homeowners, designed and built by one team from first drawing to final walkthrough.", "Outdoor spaces for Glencoe homeowners, designed and managed by Anchor from the first drawing to the final walkthrough."],
  ["patios, pergolas, planting and complete renovations from one team.", "patios, pergolas, planting and complete renovations, with one point of contact."],
  ["walkways, fences and planting for Skokie homes, designed and built by one team.", "walkways, fences and planting for Skokie homes, designed and managed by Anchor."],
  ["Every Glencoe project is designed and built by the same team. You meet one point of contact on the first site walk, review the design with them and see them on site through construction", "Every Glencoe project has one point of contact. You meet them on the first site walk, review the design with them and see them on site through construction"],
  ["From the first site walk to the final walkthrough, one Anchor team designs and builds your project. You deal with one point of contact, and the people who drew the plan are the people who see it built.", "From the first site walk to the final walkthrough, Anchor designs your project and manages its construction. You deal with one point of contact, and the people who drew the plan oversee it on site."],
  ["One Anchor team designs and builds the whole project, so the plan you approve is the plan that gets built.", "Anchor designs the whole project and manages its construction, so the plan you approve is the plan that gets built."],
  ["From a single patio to a full backyard renovation, the same Anchor team designs and builds your project, with one point of contact", "From a single patio to a full backyard renovation, Anchor designs your project and manages the build, with one point of contact"],
  ["Whatever the scope, one Anchor team handles the whole project, from the first site walk and design through to the finished build.", "Whatever the scope, Anchor manages the whole project, from the first site walk and design through to the finished build."],
  ["From that first visit through design and construction, the same Anchor team stays with your project", "From that first visit through design and construction, the same point of contact stays with your project"],
  ["One Anchor team designs and builds the whole project, from the first site walk to the final walkthrough, with one point of contact throughout.", "Anchor designs the whole project and manages its construction, from the first site walk to the final walkthrough, with one point of contact throughout."],
  ["Every Glenview project is designed and built by the same Anchor team, with one point of contact", "Every Glenview project is designed and managed by Anchor, with one point of contact"],
  ["From the first site walk to the final walkthrough, one Anchor team designs and builds your project.", "From the first site walk to the final walkthrough, Anchor designs your project and manages its construction."],
  ["Our design work in Winnetka usually starts with the trees.", "In Winnetka, design usually starts with the trees."],
  ["Most Winnetka clients come to us with more than one project in mind: a patio, a pergola, new planting and better screening from neighbors.", "Many Winnetka projects combine several pieces: a patio, a pergola, new planting and better screening from neighbors."],
  ["You deal with one point of contact, and the people who drew the plan oversee it on site.", "You deal with one point of contact, and the design is followed through on site."],
  ["One point of contact from first visit to walkthrough.", "Your project is planned, scheduled and overseen for you."],
];

/** Applies briefWording to every string inside a value; returns the new value and whether anything changed. */
export function rewordDeep<T>(value: T): { value: T; changed: boolean } {
  let changed = false;
  const walk = (v: unknown): unknown => {
    if (typeof v === "string") {
      let out = v;
      for (const [from, to] of briefWording) if (out.includes(from)) out = out.split(from).join(to);
      if (out !== v) changed = true;
      return out;
    }
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
    return v;
  };
  return { value: walk(value) as T, changed };
}
