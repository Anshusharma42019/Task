# Slack API Setup Guide

## Step 1: Create Slack App

1. Go to https://api.slack.com/apps
2. Click "Create New App" → "From scratch"
3. Enter app name and select workspace
4. Click "Create App"

## Step 2: Configure OAuth & Permissions

1. Go to "OAuth & Permissions" in sidebar
2. Add these Bot Token Scopes:
   - `chat:write`
   - `chat:write.public` 
   - `channels:history`
3. Add Redirect URL: `http://localhost:3000/callback`

## Step 3: Get App Credentials

1. Go to "Basic Information"
2. Copy "Client ID" and "Client Secret"
3. Update `.env` file with these values

## Step 4: Install App to Workspace

1. Go to "OAuth & Permissions"
2. Click "Install to Workspace"
3. Authorize the app
4. Copy the "Bot User OAuth Token" (starts with `xoxb-`)

## Step 5: Test the Integration

```bash
# Install dependencies
npm install

# Start OAuth server (optional)
node oauth-server.js

# Run example
node example-usage.js
```

## Developer Sandbox

Use https://api.slack.com/docs/developer-sandbox to create a safe testing environment.