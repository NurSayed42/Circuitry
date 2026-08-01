import "server-only";
import { createClient } from "@sanity/client";

/**
 * Write-capable client for server-side mutations only (e.g. saving contact
 * form submissions as "message" documents). Never import this from a
 * client component — the token must stay server-side.
 */
export const sanityWriteClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "n3cxmunl",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-03-01",
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
});
