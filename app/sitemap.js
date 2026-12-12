import { guides } from "../lib/guides";
import { signDictionary } from "../client/sign-dictionary";
import { absoluteUrl } from "../lib/site";

export default function sitemap() {
  const signPages = Object.values(signDictionary).flatMap((entries) =>
    entries.map((entry) => ({
      url: absoluteUrl(`/learn/${encodeURIComponent(entry.id)}`),
      changeFrequency: "monthly",
      priority: 0.6,
      images: entry.media
        .filter((item) => item.type === "image")
        .map((item) => absoluteUrl(item.src))
    }))
  );

  return [
    {
      url: absoluteUrl("/"),
      changeFrequency: "weekly",
      priority: 1
    },
    {
      url: absoluteUrl("/learn?lang=asl"),
      changeFrequency: "monthly",
      priority: 0.8
    },
    {
      url: absoluteUrl("/learn?lang=csl"),
      changeFrequency: "monthly",
      priority: 0.8
    },
    ...Object.keys(guides).map((slug) => ({ url: absoluteUrl(`/${slug}`) })),
    ...signPages
  ];
}
