const articles = [
  { id: 1, title: 'First article', content: 'Welcome to the article list.' },
  { id: 2, title: 'Second article', content: 'Another sample article.' }
];

function getNextArticleId() {
  return Math.max(...articles.map((article) => article.id)) + 1;
}

function addArticle(title, content) {
  const newArticle = {
    id: getNextArticleId(),
    title,
    content
  };

  articles.push(newArticle);
  return newArticle;
}

module.exports = { articles, addArticle };
