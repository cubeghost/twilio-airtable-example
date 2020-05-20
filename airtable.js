const Airtable = require('airtable');

const airtable = new Airtable({
  apiKey: process.env.AIRTABLE_API_KEY,
});

const base = airtable.base(process.env.AIRTABLE_BASE_ID);

const INBOUND_PHONE_NUMBERS = process.env.AIRTABLE_INBOUND_PHONE_NUMBERS;
const INBOUND_MESSAGES = process.env.AIRTABLE_INBOUND_MESSAGES;

module.exports = {

  base: base,

  getPhoneNumberId: (phoneNumber) => (
    base(INBOUND_PHONE_NUMBERS).select({
      maxRecords: 1,
      filterByFormula: `{phone_number} = "${phoneNumber}"`
    }).firstPage().then(records => {
      if (records[0]) {
        return records[0].id;
      } else {
        return base(INBOUND_PHONE_NUMBERS).create([
          {
            fields: {
              phone_number: phoneNumber,
            }
          }
        ]).then(newRecords => {
          return newRecords[0].id;
        });
      }
    })
  ),

  createMessage: (phoneNumberId, message) => (
    base(INBOUND_MESSAGES).create([
      {
        fields: {
          phone_number: [phoneNumberId],
          message: message,
        }
      },
    ])
  ),

  createVoicemail: (phoneNumberId, recordingUrl, transcribedMessage) => (
    base(INBOUND_MESSAGES).create([
      {
        fields: {
          phone_number: [phoneNumberId],
          message: transcribedMessage,
          recording_url: recordingUrl,
        }
      },
    ])
  )

};