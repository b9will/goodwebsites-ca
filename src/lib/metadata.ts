import type { Metadata } from "next";

export function pageMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: {
      title: `${title} | Good Websites`,
      description,
      url: `https://goodwebsites.ca`,
      siteName: "Good Websites",
      locale: "en_CA",
      type: "website",
    },
  };
}
