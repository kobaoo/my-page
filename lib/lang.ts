import { cookies } from "next/headers";
import type { Lang } from "@/types/profile";

// Язык хранится в cookie "lang". Cookie уходит на сервер с каждым запросом,
// поэтому серверные компоненты сразу рендерят нужный язык — без мигания.
export const LANG_COOKIE = "lang";
export const DEFAULT_LANG: Lang = "en";

export async function getLang(): Promise<Lang> {
  const value = (await cookies()).get(LANG_COOKIE)?.value;
  return value === "ru" || value === "en" ? value : DEFAULT_LANG;
}
