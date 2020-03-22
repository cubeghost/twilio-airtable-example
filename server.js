const express = require('express');
const bodyParser = require('body-parser');
const { parsePhoneNumberFromString } = require('libphonenumber-js');

const { createEmptyTwimlResponse } = require('./twilio');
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
    res.set('Content-Type', 'text/xml');
    res.send(createEmptyTwimlResponse());
  }).catch(next);
});

const listener = app.listen(process.env.PORT, () => {
  console.log('Your app is listening on port ' + listener.address().port);
});
