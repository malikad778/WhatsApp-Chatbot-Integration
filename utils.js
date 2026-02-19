require('dotenv').config();
const axios = require('axios');

/**
 * Sends a message to WhatsApp using the Meta Cloud API.
 * @param {string} to - The recipient's phone number.
 * @param {string} text - The message text to send.
 */
async function sendWhatsAppMessage(to, text) {
    try {
        await axios.post(
            `https://graph.facebook.com/v21.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`,
            {
                messaging_product: 'whatsapp',
                to: to,
                text: { body: text },
            },
            {
                headers: {
                    Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
                    'Content-Type': 'application/json',
                },
            }
        );
        console.log(`Message sent to ${to}`);
    } catch (error) {
        console.error('Error sending WhatsApp message:', error.response ? error.response.data : error.message);
    }
}

/**
 * Interacts with Retell AI to get a response for a user message.
 * @param {string} userMessage - The message from the user.
 * @param {string} chatSessionId - A unique ID for the chat session (e.g., phone number).
 */
async function getRetellAIResponse(userMessage, chatSessionId) {
    try {
        // This is a simplified example. Retell AI might require creating a chat first.
        // For a PoC, we assume a simple chat completion endpoint or similar.
        const response = await axios.post(
            'https://api.retellai.com/create-chat-completion',
            {
                agent_id: process.env.RETELL_AGENT_ID,
                user_message: userMessage,
                chat_id: chatSessionId, // Using phone number as session ID for simplicity in PoC
            },
            {
                headers: {
                    Authorization: `Bearer ${process.env.RETELL_API_KEY}`,
                    'Content-Type': 'application/json',
                },
            }
        );
        return response.data.response_text; // Assuming this is the response structure
    } catch (error) {
        console.error('Error getting Retell AI response:', error.response ? error.response.data : error.message);
        return "I'm sorry, I'm having trouble connecting to my brain right now. Please try again later.";
    }
}

module.exports = {
    sendWhatsAppMessage,
    getRetellAIResponse
};
