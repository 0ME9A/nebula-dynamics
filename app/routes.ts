import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home/index.tsx"),
  route("about", "routes/about/index.tsx"),
  route("about/our-story", "routes/about/our-story/index.tsx"),
  route(
    "about/vision-and-mission",
    "routes/about/vision-and-mission/index.tsx",
  ),
  route("team", "routes/team/index.tsx"),
  route("portfolio", "routes/portfolio/index.tsx"),
  route("mission-funding", "routes/mission-funding/index.tsx"),

  route("services", "routes/services/index.tsx"),
  route(
    "services/quantum-infrastructure",
    "routes/services/quantum-infrastructure/index.tsx",
  ),
  route(
    "services/deep-space-logistics",
    "routes/services/deep-space-logistics/index.tsx",
  ),
  route(
    "services/orbital-habitats",
    "routes/services/orbital-habitats/index.tsx",
  ),
  route(
    "services/asteroid-mining",
    "routes/services/asteroid-mining/index.tsx",
  ),
  route(
    "services/stellar-energy",
    "routes/services/stellar-energy/index.tsx",
  ),
  route(
    "services/galactic-compliance",
    "routes/services/galactic-compliance/index.tsx",
  ),

  route("collaboration", "routes/collaboration/index.tsx"),
  route("collaboration/ventures", "routes/collaboration/ventures/index.tsx"),
  route("collaboration/internship", "routes/collaboration/internship/index.tsx"),
  route(
    "collaboration/strategic-partnerships",
    "routes/collaboration/strategic-partnerships/index.tsx",
  ),
  route(
    "collaboration/subsidiaries",
    "routes/collaboration/subsidiaries/index.tsx",
  ),

  route("updates", "routes/updates/index.tsx"),
  route("contact", "routes/contact/index.tsx"),
  route("updates/:slug", "routes/updates/slug/index.tsx"),

  route("terms-of-use", "routes/terms-of-use/index.tsx"),
  route("disclaimer", "routes/disclaimer/index.tsx"),
  route("privacy-policy", "routes/privacy-policy/index.tsx"),
  route(
    "refund-and-cancellation-policy",
    "routes/refund-and-cancellation-policy/index.tsx",
  ),
] satisfies RouteConfig;
