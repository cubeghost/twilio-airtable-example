const express = require('express');
const bodyParser = require('body-parser');
const { parsePhoneNumberFromString } = require('libphonenumber-js');


const twilio = require('twilio')(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);
const { MessagingResponse } = require('twilio').twiml;

const { base, getPhoneNumberId, createMessage } = require('./airtable');

const app = express();

// todo: restrict to twilio headers

app.use(bodyParser.urlencoded({ extended: true })); 

app.post('/sms', (req, res, next) => {
  const fromNumber = parsePhoneNumberFromString(req.body.From).formatNational();
  const messageBody = req.body.Body;
  
  getPhoneNumberId(fromNumber).then(phoneNumberId => (
    createMessage(phoneNumberId, messageBody))
  ).then(() => {
    const twiml = new MessagingResponse();
    res.writeHead(200, {'Content-Type': 'text/xml'});
    res.end(twiml.toString());
  }).catch(next);
});

const listener = app.listen(process.env.PORT, () => {
  console.log('Your app is listening on port ' + listener.address().port);
});
