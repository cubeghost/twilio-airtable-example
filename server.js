const express = require('express');
const bodyParser = require('body-parser');
const { parsePhoneNumberFromString } = require('libphonenumber-js');
const twilio = require('twilio');

const { createEmptyMessageResponse, createEmptyVoiceResponse, createVoicemailRecordingPrompt } = require('./twilio');
const { base, createMessage, createVoicemail } = require('./airtable');

const app = express();

app.use(bodyParser.urlencoded({ extended: true })); 

app.post('/sms', twilio.webhook(), async (req, res) => {
  const fromNumber = parsePhoneNumberFromString(req.body.From).formatNational();
  const messageBody = req.body.Body;
    
  await createMessage(fromNumber, messageBody);

  res.set('Content-Type', 'text/xml');
  res.send(createEmptyMessageResponse());
});

app.post('/voice', twilio.webhook(), (req, res) => {
  res.set('Content-Type', 'text/xml');
  res.send(createVoicemailRecordingPrompt());
});

app.post('/voicemail', async (req, res) => {
  const fromNumber = parsePhoneNumberFromString(req.body.From).formatNational();
  const recordingUrl = `${req.body.RecordingUrl}.mp3`;

  await createVoicemail(fromNumber, recordingUrl, '');

  res.set('Content-Type', 'text/xml');
  res.send(createEmptyVoiceResponse());
});

app.post('/voicemail-transcript', async (req, res) => {
  const fromNumber = parsePhoneNumberFromString(req.body.From).formatNational();
  const recordingUrl = `${req.body.RecordingUrl}.mp3`;
  const transcription = req.body.TranscriptionText;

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
