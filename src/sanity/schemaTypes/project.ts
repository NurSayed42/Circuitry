// Plain schema object — intentionally does NOT import from the `sanity` package.
// This repo only holds the Next.js frontend; the `sanity` package (Studio core)
// pulls its own React version and isn't installed here to avoid a peer-dependency
// conflict with this app's React 19. Drop this file into your Sanity Studio
// project's schema folder as-is — `defineField`/`defineType` are optional sugar,
// plain objects like this are valid Sanity schema definitions.

const project = {
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    {
      name: "title",
      title: "App Name",
      type: "string",
      validation: (Rule: { required: () => unknown }) => Rule.required(),
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule: { required: () => unknown }) => Rule.required(),
    },
    {
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Web", value: "web" },
          { title: "Mobile", value: "mobile" },
          { title: "Software", value: "software" },
          { title: "AI", value: "ai" },
        ],
      },
      validation: (Rule: { required: () => unknown }) => Rule.required(),
    },
    {
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 2,
      description: "Short one-line summary shown on project cards.",
    },
    {
      name: "industry",
      title: "Industry Sector",
      type: "string",
      description: "e.g. Banking & Financial Services, Education, E-commerce.",
    },
    {
      name: "problem",
      title: "Challenge",
      type: "text",
      rows: 3,
      description: "What was broken or missing before this project. Shown on the case study.",
    },
    {
      name: "description",
      title: "Solution",
      type: "text",
      rows: 6,
      description: "Approach and stack — the narrative of what was actually delivered.",
      validation: (Rule: { required: () => unknown }) => Rule.required(),
    },
    {
      name: "outcome",
      title: "Business Result",
      type: "text",
      rows: 3,
      description:
        "The result. Only state a metric if it's real and you can back it up precisely — otherwise describe the qualitative outcome instead of inventing a percentage.",
    },
    {
      name: "screenshot",
      title: "App Screenshot",
      type: "image",
      options: { hotspot: true },
    },
    {
      name: "storeLink",
      title: "App Store / Play Store Link",
      type: "url",
    },
    {
      name: "stack",
      title: "Tech Stack",
      type: "array",
      of: [{ type: "string" }],
    },
    {
      name: "status",
      title: "Status",
      type: "string",
      initialValue: "In progress",
    },
    {
      name: "confidential",
      title: "Confidential",
      type: "boolean",
      initialValue: false,
    },
    {
      name: "featured",
      title: "Featured",
      type: "boolean",
      initialValue: false,
    },
  ],
  preview: {
    select: { title: "title", subtitle: "category", media: "screenshot" },
  },
};

export default project;
