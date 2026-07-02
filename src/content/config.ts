import { defineCollection, z } from 'astro:content';

const valueProps = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    icon: z.string(),
    order: z.number(),
  }),
});

const useCases = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    description: z.string(),
    icon: z.string(),
    gradient: z.string(),
    highlight: z.string(),
    order: z.number(),
  }),
});

const marketStats = defineCollection({
  type: 'content',
  schema: z.object({
    label: z.string(),
    value: z.string(),
    order: z.number(),
  }),
});

export const collections = { 'value-props': valueProps, 'use-cases': useCases, 'market-stats': marketStats };
