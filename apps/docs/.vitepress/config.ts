import { defineConfig } from "vitepress";

export default defineConfig({
  title: "Kedi UI",
  description: "Kedi monorepo docs",
  themeConfig: {
    nav: [
      { text: "Guide", link: "/guide/intro" },
      { text: "Components", link: "/components/button" }
    ],
    sidebar: {
      "/guide/": [
        { text: "Intro", link: "/guide/intro" }
      ],
      "/components/": [
        { text: "Button", link: "/components/button" }
      ]
    }
  }
});