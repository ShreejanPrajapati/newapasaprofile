import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { DashboardIcon } from "@sanity/icons";
import { schemaTypes } from "./src/sanity/schemas";
import { structure } from "./src/sanity/structure";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { StudioDashboard } from "./src/sanity/components/StudioDashboard";

export default defineConfig({
  name: "newa-pasa-studio",
  title: "Newa Pasa CMS",
  basePath: "/studio",
  projectId: projectId || "missing-project-id",
  dataset,
  plugins: [
    structureTool({ structure }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
  tools: [
    {
      name: "dashboard",
      title: "Dashboard",
      icon: DashboardIcon,
      component: StudioDashboard,
    },
  ],
  schema: {
    types: schemaTypes,
  },
});
