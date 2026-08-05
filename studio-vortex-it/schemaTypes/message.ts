import { defineField, defineType } from "sanity";

export default defineType({
  name: "message",
  title: "Contact Message",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "source",
      title: "Source",
      description: "Which form this came from.",
      type: "string",
      options: { list: ["general", "project"] },
    }),
    defineField({
      name: "service",
      title: "Service requested",
      type: "string",
    }),
    defineField({
      name: "company",
      title: "Company",
      type: "string",
    }),
    defineField({
      name: "budget",
      title: "Budget range",
      type: "string",
    }),
    defineField({
      name: "timeline",
      title: "Timeline",
      type: "string",
    }),
    defineField({
      name: "industry",
      title: "Industry",
      type: "string",
    }),
    defineField({
      name: "currentSoftware",
      title: "Current software",
      type: "string",
    }),
    defineField({
      name: "expectedUsers",
      title: "Expected number of users",
      type: "string",
    }),
    defineField({
      name: "additionalNeeds",
      title: "Additional needs",
      description: "e.g. Mobile app, AI features, Admin panel, Hosting, Maintenance plan.",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "message",
      title: "Message",
      type: "text",
      rows: 5,
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "email" },
  },
});
