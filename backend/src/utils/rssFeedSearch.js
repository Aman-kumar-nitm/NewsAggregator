
const axios = require("axios");
const xml2js = require("xml2js");

const parser = new xml2js.Parser({ explicitArray: false });

// 🔹 Your RSS Sources
const rssSources = [
  { url: "https://feeds.bbci.co.uk/news/rss.xml", name: "BBC" },
  { url: "http://rss.cnn.com/rss/edition.rss", name: "CNN" }
];

// 🔹 Fetch All Feeds
async function fetchAllRSSFeeds() {
  try {
    const allFeeds = await Promise.all(
      rssSources.map(source => fetchSingleFeed(source))
    );

    // Flatten array
    let articles = allFeeds.flat();

    // Remove duplicates (based on link)
    const unique = new Map();
    articles.forEach(item => {
      if (!unique.has(item.link)) {
        unique.set(item.link, item);
      }
    });

    articles = Array.from(unique.values());

    // Sort by latest
    articles.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));

    return articles;

  } catch (error) {
    console.error("Error fetching feeds:", error.message);
    return [];
  }
}

// 🔹 Fetch Single Feed
async function fetchSingleFeed(source) {
  try {
    const response = await axios.get(source.url);
    const parsed = await parser.parseStringPromise(response.data);

    const items = parsed.rss.channel.item;

    return items.map(item => ({
      title: item.title || "",
      description: item.description || "",
      link: item.link || "",
      image: extractImage(item),
      source: source.name,
      publishedAt: item.pubDate || new Date()
    }));

  } catch (error) {
    console.error(`Error in ${source.name}:`, error.message);
    return [];
  }
}

// 🔹 Extract Image Helper
function extractImage(item) {
  if (item["media:content"]?.$?.url) {
    return item["media:content"].$.url;
  }

  if (item.enclosure?.$?.url) {
    return item.enclosure.$.url;
  }

  // Try extracting from description (basic)
  const match = item.description?.match(/<img.*?src="(.*?)"/);
  return match ? match[1] : null;
}

module.exports = {
  fetchAllRSSFeeds
};