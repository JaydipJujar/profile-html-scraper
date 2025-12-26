const cheerio = require("cheerio");

module.exports = (html) => {
  const $ = cheerio.load(html);

  return {
    name: $("h1").first().text().trim() || null,
    headline: $(".text-body-medium").first().text().trim() || null,
    location: $(".text-body-small.inline").first().text().trim() || null,
    about: $("#about").next().text().trim() || null,
    followers: $("span").filter((i, el) =>
      $(el).text().includes("followers")
    ).first().text().trim() || null,
    connections: $("span").filter((i, el) =>
      $(el).text().includes("connections")
    ).first().text().trim() || null
  };
};
