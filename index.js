const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const { buildFormConfirmation } = require('./ex1.js');
const { buildCountriesMessage } = require('./ex2.js');
const { articles, addArticle } = require('./ex3.js');

const app = express();

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, 'css')));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.get('/', (request, response) => {
  response.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/ex1', (request, response) => {
  response.sendFile(path.join(__dirname, 'views', 'ex1.html'));
});

app.post('/ex1', (request, response) => {
  const name = request.body.name || 'Unknown User';
  const email = request.body.email || 'No email provided';
  response.send(buildFormConfirmation(name, email));
});

app.get('/ex2', (request, response) => {
  response.sendFile(path.join(__dirname, 'views', 'ex2.html'));
});

app.post('/api/countries', (request, response) => {
  response.send(buildCountriesMessage(request.body));
});

app.get('/ex3', (request, response) => {
  response.sendFile(path.join(__dirname, 'views', 'ex3.html'));
});

app.post('/articles', (request, response) => {
  const title = request.body.title || 'Untitled Article';
  const content = request.body.content || '';
  const newArticle = addArticle(title, content);

  response.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Article Added</title>
      <link rel="stylesheet" href="/styles.css">
    </head>
    <body>
      <main class="page">
        <h1>Article Added</h1>
        <p>Title: <strong>${newArticle.title}</strong></p>
        <p>ID: <strong>${newArticle.id}</strong></p>
        <p><a href="/ex3">Back to New Articles</a></p>
        <p><a href="/">Back to Home</a></p>
      </main>
    </body>
    </html>
  `);
});

app.get('/api/articles', (request, response) => {
  response.json(articles);
});

const listener = app.listen(process.env.PORT || 3000, () => {
  console.log(`Your app is listening on port ${listener.address().port}`);
});
