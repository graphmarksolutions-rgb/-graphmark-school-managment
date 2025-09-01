const express = require('express');
const bodyParser = require('body-parser');
const helmet = require('helmet');
const app = express();

app.use(helmet());
app.use(bodyParser.json());

app.use('/api/students', require('./routes/students'));

app.get('/api/health', (req, res)=> res.json({ ok: true, ts: Date.now() }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log('Backend running on port', PORT));