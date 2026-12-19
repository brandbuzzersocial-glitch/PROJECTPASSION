import type { Metadata } from "next";
import { BlueprintView } from "@/components/blueprint/BlueprintView";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "The Blueprint: interviews with architects and interior designers",
  description:
    "Interviews with the architects and interior designers who turn restaurant and hotel visions into reality, for industry readers.",
  path: "/blueprint",
});

export default function BlueprintPage() {
  return <BlueprintView />;
}
