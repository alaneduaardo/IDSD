import { defineConfig } from "vitepress";

export default defineConfig({
  title: "IDSD",
  description:
    "Intent-Driven Software Development — metodologia para desenvolvimento de software orientado a intenção de negócio.",
  lang: "pt-BR",
  base: "/IDSD/",

  themeConfig: {
    nav: [
      { text: "Introdução", link: "/introducao" },
      { text: "Princípios", link: "/principios/" },
    ],

    sidebar: [
      {
        text: "Introdução",
        items: [
          { text: "O que é o IDSD", link: "/introducao" },
          { text: "O Ciclo Completo", link: "/ciclo" },
        ],
      },
      {
        text: "Princípios",
        items: [
          { text: "Princípios Fundamentais", link: "/principios/" },
          {
            text: "Definitions",
            collapsed: false,
            items: [
              {
                text: "Orchestrator",
                link: "/principios/definitions-orchestrator",
              },
              {
                text: "Business",
                link: "/principios/definitions-business",
              },
              {
                text: "Tech",
                link: "/principios/definitions-tech",
              },
              {
                text: "Versionamento",
                link: "/principios/definitions-versioning",
              },
            ],
          },
          { text: "Product", link: "/principios/product" },
          { text: "Artefacto Tecnológico", link: "/principios/artefato" },
        ],
      },
    ],

    socialLinks: [
      {
        icon: "github",
        link: "https://github.com/alaneduaardo/IDSD",
      },
    ],

    footer: {
      message: "Intent-Driven Software Development",
    },
  },
});
