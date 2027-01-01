import type { Entry, Section } from "@/data/cv";

export interface OutlineNode {
  id: string;
  label: string;
  children?: OutlineNode[];
}

/** Lowercase, hyphen-separated slug suitable for an element id (keeps CJK characters). */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}

/** Entries of one section paired with stable, unique anchor ids. */
function withIds(sectionId: string, entries: Entry[]): { entry: Entry; id: string }[] {
  const seen = new Map<string, number>();
  return entries.map((entry) => {
    const base = `${sectionId}-${slugify(entry.title)}`;
    const count = (seen.get(base) ?? 0) + 1;
    seen.set(base, count);
    return { entry, id: count === 1 ? base : `${base}-${count}` };
  });
}

/** Anchor ids for the entries of one section, in order. */
export function entryIds(sectionId: string, entries: Entry[]): string[] {
  return withIds(sectionId, entries).map((item) => item.id);
}

/** The document outline: every section with its entries nested underneath. */
export function buildOutline(sections: Section[]): OutlineNode[] {
  return sections.map((section) => ({
    id: section.id,
    label: section.title,
    children: withIds(section.id, section.entries ?? []).map(({ entry, id }) => ({
      id,
      label: entry.outline ?? entry.title,
    })),
  }));
}
