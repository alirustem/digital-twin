import type { Metadata } from "next";

const previewImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Ali Rustem, senior IP/MPLS network engineer. Cartoon portrait in a network lab.",
};

export function pageMetadata(path: string, name: string, description: string): Metadata {
  const title = `${name} · Ali Rustem`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: "Ali Rustem",
      locale: "en_CA",
      title,
      description,
      images: [previewImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [previewImage] },
  };
}
