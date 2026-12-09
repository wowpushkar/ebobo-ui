import { theme, type ThemeConfig } from "antd";
import { colors, controlHeight, font, radius, space, type ColorScheme, type Density } from "@ebobo/tokens";

export function createUiTheme(scheme: ColorScheme, density: Density, fontFamily: string): ThemeConfig {
  const palette = colors[scheme];
  const height = controlHeight[density];
  const baseAlgorithm = scheme === "dark" ? theme.darkAlgorithm : theme.defaultAlgorithm;
  const subtleShadow = "0 1px 2px rgb(0 0 0 / 6%)";
  const focusRing = "0 0 0 3px " + palette.ring + "55";
  const field = {
    activeBorderColor: palette.ring,
    hoverBorderColor: palette.ring,
    activeShadow: focusRing,
  };

  return {
    algorithm(seed) {
      const base = baseAlgorithm(seed);
      const mapped = density === "compact" ? theme.compactAlgorithm(seed, base) : base;
      return { ...mapped, colorPrimary: palette.primary, colorError: palette.danger };
    },
    token: {
      colorPrimary: palette.primary,
      colorPrimaryHover: palette.primaryHover,
      colorPrimaryActive: palette.primaryActive,
      colorPrimaryBg: palette.subtle,
      colorPrimaryBgHover: palette.subtleHover,
      colorPrimaryBorder: palette.input,
      colorPrimaryBorderHover: palette.ring,
      colorTextLightSolid: palette.primaryForeground,
      colorBgBase: palette.background,
      colorBgContainer: palette.background,
      colorBgElevated: palette.surface,
      colorText: palette.foreground,
      colorTextSecondary: palette.mutedForeground,
      colorBorder: palette.input,
      colorBorderSecondary: palette.border,
      colorSplit: palette.border,
      colorFillSecondary: palette.subtle,
      colorFillTertiary: palette.subtle,
      colorFillQuaternary: palette.subtle,
      colorError: palette.danger,
      colorBgMask: "rgb(0 0 0 / 50%)",
      controlOutline: palette.ring + "55",
      borderRadius: radius.md,
      borderRadiusSM: radius.sm,
      borderRadiusLG: radius.xl,
      lineWidthFocus: 2,
      controlHeight: height.md,
      controlHeightSM: height.sm,
      controlHeightLG: height.lg,
      fontFamily,
      fontSize: font.size,
      lineHeight: font.lineHeight,
    },
    components: {
      Button: {
        primaryColor: palette.primaryForeground,
        defaultColor: palette.foreground,
        defaultBg: palette.background,
        defaultBorderColor: palette.border,
        defaultHoverBg: palette.subtle,
        defaultHoverColor: palette.foreground,
        defaultHoverBorderColor: palette.border,
        defaultActiveBg: palette.subtleHover,
        defaultActiveColor: palette.foreground,
        defaultActiveBorderColor: palette.border,
        primaryShadow: subtleShadow,
        defaultShadow: subtleShadow,
        fontWeight: 550,
        paddingInline: space.md,
      },
      Input: { ...field, paddingInline: space.md },
      InputNumber: { ...field },
      Select: { ...field, optionSelectedBg: palette.subtle, optionSelectedColor: palette.foreground },
      Segmented: {
        trackBg: palette.subtle,
        itemColor: palette.mutedForeground,
        itemHoverColor: palette.foreground,
        itemSelectedColor: palette.foreground,
        itemSelectedBg: palette.surface,
      },
      Card: {
        headerBg: palette.surface,
        colorBgContainer: palette.surface,
        headerFontSize: font.size,
        headerHeight: height.lg + space.sm,
        headerPadding: space.lg,
        bodyPadding: space.lg,
      },
      Layout: {
        bodyBg: palette.background,
        headerBg: palette.surface,
        headerColor: palette.foreground,
        lightSiderBg: palette.background,
        footerBg: palette.subtle,
      },
      Menu: {
        itemBg: palette.background,
        subMenuItemBg: palette.background,
        itemHoverBg: palette.subtle,
        itemHoverColor: palette.foreground,
        itemSelectedBg: palette.subtleHover,
        itemSelectedColor: palette.foreground,
      },
      Pagination: {
        itemActiveBg: palette.subtle,
        itemActiveColor: palette.foreground,
        itemActiveColorHover: palette.foreground,
      },
      Tag: { defaultBg: palette.subtle, defaultColor: palette.foreground },
      Tabs: {
        itemColor: palette.mutedForeground,
        itemHoverColor: palette.foreground,
        itemSelectedColor: palette.foreground,
        itemActiveColor: palette.foreground,
        horizontalItemPadding: "3px 9px",
        horizontalItemGutter: 2,
        horizontalMargin: "0 0 8px 0",
      },
      Table: {
        headerBg: palette.background,
        headerColor: palette.foreground,
        headerSplitColor: "transparent",
        headerSortActiveBg: palette.subtle,
        headerSortHoverBg: palette.subtleHover,
        bodySortBg: palette.background,
        rowHoverBg: palette.subtle,
        rowSelectedBg: palette.subtle,
        rowSelectedHoverBg: palette.subtleHover,
        borderColor: palette.border,
        cellPaddingBlock: space.md,
        cellPaddingInline: space.md,
        cellPaddingBlockSM: space.sm,
        cellPaddingInlineSM: space.sm,
      },
      DatePicker: {
        ...field,
        cellActiveWithRangeBg: palette.subtle,
        cellHoverWithRangeBg: palette.subtleHover,
        cellRangeBorderColor: palette.ring,
      },
      Modal: {
        headerBg: palette.surface,
        contentBg: palette.surface,
        footerBg: palette.surface,
        titleFontSize: 16,
      },
      Tree: {
        nodeHoverBg: palette.subtle,
        nodeSelectedBg: palette.subtleHover,
      },
    },
  };
}
