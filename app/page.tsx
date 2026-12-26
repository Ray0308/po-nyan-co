import { readFileSync } from "node:fs";
import { join } from "node:path";
import { SiteBoot } from "./site-boot";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const markup = readFileSync(join(process.cwd(), "app/markup.html"), "utf8").replaceAll(
  '"/images/',
  `"${basePath}/images/`,
);

export default function Home() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: markup }} />
      <SiteBoot />
    </>
  );
}
