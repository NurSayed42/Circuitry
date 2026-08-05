import { defineField, defineType } from "sanity";

export default defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "App Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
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
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 2,
      description: "Short one-line summary shown on project cards.",
    }),
    defineField({
      name: "industry",
      title: "Industry Sector",
      type: "string",
      description: "e.g. Banking & Financial Services, Education, E-commerce.",
    }),
    defineField({
      name: "problem",
      title: "Challenge",
      type: "text",
      rows: 3,
      description: "What was broken or missing before this project. Shown on the case study.",
    }),
    defineField({
      name: "description",
      title: "Solution",
      type: "text",
      rows: 6,
      description: "Approach and stack — the narrative of what was actually delivered.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "outcome",
      title: "Business Result",
      type: "text",
      rows: 3,
      description:
        "The result. Only state a metric if it's real and you can back it up precisely — otherwise describe the qualitative outcome instead of inventing a percentage.",
    }),
    defineField({
      name: "screenshot",
      title: "App Screenshot",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "storeLink",
      title: "App Store / Play Store Link",
      type: "url",
    }),
    defineField({
      name: "stack",
      title: "Tech Stack",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      initialValue: "In progress",
    }),
    defineField({
      name: "confidential",
      title: "Confidential",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "featured",
      title: "Featured",
      type: "boolean",
      initialValue: false,
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "category", media: "screenshot" },
  },
});
