/// <reference types="vite/client" />

import { addons } from "storybook/manager-api";
import { create } from "storybook/theming";
import logo from "../../../assets/ebobo-ui-logo.svg";

const logoHref = logo.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

// Storybook renders brandTitle as HTML when brandImage is omitted.
const brandTitle = `
  <span style="display: inline-flex; align-items: center; gap: 8px; vertical-align: middle; white-space: nowrap">
    <svg viewBox="257 257 1018 525" width="40" height="22" aria-hidden="true" focusable="false">
      <image href="${logoHref}" width="1536" height="1024" />
    </svg>
    <span>Ebobo UI</span>
  </span>
`;

addons.setConfig({
  theme: create({
    base: "light",
    brandTitle,
    colorPrimary: "#171717",
    colorSecondary: "#171717",
    appBg: "#f7f7f7",
    appContentBg: "#ffffff",
    barSelectedColor: "#171717",
  }),
});
