import { useMemo } from "react";
import Fuse from "fuse.js";
import { fieldDefinitions } from "../services/mockData";

const searchableFields = fieldDefinitions.map((field, index) => ({
  ...field,
  index,
  searchText: [field.label, ...field.aliases].join(" "),
}));

const fuse = new Fuse(searchableFields, {
  keys: [
    { name: "label", weight: 2 },
    { name: "aliases", weight: 1.5 },
    { name: "searchText", weight: 1 },
  ],
  threshold: 0.4,
  includeScore: true,
});

export function useCommandSearch(query) {
  const results = useMemo(() => {
    if (!query || query.trim().length === 0) {
      return [];
    }
    return fuse.search(query).map((result) => ({
      ...result.item,
      score: result.score,
    }));
  }, [query]);

  const topMatch = results.length > 0 ? results[0] : null;

  return { results, topMatch };
}
