import { Building, Building2, House, Layers, type LucideProps } from "lucide-react";
import type { PropertyType } from "@/lib/property-types";

const icons = { apartment: Building, house: House, building: Building2, portfolio: Layers };

export function PropertyIcon({ type, ...props }: { type: PropertyType } & LucideProps) {
  const Icon = icons[type];
  return <Icon aria-hidden="true" {...props} />;
}
