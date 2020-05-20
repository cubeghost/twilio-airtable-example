const twilio = require('twilio')(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);
const { MessagingResponse, VoiceResponse } = require('twilio').twiml;

module.exports = {
  
  createEmptyMessageResponse: () => {
    const twiml = new MessagingResponse();
    return twiml.toString();
  },
  
  createEmptyVoiceResponse: () => {
    const twiml = new VoiceResponse();
    return twiml.toString();
  },

  createVoicemailRecordingPrompt: (transcribe = false) => {
    const twiml = new VoiceResponse();
    twiml.say('Hi, please leave a voicemail.');
    twiml.pause({ length: 1 });
    if (transcribe) {
      twiml.record({
        action: '/empty-twiml',  // do nothing so that the transcription can happen
        timeout: 10,
        transcribe: true,
        transcribeCallback: '/voicemail-transcript',
      });
    } else {
      twiml.record({
        action: '/voicemail',
        timeout: 10,
      });
    }
    return twiml.toString();
  },
  
};