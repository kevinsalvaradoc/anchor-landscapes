import type { Metadata } from "next";
import { connection } from "next/server";
import config from "@payload-config";
import { generatePageMetadata, RootPage } from "@payloadcms/next/views";

import { importMap } from "../importMap.js";

// The admin is rendered per request (Payload reads the session, time and
// random values while rendering), so it opts out of prerendering and of
// instant-navigation validation. The public site stays fully prerendered.
export const instant = false;

type Args = {
  params: Promise<{ segments: string[] }>;
  searchParams: Promise<{ [key: string]: string | string[] }>;
};

export const generateMetadata = async ({ params, searchParams }: Args): Promise<Metadata> => {
  await connection();
  return generatePageMetadata({ config, params, searchParams });
};

export default async function Page({ params, searchParams }: Args) {
  await connection();
  return RootPage({ config, params, searchParams, importMap });
}
