const express = require('express');
const bodyParser = require('body-parser');
const app = express();

const twilio = require('twilio')(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);
const { twiml: { MessagingResponse } } = require('twilio');

const Airtable = require('airtable');
const airtable = new Airtable({
  apiKey: process.env.AIRTABLE_API_KEY,
});

// todo: restrict to twilio headers

app.use(bodyParser.urlencoded({ extended: true })); 

app.post('/sms', (req, res) => {
  const fromNumber = req.body.From;
  const messageBody = req.body.Body;
  
  console.log({fromNumber, messageBody})
  
  const twiml = new MessagingResponse();
  // twiml.message('Hi, thanks for contacting Bed-Stuy Strong!');
  res.writeHead(200, {'Content-Type': 'text/xml'});
  res.end(twiml.toString());
});

const listener = app.listen(process.env.PORT, () => {
  console.log("Your app is listening on port " + listener.address().port);
});
