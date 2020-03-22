const express = require("express");
const app = express();

const twilio = require('twilio')(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);
const { twiml: { MessagingResponse } } = require('twilio');

// todo: restrict to twilio headers

app.use(bodyParser.urlencoded({ extended: true })); 

app.post('/sms', (req, res) => {
  console.log(req)
  
  const twiml = new MessagingResponse();

  twiml.message('Hi, thanks for contacting Bed-Stuy Strong!');

  res.writeHead(200, {'Content-Type': 'text/xml'});
  res.end(twiml.toString());
});

const listener = app.listen(process.env.PORT, () => {
  console.log("Your app is listening on port " + listener.address().port);
});
