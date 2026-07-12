import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { createExplainMiddleware } from "./server/explain";
export default defineConfig({
    base: process.env.VITE_BASE || "/",
    plugins: [
        react(),
        {
            name: "explain-api",
            configureServer(server) {
                server.middlewares.use("/api/explain", createExplainMiddleware());
            },
            configurePreviewServer(server) {
                server.middlewares.use("/api/explain", createExplainMiddleware());
            },
        },
    ],
});
