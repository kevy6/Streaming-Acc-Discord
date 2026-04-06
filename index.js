const { Client } = require('discord.js-selfbot-v13');
const client = new Client({ checkUpdate: false });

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

client.login("Your Token Account");
