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
      name: "service",
      title: "Service requested",
      type: "string",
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
