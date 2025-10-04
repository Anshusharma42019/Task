const { SlackClient, SlackOAuth } = require('./slack-client');

async function main() {
  const slack = new SlackClient();
  const channel = '#general'; // or channel ID like 'C1234567890'

  try {
    // Send a message
    const messageResponse = await slack.sendMessage(channel, 'Hello from Slack API!');
    
    if (messageResponse) {
      const messageTs = messageResponse.ts;
      console.log(`Message sent! Timestamp: ${messageTs}`);
      
      // Retrieve the message
      const retrievedMsg = await slack.getMessage(channel, messageTs);
      if (retrievedMsg) {
        console.log(`Retrieved message: ${retrievedMsg.text}`);
      }
      
      // Edit the message
      await slack.editMessage(channel, messageTs, 'Hello from Slack API! (Edited)');
      console.log('Message edited!');
      
      // Schedule a message for 1 minute from now
      const futureTime = new Date(Date.now() + 60000);
      const scheduledResponse = await slack.scheduleMessage(
        channel,
        'This is a scheduled message!',
        futureTime
      );
      
      if (scheduledResponse) {
        console.log(`Message scheduled! ID: ${scheduledResponse.scheduled_message_id}`);
      }
      
      // Get channels list
      const channels = await slack.getChannels();
      if (channels) {
        console.log(`Found ${channels.length} channels`);
      }
      
      // Add reaction to message
      await slack.addReaction(channel, messageTs, 'thumbsup');
      console.log('Reaction added!');
      
      // Delete the original message (uncomment to test)
      // await slack.deleteMessage(channel, messageTs);
      // console.log('Message deleted!');
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

function oauthExample() {
  const oauth = new SlackOAuth();
  const redirectUri = 'http://localhost:3000/slack/oauth';
  
  // Step 1: Get authorization URL
  const authUrl = oauth.getAuthUrl(redirectUri);
  console.log(`Visit this URL to authorize: ${authUrl}`);
  
  // Step 2: After user authorizes, exchange code for token
  // const code = 'received_from_redirect';
  // oauth.exchangeCode(code, redirectUri).then(tokenResponse => {
  //   if (tokenResponse) {
  //     const botToken = tokenResponse.access_token;
  //     console.log(`Bot token: ${botToken}`);
  //   }
  // });
}

if (require.main === module) {
  main();
  // oauthExample(); // Uncomment to test OAuth flow
}