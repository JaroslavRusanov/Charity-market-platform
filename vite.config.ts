import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

function removeUseClientPlugin() {
  return {
    name: "remove-use-client",
    transform(code: string, id: string) {
      if (id.includes("node_modules") && code.includes('"use client"')) {
        return code.replace(/["']use client["'];?/g, "");
      }
      return code;
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const apiTarget =
    process.env.VITE_API_PROXY_TARGET ||
    env.VITE_API_PROXY_TARGET ||
    "http://localhost:4040";

  return {
    plugins: [
      react(), // Плагин для поддержки React
      removeUseClientPlugin(), // Плагин для удаления "use client"
    ],
    server: {
      proxy: {
        "/api": {
          target: apiTarget,
          changeOrigin: true,
        },
      },
    },
  };
});
