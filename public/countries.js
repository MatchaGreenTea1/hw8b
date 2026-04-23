const sendButton = document.getElementById('send');
const outputElement = document.getElementById('output');

sendButton.addEventListener('click', () => {
  outputElement.textContent = '';

  const traveler = {
    name: 'Taylor',
    countries: ['Japan', 'Brazil', 'Canada', 'Spain']
  };

  fetch('/api/countries', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(traveler)
  })
    .then((response) => response.text())
    .then((result) => {
      outputElement.textContent = result;
    })
    .catch((error) => {
      outputElement.textContent = error.message;
    });
});
