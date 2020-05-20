const Airtable = require('airtable');

const airtable = new Airtable({
  apiKey: process.env.AIRTABLE_API_KEY,
});

const base = airtable.base(process.env.AIRTABLE_BASE_ID);

const INBOUND_MESSAGES = process.env.AIRTABLE_INBOUND_MESSAGES;

module.exports = {

  base: base,
  
  createMessage: (phoneNumber, message) => (
    base(INBOUND_MESSAGES).create([
      {
        fields: {
          'Method of Contact': 'Text Message',
          'Status': 'Intake Needed',
          'Phone Number': phoneNumber,
          'Transcribed Message': message,
        }
      },
    ])
  ),

  createVoicemail: (phoneNumber, recordingUrl, transcribedMessage) => (
    base(INBOUND_MESSAGES).create([
      {
        fields: {
          'Method of Contact': 'Phone Call',
          'Status': 'Intake Needed',
          'Phone Number': phoneNumber,
          'Message Recording': recordingUrl,
          'Transcribed Message': transcribedMessage,
        }
      },
    ])
  )

};