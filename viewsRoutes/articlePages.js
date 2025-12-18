const express = require("express");
const router = express.Router();
const Article = require("../models/Article");

router.get("/", (req, res) => {
  const articles = Article.getAll();
  res.render("articles.ejs", { title: "Список статей", articles });
});

router.get("/:articleId", (req, res) => {
  const article = Article.getById(Number(req.params.articleId));

  if (!article) return res.status(404).send("Article not found");

  res.render("article.ejs", { title: article.title, article });
});

module.exports = router;
