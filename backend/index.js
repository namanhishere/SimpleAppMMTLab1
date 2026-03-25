import express from 'express';

const app = express();
const PORT = 3000;

app.get('/time', (req, res) => {
    const currentTime = new Date().toISOString();
    res.json({ time: currentTime });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});