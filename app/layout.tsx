import type { Metadata } from "next";
import "./ponyan.css";

export const metadata: Metadata = {
  title: "Po-Nyan.co（ポニャンコ）| STAY SOFT. 肉球は、反発を超える。",
  description:
    "Po-Nyan.co（ポニャンコ）は、猫の肉球が持つ衝撃吸収の構造に着想を得たゴルフブランドです。打感から、ゴルフをゆるくする。",
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" data-base={basePath}>
      <head>
        <link rel="icon" href={`${basePath}/images/asset-01-5af8c81fb8b4.webp`} type="image/webp" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,500;0,700;0,800;0,900;1,800;1,900&family=Zen+Kaku+Gothic+New:wght@400;500;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
