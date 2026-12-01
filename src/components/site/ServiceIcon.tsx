import { Building2, HardHat, Home, Layers, Sofa, Sparkles, Truck } from "lucide-react";
import type { Service } from "@/data/services";

const map = {
  sofa: Sofa,
  layers: Layers,
  home: Home,
  sparkles: Sparkles,
  truck: Truck,
  hardhat: HardHat,
  building: Building2,
};

export function ServiceIcon({ icon, className }: { icon: Service["icon"]; className?: string }) {
  const Icon = map[icon];
  return <Icon className={className} aria-hidden strokeWidth={1.5} />;
}
