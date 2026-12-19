import type { Metadata } from "next";
import { BlueprintView } from "@/components/blueprint/BlueprintView";
import { blueprintPages } from "@/lib/content/paths";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Hotel projects — The Blueprint",
  description: blueprintPages.hotel.description,
  path: blueprintPages.hotel.path,
});

export default function BlueprintHotelsPage() {
  return <BlueprintView projectType="hotel" />;
}
