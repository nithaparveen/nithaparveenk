/**
 * Every colour of the page. The plates keep their own, which are listed with the projects in site.ts.
 * Against its `bg`, keep `muted` and `accent` at 4.5:1 or more: they colour small text.
 */
export const THEME = {
  /** The first half of the page, and the project pages: plum on rose. */
  day: { bg: "#ECCFCA", fg: "#2C0D1F", muted: "#70405A", accent: "#A8204F" },
  /** From the index down: rose on plum. */
  night: { bg: "#270A1A", fg: "#F9E3DF", muted: "#BE8E9E", accent: "#C8DD55" },
  /** The paper of the globe and its far edge. */
  globe: { day: "#F9EAE6", night: "#3A1329", rimDay: "#DDB4B0", rimNight: "#8A5069" },
  /** The menu is blended with what is behind it (`difference`): this gives plum on rose, and rose on plum. */
  menu: "#FFCBD6",
};

/** The same as CSS variables, set on <html>: --day-bg, --night-accent, --menu and so on. */
export const themeVars = {
  ...Object.fromEntries((["day", "night"] as const).flatMap((half) => Object.entries(THEME[half]).map(([name, colour]) => [`--${half}-${name}`, colour]))),
  "--menu": THEME.menu,
};
