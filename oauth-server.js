const express = require('express');
const { SlackOAuth } = require('./slack-client');

const app = express();
const oauth = new SlackOAuth();

app.get('/auth', (req, res) => {
  const authUrl = oauth.getAuthUrl('http://localhost:3000/callback');
  res.redirect(authUrl);
});

app.get('/callback', async (req, res) => {
  const { code } = req.query;
  if (code) {
    const tokenResponse = await oauth.exchangeCode(code, 'http://localhost:3000/callback');
    if (tokenResponse) {
      res.json({
        success: true,
        bot_token: tokenResponse.access_token,
        team_name: tokenResponse.team?.name
      });
    } else {
      res.json({ success: false, error: 'Failed to exchange code' });
    }
  } else {
    res.json({ success: false, error: 'No code received' });
  }
});

app.listen(3000, () => {
  console.log('OAuth server running on http://localhost:3000');
  console.log('Visit http://localhost:3000/auth to start OAuth flow');
});

module.exports = app;