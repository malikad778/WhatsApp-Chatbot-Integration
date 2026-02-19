# WhatsApp Chatbot Integration Walkthrough

This walkthrough demonstrates the developed solution for integrating Retell AI with WhatsApp Meta Cloud API to serve as an automated customer support bot for an e-commerce store.

## Architecture Overview

The solution uses a Node.js/Express middleware server that:
1.  **Receives** messages from WhatsApp via Webhooks.
2.  **Processes** the text through Retell AI's Conversational API.
3.  **Relays** the AI's response back to the customer on WhatsApp.

```mermaid
sequenceDiagram
    participant Customer
    participant WhatsApp as WhatsApp Meta API
    participant Middleware as Node.js Middleware
    participant Retell as Retell AI API

    Customer->>WhatsApp: Sends "Do you have blue shoes?"
    WhatsApp->>Middleware: Webhook (POST /webhook)
    Middleware->>Retell: Process Text (Agent ID + Message)
    Retell-->>Middleware: AI Response ("Yes, we have 3 pairs in stock!")
    Middleware->>WhatsApp: Send Message API
    WhatsApp->>Customer: AI Response Message
```

## Implementation Details

### Core Middleware (`index.js`)
The main server handles security verification and message routing.

```javascript
// Webhook Verification
app.get('/webhook', (req, res) => {
    // ... verification logic with hub.verify_token ...
});

// Message Handling
app.post('/webhook', async (req, res) => {
    const { from, text } = req.body; // Simplified payload access
    const aiResponse = await getRetellAIResponse(text, from);
    await sendWhatsAppMessage(from, aiResponse);
});
```

### API Utilities (`utils.js`)
Handles the low-level communication with Meta and Retell.

```javascript
async function sendWhatsAppMessage(to, text) {
    // Calls Meta Graph API v21.0
}

async function getRetellAIResponse(text, session) {
    // Calls Retell AI Chat Completion
}
```

## Key Benefits for the Client
- **Clean Architecture**: Decoupled middleware allows for easy scaling and switching of providers.
- **Reliable Setup**: Uses official APIs (Meta Cloud API) ensuring longevity.
- **Support Ready**: Handles product questions, order updates, and general support via AI.

## Proof of Concept
The solution is ready for deployment. To test, simply provide the API credentials in the `.env` file and point the WhatsApp Webhook URL to this server.
