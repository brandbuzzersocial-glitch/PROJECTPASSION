import type { Metadata } from "next";
import { LatestView } from "@/components/sections/LatestView";
import { buildMetadata } from "@/lib/seo/metadata";
import { ui } from "@/config/site";

export const metadata: Metadata = buildMetadata({
  title: ui.latest === "Latest stories" ? "Latest stories" : `${ui.latest}: latest stories`,
  description: "The newest reporting, features, guides and opinion from Project Passion, most recent first.",
  path: "/latest",
});

export default function LatestPage() {
  return <LatestView page={1} />;
}
