// proxy.js
const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Enable CORS for local testing
app.use(cors());
app.use(express.json());

app.post('/webhook/interview-complete', async (req, res) => {
    try {
        const data = req.body;
        console.log("Received transcript:", data);

        // Forward to n8n workflow
        const n8nWebhook = 'https://testhr0987.app.n8n.cloud/webhook/interview-complete';

        const response = await fetch(n8nWebhook, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await response.text();
        console.log("Forwarded to n8n:", result);

        res.status(200).send({ status: 'success', n8nResponse: result });
    } catch (err) {
        console.error("Error in proxy:", err);
        res.status(500).send({ status: 'error', message: err.message });
    }
});

app.listen(PORT, () => console.log(`Proxy server running on http://localhost:${PORT}`));


