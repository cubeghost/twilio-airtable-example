const twilio = require('twilio')(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);
const { MessagingResponse } = require('twilio').twiml;

module.exports = {
  
  createEmptyTwimlResponse: () => {
    const twiml = new MessagingResponse();
    return twiml.toString();
  },
  
};