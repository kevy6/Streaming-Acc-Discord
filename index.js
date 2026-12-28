const { Client } = require('discord.js-selfbot-v13');
const client = new Client({ checkUpdate: false });

const token = process.env.DISCORD_TOKEN;

if (!token) {
  console.error('DISCORD_TOKEN is not set. Add it as an environment variable and run again.');
  process.exit(1);
}

client.on('ready', async () => {
  client.user.setPresence({
    activities: [{
      name: "Kevy", // Name Activity
      type: "STREAMING",
      url: "https://www.twitch.tv/discord"
    }],
    status: "" // status: online, idle, dnd, offline
  });
});

client.login(token);
