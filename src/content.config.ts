import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { LIFE_CATEGORIES, SCORE_ITEMS, STUDY_CATEGORIES } from './config';

// 0~5점, 0.5점 단위
const score = z.number().min(0).max(5).multipleOf(0.5);

const escape = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/escape' }),
  schema: ({ image }) =>
    z.strictObject({
      title: z.string(), // 테마명
      shop: z.string(), // 매장
      region: z.string(), // 지역 (목록 필터에 사용)
      date: z.date(), // 플레이한 날짜
      cleared: z.boolean(), // 탈출 여부
      rating: score, // 총평점
      summary: z.string().optional(), // 한줄평
      scores: z.partialRecord(z.enum(SCORE_ITEMS), score).default({}),
      timeLimit: z.number().positive().optional(), // 제한 시간(분)
      timeLeft: z.string().regex(/^\d+:[0-5]\d$/, '"분:초" 형식이어야 합니다. 예: "08:30"').optional(),
      hints: z.number().int().min(0).optional(),
      players: z.number().int().positive().optional(),
      companions: z.array(z.string()).default([]), // 공개되므로 닉네임 권장
      price: z.number().min(0).optional(), // 1인당 가격(원)
      poster: image().optional(),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
    }),
});

// 방탈출이 아닌 일반 글. 일상/취미와 공부가 같은 형식을 쓴다.
const post = z.strictObject({
  title: z.string(),
  description: z.string().optional(),
  date: z.date(),
  updated: z.date().optional(),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
});

const life = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/life' }),
  schema: post.extend({ category: z.enum(LIFE_CATEGORIES) }),
});

const study = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/study' }),
  schema: post.extend({ category: z.enum(STUDY_CATEGORIES) }),
});

export const collections = { escape, life, study };
