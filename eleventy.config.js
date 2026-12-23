const syntaxHighlight = require("@11ty/eleventy-plugin-syntaxhighlight");
const { HtmlBasePlugin } = require("@11ty/eleventy");

module.exports = function (config) {
  config.addPlugin(syntaxHighlight);
  config.addPlugin(HtmlBasePlugin); // makes links work under a GitHub Pages sub-folder
  config.addPassthroughCopy("src/assets");
  config.addCollection("posts", (api) =>
    api.getFilteredByGlob("src/posts/*.md").sort((a, b) => b.date - a.date));
  config.addFilter("readable", (d) =>
    new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }));
  config.addFilter("iso", (d) => new Date(d).toISOString().slice(0, 10));
  config.addFilter("inCategory", (posts, c) => posts.filter((p) => p.data.category === c));
  config.addFilter("related", (posts, url, category) =>
    posts.filter((p) => p.url !== url)
      .sort((a, b) => (b.data.category === category) - (a.data.category === category))
      .slice(0, 2));
  return {
    dir: { input: "src", output: "_site" },
    pathPrefix: process.env.PATH_PREFIX || "/",
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
  };
};
