import { projectMedia } from "@/lib/assets";
import type { Project } from "./types";

export const projects: Project[] = [
  {
    id: "smartsell",
    name: "SmartSell upselling",
    result: "Orders with an upsell grew from 9% to 15%",
    story:
      "Built upselling end to end: SmartSell configuration for restaurants in the Orders app, and a redesigned upsell experience across the menu and basket in the customer app. Restaurants switch it on in a guided wizard, and customers see the right add-on at the right moment.",
    metric: { value: "9% → 15%", label: "orders with an upsell" },
    tags: ["Orders app", "Customer app", "Monetisation"],
    shots: [
      { src: projectMedia("smartsell", "admin.mp4"), poster: projectMedia("smartsell", "admin.jpg"), frame: "browser" },
      { src: projectMedia("smartsell", "app.mp4"), poster: projectMedia("smartsell", "app.jpg") },
    ],
  },
  {
    id: "item-search",
    name: "Item Search",
    result: "Owned it end to end, nearly 70% conversion",
    story:
      "Took ownership of item search across web and mobile. First stabilised it (distance, postcode, order type, cuisines, sorting), then revamped the UI, made adding items faster, added search analytics and moved it behind an API proxy.",
    metric: { value: "~70%", label: "conversion" },
    tags: ["Web", "iOS", "Android"],
    shots: [{ src: projectMedia("item-search", "search.mp4"), poster: projectMedia("item-search", "search.jpg") }],
  },
  {
    id: "often-bought-together",
    name: "Often Bought Together",
    result: "Owned the feature from first build to release",
    story:
      "Recommended pairings on the menu with one-tap bulk add. Handled the details that make it trustworthy: filtering out coupon and free items, re-filtering when the order type changes, and shipping it to web and app.",
    tags: ["Web", "App", "Monetisation"],
    shots: [
      { src: projectMedia("often-bought-together", "combo.mp4"), poster: projectMedia("often-bought-together", "combo.jpg") },
      { src: projectMedia("often-bought-together", "store.jpg") },
    ],
  },
  {
    id: "live-activity",
    name: "Live Activity, backend-driven",
    result: "Solved a long-standing problem by moving updates to the backend, on iOS and Android",
    story:
      "Live order tracking used to poll from the phone. I rebuilt it so every update is pushed from the backend: through APNs to the iOS Live Activity, and through Firebase to a live notification on Android. No polling, fresher status, less battery, and the same experience on both platforms.",
    tags: ["iOS", "Android", "Backend", "APNs", "Firebase"],
    visual: "live-activity",
  },
  {
    id: "new-architecture",
    name: "New Architecture",
    result: "Rebuilt the app's foundation on Fabric and TurboModules",
    story:
      "Worked on almost every critical module in the move to React Native's New Architecture: navigation, push notifications, deep linking, payments, the shared modal system and safe areas across the app. Shipped in release 12.2.",
    tags: ["React Native", "Expo", "Breaking change"],
    visual: "new-arch",
  },
  {
    id: "codepush",
    name: "CodePush on Hermes",
    result: "Faster over-the-air updates, plus a rebuilt support module",
    story:
      "Upgraded packages during the New Architecture move, made CodePush work with Hermes bytecode for faster updates, and revamped the Zoho support module at code level.",
    tags: ["Hermes", "OTA", "Zoho"],
    visual: "codepush",
  },
  {
    id: "rn-upgrade",
    name: "React Native 0.86 upgrade",
    result: "Moved the app to RN 0.86, Expo SDK 57 and React Navigation 7",
    story:
      "A second major upgrade in the same year: React Native 0.86, Expo SDK 57 and React Navigation 7, with the native projects regenerated and a dependency audit to back it.",
    tags: ["React Native", "Expo", "Navigation"],
    visual: "rn-upgrade",
  },
  {
    id: "edit-addons",
    name: "Edit add-ons",
    result: "Took the initiative and carried it into development",
    story:
      "Customers can now change the add-ons on an item already in their basket instead of removing and re-adding it. Proposed it, built it, and refined it for buy-one-get-one items and nested add-ons.",
    tags: ["Basket", "Initiative"],
    shots: [{ src: projectMedia("edit-addons", "edit.mp4"), poster: projectMedia("edit-addons", "edit.jpg") }],
  },
  {
    id: "splash-screens",
    name: "Configurable splash screens",
    result: "Video, image or GIF per brand, set at runtime or build time",
    story:
      "A JavaScript splash screen that brands can configure, plus build-time splash assets downloaded natively when needed. Built across the app and the automation pipeline that manages the assets.",
    tags: ["Branding", "Automation"],
    shots: [{ src: projectMedia("splash-screens", "admin.mp4"), poster: projectMedia("splash-screens", "admin.jpg"), frame: "browser" }],
  },
  {
    id: "store-codepush",
    name: "Store-level CodePush",
    result: "Over-the-air updates targeted at a single store",
    story:
      "Built the release front end so an update can be sent to one store's app instead of every brand at once.",
    tags: ["OTA", "Tooling"],
    shots: [{ src: projectMedia("store-codepush", "release.mp4"), poster: projectMedia("store-codepush", "release.jpg"), frame: "browser" }],
  },
  {
    id: "muzzy-shack",
    name: "Muzzy Shack app",
    result: "A new Socials page and add-ons with images",
    story:
      "Built a new Socials page with reels, a new add-ons layout with item images, and the listing and item pages for the brand's app.",
    tags: ["Brand app", "New feature"],
    shots: [{ src: projectMedia("muzzy-shack", "addons.mp4"), poster: projectMedia("muzzy-shack", "addons.jpg"), statusBar: "none" }],
  },
  {
    id: "video-player",
    name: "Video player refactor",
    result: "Smooth, cached video across the app",
    story:
      "Refactored the video player used across the app so videos start quickly, play smoothly and are cached instead of downloaded again.",
    tags: ["Performance"],
  },
  {
    id: "segmentation",
    name: "Critical segmentation fixes",
    result: "Fixed issues that hid restaurants from customers",
    story:
      "Fixed critical segmentation issues where customers could see an empty takeaway list, and corrected how stores are grouped and ordered.",
    tags: ["Production", "Web", "App"],
  },
  {
    id: "nanuz",
    name: "Nanuz web map layout",
    result: "A map with search layout for the Nanuz client",
    story: "Built the web map and search layout for the Nanuz franchise site.",
    tags: ["Web", "Client"],
  },
];
