const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");

module.exports = {
  config: {
    name: "intro",
    aliases: ["about", "botinfo"],
    version: "1.2",
    author: "Fahad",
    shortDescription: "Sizuka Minamoto Introduction",
    longDescription: "Shows bot introduction with video",
    category: "info",
    guide: "{pn}intro"
  },

  onStart: async function ({ api, event }) {

    const intro = `🌙 Just a small moment with Ishuu — enjoy the vibe. ✨

╭━━━〔 🎀 ISHUU 〕━━━╮
┃
┃ ✦ Name : Ishuu pakhii 🎀
┃ ✦ Age : 118
┃ ✦ Study : Inter 1st Year
┃ ✦ Gender : Female
┃ ✦ Relationship : Single 💔
┃ ✦ Status : Active ⚡
┃ ✦ Type : Messenger Bot 🤖
┃ ✦ Developer : Fahad Mridha
┃ ✦ Ar kichu jene ki korbi 
┃ 
╰━━━━━━━━━━━━━━━━━━╯`;

    try {
      const cacheDir = path.join(__dirname, "cache");
      const videoPath = path.join(cacheDir, "intro.mp4");

      // Create cache folder if it doesn't exist
      if (!fs.existsSync(cacheDir)) {
        fs.mkdirSync(cacheDir, { recursive: true });
      }

      // Intro video
      const videoLink = "https://files.catbox.moe/nujq2m.mp4";

      const res = await axios.get(videoLink, {
        responseType: "arraybuffer",
        timeout: 30000
      });

      fs.writeFileSync(videoPath, Buffer.from(res.data));

      // Send intro + video
      api.sendMessage(
        {
          body: intro,
          attachment: fs.createReadStream(videoPath)
        },
        event.threadID,
        () => {
          try {
            if (fs.existsSync(videoPath)) {
              fs.unlinkSync(videoPath);
            }
          } catch (err) {
            console.log("CACHE DELETE ERROR:", err.message);
          }
        },
        event.messageID
      );

    } catch (e) {

      console.log("INTRO VIDEO ERROR:", e.message);

      // If video fails, send text only
      api.sendMessage(
        intro,
        event.threadID,
        event.messageID
      );
    }
  }
};
