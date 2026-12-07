import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const isGitHubPagesBuild = process.env.GITHUB_ACTIONS === "true" && process.env.VERCEL !== "1";

export default defineConfig({
  plugins: [react()],
  optimizeDeps: { entries: ["index.html"] },
  base: isGitHubPagesBuild ? "/Portfolio/" : "/",
});
