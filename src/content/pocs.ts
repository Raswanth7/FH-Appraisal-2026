import { projectMedia } from "@/lib/assets";
import type { Project } from "./types";

export const pocs: Project[] = [
  {
    id: "quick-basket",
    name: "Quick Basket View",
    result: "Reach your basket from anywhere, faster",
    story: "A proof of concept for getting to the basket in one step from anywhere in the app.",
    tags: ["App"],
    shots: [{ src: projectMedia("quick-basket", "basket.jpg"), frame: "browser" }],
  },
  {
    id: "multicart",
    name: "Multicart",
    result: "Several baskets at once, with the backend API",
    story: "Let customers keep baskets at more than one restaurant. Built both the app side and the backend API.",
    tags: ["App", "Backend API"],
    shots: [{ src: projectMedia("multicart", "baskets.mp4"), poster: projectMedia("multicart", "baskets.jpg"), frame: "browser" }],
  },
  {
    id: "ios-widgets",
    name: "iOS widgets",
    result: "Foodhub on the home screen",
    story: "Home screen widgets for iOS, built on the New Architecture.",
    tags: ["iOS"],
    shots: [
      { src: projectMedia("ios-widgets", "flow.mp4"), poster: projectMedia("ios-widgets", "home.jpg"), statusBar: "none" },
      { src: projectMedia("ios-widgets", "home.jpg"), statusBar: "none" },
    ],
  },
  {
    id: "fusion-ai",
    name: "Fusion AI chatbot",
    result: "Hands-on with MCP, RAG and intent-based AI",
    story:
      "A learning project: an AI assistant for restaurant owners that understands intent, retrieves answers with RAG and acts through MCP tools.",
    tags: ["AI", "MCP", "RAG"],
    shots: [{ src: projectMedia("fusion-ai", "chat.mp4"), poster: projectMedia("fusion-ai", "chat.jpg"), frame: "browser" }],
  },
];
