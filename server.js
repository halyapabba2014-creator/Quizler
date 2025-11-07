require('dotenv').config();
const express = require('express');
const axios = require('axios');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 4000;
const EURON_API_URL = 'https://api.euron.one/api/v1/euri/chat/completions';

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname)));

app.post('/api/quizbot', async (req, res) => {
  try {
    const response = await axios.post(EURON_API_URL, req.body, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.EURON_API_KEY}`
      },
      timeout: 15000
    });
    res.json(response.data);
  } catch (error) {
    console.error('Proxy error:', error.response?.data || error.message);
    res
      .status(error.response?.status || 500)
      .json({
        error: 'Failed to reach Euron service',
        details: error.response?.data || error.message
      });
  }
});

app.listen(PORT, () => {
  console.log(`Proxy running at http://localhost:${PORT}`);
});

