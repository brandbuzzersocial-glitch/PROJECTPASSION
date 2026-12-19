import type { Metadata } from "next";
import { BlueprintView } from "@/components/blueprint/BlueprintView";
import { blueprintPages } from "@/lib/content/paths";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Restaurant projects — The Blueprint",
  description: blueprintPages.restaurant.description,
  path: blueprintPages.restaurant.path,
});

export default function BlueprintRestaurantsPage() {
  return <BlueprintView projectType="restaurant" />;
}
