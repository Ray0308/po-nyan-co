import { readFileSync } from "node:fs";
import { join } from "node:path";
import { SiteBoot } from "./site-boot";

const markup = readFileSync(join(process.cwd(), "app/markup.html"), "utf8");

export default function Home() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: markup }} />
      <SiteBoot />
    </>
  );
}
