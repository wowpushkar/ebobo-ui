import { addons } from "storybook/manager-api";
import { create } from "storybook/theming";

addons.setConfig({
  theme: create({
    base: "light",
    brandTitle: "Pushkar UI",
    colorPrimary: "#171717",
    colorSecondary: "#171717",
    appBg: "#f7f7f7",
    appContentBg: "#ffffff",
    barSelectedColor: "#171717",
  }),
});
