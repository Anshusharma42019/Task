# Slack API Integration

Minimal Slack API implementation with authentication and messaging operations.

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create Slack App:**
   - Go to https://api.slack.com/apps
   - Create new app "From scratch"
   - Add OAuth scopes: `chat:write`, `chat:write.public`, `channels:history`
   - Install app to workspace

3. **Configure environment:**
   ```bash
   cp .env.example .env
   # Edit .env with your tokens
   ```

4. **Developer Sandbox:**
   - Use https://api.slack.com/docs/developer-sandbox
   - Create test workspace for safe development

## Usage

```javascript
const { SlackClient } = require('./slack-client');

const slack = new SlackClient();

// Send message
const response = await slack.sendMessage('#general', 'Hello!');

// Schedule message
const future = new Date(Date.now() + 3600000); // 1 hour
await slack.scheduleMessage('#general', 'Scheduled!', future);

// Edit message
await slack.editMessage('#general', response.ts, 'Updated!');

// Delete message
await slack.deleteMessage('#general', response.ts);
```

## OAuth Flow

```javascript
const { SlackOAuth } = require('./slack-client');

const oauth = new SlackOAuth();
const authUrl = oauth.getAuthUrl('http://localhost:3000/callback');
// User visits authUrl, gets code
const tokenResponse = await oauth.exchangeCode(code, redirectUri);
```

## Key Features

- ✅ OAuth authentication
- ✅ Send messages
- ✅ Schedule messages
- ✅ Retrieve messages
- ✅ Edit messages
- ✅ Delete messages
- ✅ Error handling