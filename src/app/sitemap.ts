import type { MetadataRoute } from "next";

const BASE_URL = "https://oneoffhotels.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/the-south-delhi-edition/",
    "/one-off-x/",
    "/one-off-dashashwamedh/",
    "/one-off-downtown/",
    "/jaipur/",
    "/indore/",
    "/culture/",
    "/gallery/",
    "/xperiences/",
    "/develop-with-us/",
    "/contact-us/",
    "/privacy-policy/",
    "/terms-and-conditions/",
    "/cancellation-policy/",
  ];

  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority:
      route === "/"
        ? 1
        : [
              "/the-south-delhi-edition/",
              "/one-off-x/",
              "/one-off-dashashwamedh/",
              "/one-off-downtown/",
            ].includes(route)
          ? 0.9
          : 0.7,
  }));
}
