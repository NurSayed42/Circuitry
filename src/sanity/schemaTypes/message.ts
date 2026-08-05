// Plain schema object — see project.ts for why this doesn't import from "sanity".

const message = {
  name: "message",
  title: "Contact Message",
  type: "document",
  fields: [
    {
      name: "name",
      title: "Name",
      type: "string",
      validation: (Rule: { required: () => unknown }) => Rule.required(),
    },
    {
      name: "email",
      title: "Email",
      type: "string",
      validation: (Rule: { required: () => unknown }) => Rule.required(),
    },
    {
      name: "source",
      title: "Source",
      description: "Which form this came from.",
      type: "string",
      options: { list: ["general", "project"] },
    },
    {
      name: "service",
      title: "Service requested",
      type: "string",
    },
    {
      name: "company",
      title: "Company",
      type: "string",
    },
    {
      name: "budget",
      title: "Budget range",
      type: "string",
    },
    {
      name: "timeline",
      title: "Timeline",
      type: "string",
    },
    {
      name: "industry",
      title: "Industry",
      type: "string",
    },
    {
      name: "currentSoftware",
      title: "Current software",
      type: "string",
    },
    {
      name: "expectedUsers",
      title: "Expected number of users",
      type: "string",
    },
    {
      name: "additionalNeeds",
      title: "Additional needs",
      description: "e.g. Mobile app, AI features, Admin panel, Hosting, Maintenance plan.",
      type: "array",
      of: [{ type: "string" }],
    },
    {
      name: "message",
      title: "Message",
      type: "text",
      rows: 5,
      validation: (Rule: { required: () => unknown }) => Rule.required(),
    },
  ],
  preview: {
    select: { title: "name", subtitle: "email" },
  },
};

export default message;
