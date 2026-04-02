"use server";
import { messageRateLimit } from "@/lib/rate-limit";

import { generateCarouselSlides } from "@/lib/langchain";
import { headers } from "next/headers";

export async function generateCarouselSlidesAction(userPrompt: string) {
  const openAiApiKey = process.env.OPENAI_API_KEY;
  const openRouterApiKey = process.env.OPENROUTER_API_KEY;

  if (!openAiApiKey && !openRouterApiKey) {
    return null;
  }

  if (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) {
    const ip = headers().get("x-real-ip") ?? "local";
    const rl = await messageRateLimit.limit(ip);

    if (!rl.success) {
      return null;
    }
  }

  const generatedSlides = await generateCarouselSlides(
    userPrompt,
    openRouterApiKey || openAiApiKey || ""
  );
  console.log("generatedSlides", generatedSlides);
  return generatedSlides;
}
