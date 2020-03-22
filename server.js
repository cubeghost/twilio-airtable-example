const express = require('express');
const bodyParser = require('body-parser');
const { parsePhoneNumberFromString } = require('libphonenumber-js');


const twilio = require('twilio')(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);
const { MessagingResponse } = require('twilio').twiml;

const Airtable = require('airtable');
const airtable = new Airtable({
  apiKey: process.env.AIRTABLE_API_KEY,
});
const base = airtable.base('appoJ59KQ73mhoPpu');

const app = express();

// todo: restrict to twilio headers

app.use(bodyParser.urlencoded({ extended: true })); 

app.post('/sms', (req, res, next) => {
  const fromNumber = parsePhoneNumberFromString(req.body.From).formatNational();
  const messageBody = req.body.Body;
  
  base(process.env.AIRTABLE_INTAKE_SMS_MESSAGES).
  
  base(process.env.AIRTABLE_INTAKE_SMS_MESSAGES).create([
    {
      fields: {
        phone_number: fromNumber,
        message: messageBody,
      }
    },
  ]).then(() => {
    const twiml = new MessagingResponse();
    // twiml.message('Hi, thanks for contacting Bed-Stuy Strong!');
    res.writeHead(200, {'Content-Type': 'text/xml'});
    res.end(twiml.toString());
  }).catch(next);
});

const listener = app.listen(process.env.PORT, () => {
  console.log('Your app is listening on port ' + listener.address().port);
});
