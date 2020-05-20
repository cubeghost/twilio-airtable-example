const express = require('express');
const bodyParser = require('body-parser');
const { parsePhoneNumberFromString } = require('libphonenumber-js');
const twilio = require('twilio');

const { createEmptyMessageResponse, createEmptyVoiceResponse, createVoicemailRecordingPrompt } = require('./twilio');
const { base, getPhoneNumberId, createMessage } = require('./airtable');

const app = express();

// todo: restrict to twilio headers

app.use(bodyParser.urlencoded({ extended: true })); 

app.post('/sms', twilio.webhook(), async (req, res) => {
  const fromNumber = parsePhoneNumberFromString(req.body.From).formatNational();
  const messageBody = req.body.Body;
  
  const phoneNumberId = await getPhoneNumberId(fromNumber);
  
  await createMessage(phoneNumberId, messageBody);

  res.set('Content-Type', 'text/xml');
  res.send(createEmptyMessageResponse());
});

app.post('/voice', twilio.webhook(), (req, res) => {
  res.set('Content-Type', 'text/xml');
  res.send(createVoicemailRecordingPrompt());
});

app.post('/voicemail-transcript', async (req, res) => {
  const fromNumber = parsePhoneNumberFromString(req.body.From).formatNational();
  const recordingUrl = `${req.body.RecordingUrl}.mp3`;
  const transcription = req.body.TranscriptionText;

  const phoneNumberId = await getPhoneNumberId(fromNumber);

  await createVoicemail(fromNumber, recordingUrl, transcription);

  res.set('Content-Type', 'text/xml');
  res.send(createEmptyVoiceResponse());
});

app.get('/empty', (req, res) => {
  res.set('Content-Type', 'text/xml');
  res.send(createEmptyVoiceResponse());
});

const listener = app.listen(process.env.PORT, () => {
  console.log('Your app is listening on port ' + listener.address().port);
});
