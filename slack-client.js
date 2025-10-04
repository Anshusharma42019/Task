const { WebClient } = require('@slack/web-api');
require('dotenv').config();

class SlackClient {
  constructor(token) {
    this.client = new WebClient(token || process.env.SLACK_BOT_TOKEN);
  }

  async sendMessage(channel, text, blocks) {
    try {
      const response = await this.client.chat.postMessage({
        channel,
        text,
        blocks
      });
      return response;
    } catch (error) {
      console.error(`Error sending message: ${error.data?.error}`);
      return null;
    }
  }

  async scheduleMessage(channel, text, postAt, blocks) {
    try {
      const response = await this.client.chat.scheduleMessage({
        channel,
        text,
        post_at: Math.floor(postAt.getTime() / 1000),
        blocks
      });
      return response;
    } catch (error) {
      console.error(`Error scheduling message: ${error.data?.error}`);
      return null;
    }
  }

  async getMessage(channel, ts) {
    try {
      const response = await this.client.conversations.history({
        channel,
        latest: ts,
        limit: 1,
        inclusive: true
      });
      return response.messages?.[0] || null;
    } catch (error) {
      console.error(`Error retrieving message: ${error.data?.error}`);
      return null;
    }
  }

  async editMessage(channel, ts, text, blocks) {
    try {
      const response = await this.client.chat.update({
        channel,
        ts,
        text,
        blocks
      });
      return response;
    } catch (error) {
      console.error(`Error editing message: ${error.data?.error}`);
      return null;
    }
  }

  async deleteMessage(channel, ts) {
    try {
      const response = await this.client.chat.delete({
        channel,
        ts
      });
      return response;
    } catch (error) {
      console.error(`Error deleting message: ${error.data?.error}`);
      return null;
    }
  }

  async getChannels() {
    try {
      const response = await this.client.conversations.list({
        types: 'public_channel,private_channel'
      });
      return response.channels;
    } catch (error) {
      console.error(`Error getting channels: ${error.data?.error}`);
      return null;
    }
  }

  async getUserInfo(user) {
    try {
      const response = await this.client.users.info({ user });
      return response.user;
    } catch (error) {
      console.error(`Error getting user info: ${error.data?.error}`);
      return null;
    }
  }

  async addReaction(channel, ts, name) {
    try {
      const response = await this.client.reactions.add({
        channel,
        timestamp: ts,
        name
      });
      return response;
    } catch (error) {
      console.error(`Error adding reaction: ${error.data?.error}`);
      return null;
    }
  }
}

class SlackOAuth {
  constructor() {
    this.clientId = process.env.SLACK_CLIENT_ID;
    this.clientSecret = process.env.SLACK_CLIENT_SECRET;
    this.scopes = ['chat:write', 'chat:write.public', 'channels:history', 'channels:read', 'users:read', 'reactions:write'];
  }

  getAuthUrl(redirectUri) {
    const url = new URL('https://slack.com/oauth/v2/authorize');
    url.searchParams.set('client_id', this.clientId);
    url.searchParams.set('scope', this.scopes.join(','));
    url.searchParams.set('redirect_uri', redirectUri);
    return url.toString();
  }

  async exchangeCode(code, redirectUri) {
    const client = new WebClient();
    try {
      const response = await client.oauth.v2.access({
        client_id: this.clientId,
        client_secret: this.clientSecret,
        code,
        redirect_uri: redirectUri
      });
      return response;
    } catch (error) {
      console.error(`Error exchanging code: ${error.data?.error}`);
      return null;
    }
  }
}

module.exports = { SlackClient, SlackOAuth };