fetch('/api/articles')
  .then((response) => response.json())
  .then((articles) => {
    const listElement = document.getElementById('articleList');
    articles.forEach((article) => {
      const wrapper = document.createElement('div');
      wrapper.className = 'article';
      wrapper.innerHTML = `<strong>${article.id}: ${article.title}</strong><p>${article.content}</p>`;
      listElement.appendChild(wrapper);
    });
  })
  .catch((error) => {
    document.getElementById('articleList').textContent = error.message;
  });
