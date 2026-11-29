/* Payload admin root layout, kept apart from the (site) layout so the public
   site's header, motion and fonts never load in the admin. */
import config from "@payload-config";
import "@payloadcms/next/css";
import type { ServerFunctionClient } from "payload";
import { handleServerFunctions, RootLayout } from "@payloadcms/next/layouts";
import type React from "react";

import { importMap } from "./admin/importMap.js";
import "./custom.css";

const serverFunction: ServerFunctionClient = async function (args) {
  "use server";
  return handleServerFunctions({ ...args, config, importMap });
};

// RootLayout wraps the admin in its own Suspense when cacheComponents is on
// (withPayload sets PAYLOAD_CACHE_COMPONENTS_ENABLED), so nothing here may
// read request data outside it.
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <RootLayout config={config} importMap={importMap} serverFunction={serverFunction}>
      {children}
    </RootLayout>
  );
}
