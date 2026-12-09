import type {Store as IStore} from "./types";

import {cacheLife, cacheTag} from "next/cache";

import {fetchCsv} from "~/utils/csv";

function normalizeImageUrl(url?: string): string {
  if (!url) return "";

  const trimmed = url.trim();
  const driveMatch =
    trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) ||
    trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);

  if (trimmed.includes("drive.google.com") && driveMatch?.[1]) {
    return `https://drive.google.com/thumbnail?id=${driveMatch[1]}&sz=w1200`;
  }

  return trimmed;
}

export default {
  fetch: async (): Promise<IStore> => {
    "use cache";

    cacheLife("max");
    cacheTag("store");

    if (process.env.USE_MOCKS === "true") {
      return import("./mocks/default.json").then((result: {default: IStore}) => result.default);
    }

    const rows = await fetchCsv<Partial<IStore>>(process.env.STORE, "store");
    const store = rows.at(0);

    if (!store) {
      throw new Error("store: the sheet has no data rows, expected one row below the header");
    }

    if (!store.title) {
      throw new Error('store: row 2 has an empty "title" column');
    }

    return {
      ...store,
      menu: normalizeImageUrl(store.menu),
    } as IStore;
  },
};