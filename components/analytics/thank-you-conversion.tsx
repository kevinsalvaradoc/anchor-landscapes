"use client";

import { useSearchParams } from "next/navigation";
import { LeadConversion } from "./tracking";

/** Reads the ?ref=lead marker the form action adds after a real submission. */
export function ThankYouConversion() {
  const params = useSearchParams();
  return <LeadConversion real={params.get("ref") === "lead"} />;
}
