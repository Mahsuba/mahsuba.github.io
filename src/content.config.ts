// Tells Astro which content folders exist and what each file must contain.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const journey = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/journey" }),
  schema: z.object({
    title: z.string(),
    when: z.string(),           // free text: "2024", "Spring 2025", "Now"
    place: z.string().optional(),
    order: z.number(),          // 1 = earliest. The path is drawn in this order.
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      blurb: z.string(),                 // one line on the front of the card
      tools: z.array(z.string()).default([]),
      link: z.string().url().optional(), // live demo
      code: z.string().url().optional(), // GitHub repo
      photo: image().optional(),         // from src/photos/projects
      order: z.number().default(99),     // smaller = earlier on the board
    }),
});

const quests = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/quests" }),
  schema: z.object({
    title: z.string(),
    status: z.enum(["active", "complete", "someday"]),
    note: z.string().optional(),   // a short line under the title
    when: z.string().optional(),   // free text: "Started June 2026", "Done 2025"
  }),
});

export const collections = { journey, projects, quests };
