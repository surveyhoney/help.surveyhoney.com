import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import Papa from "papaparse";

export type Article = {
  id: string;
  category: string;
  question: string;
  answer: string;
};

const CSV_PATH = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "../../resources/question-bank.csv",
);

let cache: Article[] | null = null;

export async function getArticles(): Promise<Article[]> {
  if (cache) return cache;

  const csv = await readFile(CSV_PATH, "utf-8");
  const parsed = Papa.parse<{
    ID: string;
    "Topic Category": string;
    Question: string;
    Answer: string;
  }>(csv, {
    header: true,
    skipEmptyLines: true,
  });

  cache = parsed.data
    .filter((row) => row.ID && row.Question)
    .map((row) => ({
      id: row.ID.trim(),
      category: row["Topic Category"].trim(),
      question: row.Question.trim(),
      answer: row.Answer.trim(),
    }));

  return cache;
}

export async function getArticleById(id: string): Promise<Article | undefined> {
  const articles = await getArticles();
  return articles.find((a) => a.id === id);
}

export async function getCategories(): Promise<string[]> {
  const articles = await getArticles();
  const seen = new Set<string>();
  const order: string[] = [];
  for (const a of articles) {
    if (!seen.has(a.category)) {
      seen.add(a.category);
      order.push(a.category);
    }
  }
  return order;
}

export function slugifyCategory(category: string): string {
  return category
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
