export interface Link {
  label: string;
  href: string;
}

export interface Entry {
  /** Heading: role, institution, project, paper, or award. May contain inline HTML. */
  title: string;
  /** Short label shown in the document outline; defaults to `title`. */
  outline?: string;
  /** Second line: organisation, degree, supervisor, or context. */
  subtitle?: string;
  /** Right-aligned date or date range. */
  meta?: string;
  /** Right-aligned, emphasised line under `meta` (e.g. GPA). */
  gpa?: string;
  /** Extra plain line under the heading. */
  note?: string;
  /** Inline links shown under the heading. */
  links?: Link[];
  /** Bullet points. May contain inline HTML such as <strong>. */
  bullets?: string[];
  /** Render the title in italics (used for paper titles). */
  italic?: boolean;
}

export interface Section {
  id: string;
  title: string;
  entries?: Entry[];
  /** Marks a special section rendered as a definition list instead of entries. */
  kind?: "skills";
}

export interface Skill {
  label: string;
  value: string;
}

export interface Profile {
  name: string;
  tagline: string;
  /** Optional portrait image path (rendered as an avatar beside the name). */
  photo?: string;
  links: Link[];
  intro: string;
}

export interface Cv {
  profile: Profile;
  sections: Section[];
  skills: Skill[];
}
