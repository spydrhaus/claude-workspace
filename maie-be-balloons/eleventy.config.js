// Eleventy setup for Maie-be Balloons. Words and photos live in src/_data (edited through /admin).
export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy("src/admin");
  eleventyConfig.addWatchTarget("src/_data");

  // A folder of entries (e.g. displays/*.json) arrives as an object: turn it into a sorted list.
  eleventyConfig.addFilter("sortedValues", (obj, key, desc) => {
    const list = Object.values(obj || {});
    list.sort((a, b) => (a[key] > b[key] ? 1 : a[key] < b[key] ? -1 : 0));
    return desc ? list.reverse() : list;
  });
  eleventyConfig.addFilter("onlyTrue", (list, key) => list.filter((x) => x[key]));
  eleventyConfig.addFilter("first3", (list) => list.slice(0, 3));

  // Phone photos are big: on Netlify, serve them resized and as WebP through the image CDN.
  eleventyConfig.addFilter("img", (src, w) => {
    if (!src || !process.env.NETLIFY) return src;
    return `/.netlify/images?url=${encodeURIComponent(src)}&w=${w * 2}&fm=webp&q=80`;
  });

  return { dir: { input: "src", includes: "_includes", data: "_data", output: "_site" }, templateFormats: ["njk"] };
}
