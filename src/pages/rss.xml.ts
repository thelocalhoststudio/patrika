import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getAllEntries, getPostUrl, getNoteUrl } from "@/utils/content";
import { getConfig } from "@/config/getConfig";
import { templateConfig } from "@/template.config";

export async function GET(context: APIContext) {
  const authorConfig = await getConfig();
  const entries = await getAllEntries();

  return rss({
    title: authorConfig.title,
    description: authorConfig.description,
    site: context.site ?? templateConfig.site.url,
    items: entries.map((entry) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.published,
      link:
        entry.collection === "posts"
          ? getPostUrl(entry.id, entry.filePath)
          : getNoteUrl(entry.id, entry.filePath),
      categories: [
        entry.collection === "posts"
          ? templateConfig.ui.typeLabels.essay
          : templateConfig.ui.typeLabels.note,
      ],
    })),
  });
}
