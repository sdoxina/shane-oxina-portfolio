import mdx from "@next/mdx";

export default mdx()({
  pageExtensions: ["ts", "tsx", "mdx"],
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
});
