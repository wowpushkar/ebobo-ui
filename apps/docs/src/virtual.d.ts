declare module "virtual:examples" {
  const examples: import("./catalog").Examples;
  export default examples;
}

declare module "virtual:icon-catalog" {
  export const entries: import("./icon-data").Entry[];
  export const comparisons: [number, number, number][];
  export const loaders: Array<() => Promise<Record<string, unknown>>>;
}
declare module "virtual:playgrounds" {
  const entries: Record<string, import("./controls").Playground>;
  export default entries;
}
