import { readFileSync } from "node:fs";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { mayReadTokens, parseTokens } from "./dev-tokens.ts";
import type { Plugin } from "vite";

// The service desk sample backend (eolent-service-desk-sample-dotnet) listens here by default.
const api = process.env.EOLENT_DESK_API_URL ?? "http://localhost:8080";

// Development only, like the sample application: the backend writes test tokens to a file (lines of NAME=token) and the dev server serves them at /dev/tokens to a request from this machine, so the sign-in page can offer one click.
function devTokens(): Plugin {
  return {
    name: "eolent-dev-tokens",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use("/dev/tokens", (request, response) => {
        if (!mayReadTokens(request.socket.remoteAddress, request.headers)) {
          response.statusCode = 403;
          response.end();
          return;
        }
        const file = process.env.EOLENT_DESK_TOKENS_FILE ?? "/tmp/eolent-desk-tokens.env";
        let tokens: Record<string, string> = {};
        try {
          tokens = parseTokens(readFileSync(file, "utf8"));
        } catch {
          // No file: the page then asks for a pasted token.
        }
        response.setHeader("content-type", "application/json");
        response.end(JSON.stringify(tokens));
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), devTokens()],
  server: { port: 5173, proxy: { "/api": api, "/openapi": api } },
  preview: { port: 5173, proxy: { "/api": api, "/openapi": api } },
});
