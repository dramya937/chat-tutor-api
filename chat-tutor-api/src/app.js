const express = require('express');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const sessionRoutes = require('./routes/session');

dotenv.config();

const app = express();
app.use(bodyParser.json());

app.get('/', (req, res) => res.send('ChatTutor API (demo) - Hello!'));

app.use('/v1', sessionRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`ChatTutor API running on http://localhost:${PORT}`);
});
