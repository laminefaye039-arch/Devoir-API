const express = require('express');
const app = express();

const moviesRoutes = require('./routes/moviesRoutes');

app.use(express.json());
app.use('/', moviesRoutes);

app.listen(3000, function() {
  console.log('Serveur démarré sur le port 3000');
});