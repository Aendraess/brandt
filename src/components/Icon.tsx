import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { findIconDefinition } from "@fortawesome/fontawesome-svg-core";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import * as solidIcons from "@fortawesome/free-solid-svg-icons";

// Create a lookup map for icon names
const iconMap = new Map<string, IconDefinition>();

// Populate the icon map
Object.values(solidIcons).forEach((icon) => {
  if (icon && typeof icon === "object" && "iconName" in icon) {
    const iconDef = icon as IconDefinition;
    if (iconDef.iconName) {
      const kebabName = iconDef.iconName
        .replace(/([a-z])([A-Z])/g, "$1-$2")
        .toLowerCase();
      // Store with various formats
      iconMap.set(iconDef.iconName, iconDef);
      iconMap.set(kebabName, iconDef);
      iconMap.set(`fa-solid fa-${kebabName}`, iconDef);
      iconMap.set(`fas fa-${kebabName}`, iconDef);
    }
  }
});

interface IconProps {
  icon: string; // e.g., "arrow-right", "arrowRight", "fa-solid fa-arrow-right"
  className?: string;
  size?: "xs" | "sm" | "lg" | "xl" | "2x" | "3x" | "4x" | "5x";
}

export default function Icon({ icon, className = "", size }: IconProps) {
  // Try to find the icon in our map first
  let iconDefinition = iconMap.get(icon);

  // If not found, try normalizing the name
  if (!iconDefinition) {
    const normalized = icon
      .toLowerCase()
      .replace(/^fa-solid fa-/, "")
      .replace(/^fas fa-/, "");
    iconDefinition = iconMap.get(normalized);
  }

  // If still not found, try using Font Awesome's findIconDefinition
  if (!iconDefinition) {
    const iconName = icon
      .replace(/^fa-solid fa-/, "")
      .replace(/^fas fa-/, "")
      .replace(/-/g, "") as any;
    iconDefinition = findIconDefinition({ prefix: "fas", iconName });
  }

  if (!iconDefinition) {
    console.warn(`Icon "${icon}" not found`);
    return null;
  }

  return (
    <FontAwesomeIcon icon={iconDefinition} className={className} size={size} />
  );
}
