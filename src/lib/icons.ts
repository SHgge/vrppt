/**
 * Maps the string icon names used in `content.ts` to lucide-react components.
 * Add a new entry here if you reference a new icon name in the content file.
 */
import {
  Headset,
  Globe,
  Cpu,
  Microscope,
  HeartPulse,
  Orbit,
  FlaskConical,
  Mountain,
  Satellite,
  Atom,
  CircuitBoard,
  Blocks,
  Compass,
  Rocket,
  Palette,
  Sparkles,
  Building2,
  type LucideIcon,
} from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  Headset,
  Globe,
  Cpu,
  Microscope,
  HeartPulse,
  Orbit,
  FlaskConical,
  Mountain,
  Satellite,
  Atom,
  CircuitBoard,
  Blocks,
  Compass,
  Rocket,
  Palette,
  Sparkles,
  Building2,
};

/** Returns the icon for a content name, falling back to a neutral icon. */
export function getIcon(name: string): LucideIcon {
  return iconMap[name] ?? Sparkles;
}
