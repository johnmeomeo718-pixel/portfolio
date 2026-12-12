import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// base: "./" makes the built site work under https://<user>.github.io/<repo-name>/
// no matter what you name the repo.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
});
