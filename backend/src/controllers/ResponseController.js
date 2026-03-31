const {fetchAllRSSFeeds}=require('../utils/rssFeedSearch')
const getAllNews = async (req, res) => {
  try {
    let articles = await fetchAllRSSFeeds();

    const { category, search } = req.query;

    // 🔹 Search filter
    if (search) {
      articles = articles.filter(a =>
        a.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    // (Category logic later when add classification)

    res.json({
      success: true,
      count: articles.length,
      data: articles
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create chat" });
  }
};

module.exports = { getAllNews};



