import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { reactRouter } from "@react-router/dev/vite";
import path from 'path';
import flowbiteReact from "flowbite-react/plugin/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), reactRouter(), flowbiteReact()],
  server: {
    host: "0.0.0.0",
    port: 5173,
    cors: true,
  },
  resolve: {
    alias: {
      "@" : path.resolve(__dirname, "./app")
    }
  }
})