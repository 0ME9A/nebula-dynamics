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
  route("impact", "routes/impact/index.tsx"),

  route("programs", "routes/programs/index.tsx"),
  route(
    "programs/legal-awareness",
    "routes/programs/legal-awareness/index.tsx",
  ),
  route(
    "programs/women-empowerment",
    "routes/programs/women-empowerment/index.tsx",
  ),
  route(
    "programs/human-rights-awareness",
    "routes/programs/human-rights-awareness/index.tsx",
  ),
  route(
    "programs/youth-for-justice",
    "routes/programs/youth-for-justice/index.tsx",
  ),
  route(
    "programs/community-outreach",
    "routes/programs/community-outreach/index.tsx",
  ),
  route(
    "programs/legal-aid-and-advocacy",
    "routes/programs/legal-aid-and-advocacy/index.tsx",
  ),

  route("get-involved", "routes/get-involved/index.tsx"),
  route("get-involved/volunteer", "routes/get-involved/volunteer/index.tsx"),
  route("get-involved/internship", "routes/get-involved/internship/index.tsx"),
  route(
    "get-involved/csr-collaboration",
    "routes/get-involved/csr-collaboration/index.tsx",
  ),
  route(
    "get-involved/partner-with-us",
    "routes/get-involved/partner-with-us/index.tsx",
  ),

  route("updates", "routes/updates/index.tsx"),
  route("contact", "routes/contact/index.tsx"),
  route("updates/:slug", "routes/updates/slug/index.tsx"),

  route("donate", "routes/donate/index.tsx"),
  route("terms-of-use", "routes/terms-of-use/index.tsx"),
  route("disclaimer", "routes/disclaimer/index.tsx"),
  route("privacy-policy", "routes/privacy-policy/index.tsx"),
  route(
    "refund-and-cancellation-policy",
    "routes/refund-and-cancellation-policy/index.tsx",
  ),
  // route("cookies-policy", "routes/cookies-policy/index.tsx"),
] satisfies RouteConfig;
