const cheerio = require("cheerio");

module.exports = (html) => {
  const $ = cheerio.load(html);

  return {
    username: $("header h2").first().text().trim() || null,
    displayName: $("header h1").first().text().trim() || null,
    bio: $("header section div span").first().text().trim() || null,
    posts: $("header li").eq(0).text().trim() || null,
    followers: $("header li").eq(1).text().trim() || null,
    following: $("header li").eq(2).text().trim() || null
  };
};
