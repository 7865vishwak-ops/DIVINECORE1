const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const fetch = require('node-fetch');

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const PORT = process.env.PORT || 3000;

app.post('/api/logic', async (req, res) => {
    try {
        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "llama-3.3-70b-versatile",
                messages: [{ role: "user", content: req.body.prompt }]
            })
        });
        const data = await response.json();
        res.json({ result: data.choices[0].message.content });
    } catch (err) {
        res.status(500).json({ error: "Logic Core Offline" });
    }
});

app.listen(PORT, () => {
    console.log(`DIVINE CORE ONLINE: http://localhost:${PORT}`);
});