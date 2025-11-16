// setting up the express with the right middleware

import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;
app.get('/', (req, res) => {
  res.send('Hello, World!');
});

export default app;
