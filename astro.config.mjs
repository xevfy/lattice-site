// @ts-check
import { defineConfig } from "astro/config";

// Сайт живёт на собственном домене в корне, поэтому без `base`.
export default defineConfig({
  site: "https://lattice.xevfy.xyz",
  // Старый адрес страницы начала работы ведёт в документацию.
  redirects: {
    "/get-started": "/docs/install/",
  },
});
