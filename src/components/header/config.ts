import type { Link } from "@/types";
export const links: Link[] = [
  ["Home", "hero"],
  ["Skills", "skills"],
  ["About", "about"],
  ["Experience", "experience"],
  ["Education", "education"],
  ["Certifications", "certifications"],
  ["Projects", "projects"],
  ["Blog", "blogs"],
  ["Contact", "contact"],
].map(([title, id]) => ({
  title,
  href: id === "hero" ? "/" : id === "blogs" ? "/blogs" : "/#" + id,
  thumbnail: "/assets/nav-link-previews/" + id + ".png",
}));
