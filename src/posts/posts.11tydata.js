module.exports = {
  layout: "post.njk",
  eleventyComputed: {
    permalink: (d) => `/blog/${d.page.fileSlug}/`,
    description: (d) => d.summary,
  },
};
