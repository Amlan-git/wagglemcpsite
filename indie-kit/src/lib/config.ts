import { AppConfigPublic } from "./types";

export const appConfig: AppConfigPublic = {
  projectName: "Waggle",
  projectSlug: "waggle",
  keywords: [
    "Waggle",
    "Waggle MCP",
    "MCP server",
    "AI agent memory",
    "persistent memory",
    "graph memory",
    "local-first AI memory",
    "AI coding agent context",
    "knowledge graph",
    "LLM memory",
  ],
  description:
    "Waggle is a local-first MCP memory layer that gives AI coding agents persistent graph memory across sessions, tools, and context windows.",
  auth: {
    enablePasswordAuth: false, // Set to true to enable password-based authentication
  },
  legal: {
    address: {
      street: "Plot No 337, Workyard, Phase 2, Industrial Business &amp; Park",
      city: "Chandigarh",
      state: "Punjab",
      postalCode: "160002",
      country: "India",
    },
    email: "ssent.hq@gmail.com",
    phone: "+91 9876543210",
  },
  social: {
    twitter: "https://twitter.com/cjsingg",
    instagram: "https://instagram.com/-",
    linkedin: "https://linkedin.com/-",
    facebook: "https://facebook.com/-",
    youtube: "https://youtube.com/-",
  },
  email: {
    senderName: "Waggle",
    senderEmail: "hello@waggle.dev",
  },
};
