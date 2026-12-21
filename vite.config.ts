import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/kkujuns-ads/",
  plugins: [react()],
  build: {
    // 라우터 대신 페이지마다 index.html 을 둔다 → GitHub Pages 에서 새로고침해도 404 가 없다
    rollupOptions: { input: ["index.html", "banner/index.html", "rewarded/index.html"] },
  },
});
