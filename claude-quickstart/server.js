import express from 'express';
import cors from 'cors';
import message from './quickstart.js';

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/message', async (req, res) => {
  const { prompt } = req.body;

  if (!prompt || typeof prompt !== 'string') {
    return res.status(400).json({ error: 'prompt is required' });
  }

  try {
    const content = await message(prompt);
    res.json({ content });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'failed to generate response' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
