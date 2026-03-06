export const navItems = [
  { label: "Library", href: "/" },
  { label: "Add New", href: "/books/new" },
  { label: "Pricing", href: "/subscriptions" },
];

// Brand color - used in JS files where CSS variables aren't available
export const BRAND_COLOR = "#212a3b"; // Dark blue-gray
export const BRAND_COLOR_HOVER = "#3d485e"; // Medium blue-gray

export * from "./clerk";
export * from "./vapi";
export * from "./sample";
export * from "./voice";
export * from "./file";
export * from "./subscription";
