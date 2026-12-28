"use client";

import type { ArchiveSearchDataset } from "@/lib/search";

let cachedSearchDataset: ArchiveSearchDataset | null = null;
let inFlightSearchRequest: Promise<ArchiveSearchDataset> | null = null;

export function getCachedSearchDataset(): ArchiveSearchDataset | null {
  return cachedSearchDataset;
}

/**
 * Fetches /api/search once per browser session and shares the cached result
 * across the navbar, Cmd+K modal, and Submit modal without duplicate requests.
 */
export async function fetchSearchDatasetOnce(): Promise<ArchiveSearchDataset> {
  if (cachedSearchDataset) {
    return cachedSearchDataset;
  }

  if (inFlightSearchRequest) {
    return inFlightSearchRequest;
  }

  inFlightSearchRequest = fetch("/api/search")
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(`Search API failed with status ${response.status}`);
      }
      const data = (await response.json()) as ArchiveSearchDataset;
      cachedSearchDataset = data;
      return data;
    })
    .finally(() => {
      inFlightSearchRequest = null;
    });

  return inFlightSearchRequest;
}
