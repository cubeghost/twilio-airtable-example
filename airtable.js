const Airtable = require('airtable');

const airtable = new Airtable({
  apiKey: process.env.AIRTABLE_API_KEY,
});

const base = airtable.base(process.env.AIRTABLE_BASE_ID);

const INTAKE_PHONE_NUMBERS = process.env.AIRTABLE_INTAKE_PHONE_NUMBERS;
const INTAKE_SMS_MESSAGES = process.env.AIRTABLE_INTAKE_SMS_MESSAGES;

module.exports = {

  base: base,

  getPhoneNumberId: (phoneNumber) => (
    base(INTAKE_PHONE_NUMBERS).select({
      maxRecords: 1,
      filterByFormula: `{phone_number} = "${phoneNumber}"`
    }).firstPage().then(records => {
      if (records[0]) {
        return records[0].id;
      } else {
        return base(INTAKE_PHONE_NUMBERS).create([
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
    base(INTAKE_SMS_MESSAGES).create([
      {
        fields: {
          phone_number: [phoneNumberId],
          message: message,
        }
      },
    ])
  )

};