import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://studioh.mx";
  const routes = ["", "/servicios", "/proyectos", "/nosotros", "/contacto"];
  const enRoutes = ["", "/services", "/projects", "/about", "/contact"];
  return [...routes.map((route) => ({ url: `${baseUrl}/es${route}`, changeFrequency: "monthly" as const, priority: route ? 0.8 : 1 })), ...enRoutes.map((route) => ({ url: `${baseUrl}/en${route}`, changeFrequency: "monthly" as const, priority: route ? 0.8 : 1 }))];
}
