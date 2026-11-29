import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from "payload";

/** One tag for all site content: a small site, so any save refreshes every page. */
export const CMS_TAG = "cms";

// next/cache is imported lazily: the Payload CLI (types, migrations, seeds)
// loads this config outside Next, where there is nothing to revalidate.
async function refresh() {
  try {
    const { revalidateTag } = await import("next/cache");
    revalidateTag(CMS_TAG, { expire: 0 });
  } catch {
    // Outside a Next request: nothing to revalidate.
  }
}

export const revalidateAfterChange: CollectionAfterChangeHook = async ({ doc }) => {
  await refresh();
  return doc;
};
export const revalidateAfterDelete: CollectionAfterDeleteHook = async ({ doc }) => {
  await refresh();
  return doc;
};
export const revalidateGlobal: GlobalAfterChangeHook = async ({ doc }) => {
  await refresh();
  return doc;
};
