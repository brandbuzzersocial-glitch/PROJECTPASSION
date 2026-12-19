import { notFound } from "next/navigation";
import { designVariant } from "@/config/site";

/** Hospitality feature pages exist only in Variation 2; elsewhere they are a real 404. */
export function requireHospitality() {
  if (designVariant !== "magazine") notFound();
}

export const isHospitality = designVariant === "magazine";
