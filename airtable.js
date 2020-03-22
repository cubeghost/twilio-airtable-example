const Airtable = require('airtable');
const airtable = new Airtable({
  apiKey: process.env.AIRTABLE_API_KEY,
});
const base = airtable.base('appoJ59KQ73mhoPpu');

