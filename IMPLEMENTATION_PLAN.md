# WhatsApp Chatbot Integration with Retell AI

This project aims to bridge WhatsApp Meta Cloud API and Retell AI to provide an automated chatbot for an e-commerce store. The middleware will handle incoming WhatsApp messages, process them through Retell AI's conversational engine, and relay the responses back to the customers.

## User Review Required

> [!IMPORTANT]
> To fully implement this solution, the following credentials from the client will be needed:
> 1. **Meta Cloud API**: Permanent Access Token, Phone Number ID, and App Secret.
> 2. **Retell AI**: API Key and Agent ID of the pre-configured e-commerce bot.
> 3. **Server URL**: A public URL (e.g., via ngrok or production server) to host the webhook.

## Proposed Changes

The solution involves creating a Node.js/Express server that acts as a bridge.

### Middleware Server (Node.js/Express)

#### [NEW] [index.js](file:///d:/xampp/htdocs/whatsapp/index.js)
The entry point of the server. It will contain:
- Webhook verification endpoint (GET `/webhook`).
- Message handling endpoint (POST `/webhook`).
- Logic to interact with Retell AI API.
- Logic to interact with WhatsApp Meta Cloud API.

#### [NEW] [utils.js](file:///d:/xampp/htdocs/whatsapp/utils.js)
Helper functions for:
- Formatting WhatsApp messages.
- Formatting Retell AI requests.
- Managing session/chat states (Mapping phone numbers to Retell `chat_id`).

#### [NEW] [.env](file:///d:/xampp/htdocs/whatsapp/.env)
Configuration file for environment variables:
```env
PORT=3000
WHATSAPP_TOKEN=your_whatsapp_token
WHATSAPP_VERIFY_TOKEN=your_verify_token
RETELL_API_KEY=your_retell_api_key
RETELL_AGENT_ID=your_agent_id
```

## Verification Plan

### Automated Tests
- **Webhook Verification**: Test the GET `/webhook` endpoint with a mock `hub.verify_token` and `hub.challenge`.
- **Message Flow Simulation**: Use `curl` or Postman to send a mock WhatsApp message payload to POST `/webhook` and verify the server attempts to call Retell AI and then WhatsApp.

### Manual Verification
1. Start the server and expose it via ngrok.
2. Configure the URL in the Meta Developer Console as the Webhook URL.
3. Send a message to the WhatsApp test number and verify the AI responds.
