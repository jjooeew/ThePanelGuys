import type { Metadata } from "next";

export const SITE_URL = "https://www.thepanelguys.co.nz";
export const SITE_NAME = "The Panel Guys";

const brandImage = {
  url: "/brand/the-panel-guys.png",
  width: 1536,
  height: 1024,
  alt: "The Panel Guys Ltd — Chiller & Freezer Construction",
};

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  image = brandImage,
): Metadata {
  const canonical = new URL(path, SITE_URL);
  const fullTitle = `${title} | ${SITE_NAME}`;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: SITE_NAME,
      locale: "en_NZ",
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.url],
    },
  };
}
