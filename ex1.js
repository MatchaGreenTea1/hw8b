function buildFormConfirmation(name, email) {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Form Confirmation</title>
      <link rel="stylesheet" href="/styles.css">
    </head>
    <body>
      <main class="page">
        <h1>Form Confirmation</h1>
        <p>Thank you, <strong>${name}</strong>.</p>
        <p>Your e-mail is <strong>${email}</strong>.</p>
        <p><a href="/ex1">Back to Processing a Form</a></p>
        <p><a href="/">Back to Home</a></p>
      </main>
    </body>
    </html>
  `;
}

module.exports = { buildFormConfirmation };
