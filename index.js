require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const { sendWhatsAppMessage, getRetellAIResponse } = require('./utils');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

// Webhook Verification (for Meta Cloud API)
app.get('/webhook', (req, res) => {
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];

    if (mode && token) {
        if (mode === 'subscribe' && token === process.env.WHATSAPP_VERIFY_TOKEN) {
            console.log('WEBHOOK_VERIFIED');
            res.status(200).send(challenge);
        } else {
            res.sendStatus(403);
        }
    }
});

// Handling incoming messages
app.post('/webhook', async (req, res) => {
    const body = req.body;

    if (body.object === 'whatsapp_business_account') {
        if (
            body.entry &&
            body.entry[0].changes &&
            body.entry[0].changes[0].value.messages &&
            body.entry[0].changes[0].value.messages[0]
        ) {
            const message = body.entry[0].changes[0].value.messages[0];
            const from = message.from; // User's phone number
            const msgText = message.text.body;

            console.log(`Received message from ${from}: ${msgText}`);

            // 1. Get response from Retell AI
            const aiResponse = await getRetellAIResponse(msgText, from);

            // 2. Send response back to WhatsApp
            await sendWhatsAppMessage(from, aiResponse);
        }
        res.sendStatus(200);
    } else {
        res.sendStatus(404);
    }
});

app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});
