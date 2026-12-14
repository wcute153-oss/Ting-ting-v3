const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");

module.exports = {
  config: {
    name: "boss",
    aliases: ["owner", "fahad"],
    version: "1.0",
    author: "Fahad Mridha",
    shortDescription: "Boss information",
    longDescription: "Shows boss information",
    category: "info",
    guide: "{pn}boss"
  },

  onStart: async function ({ api, event }) {
    const msg = ` ╭━━━━━━━━━━━━━━━━━━╮
┃ 👑 𝗕𝗢𝗦𝗦 𝗜𝗡𝗙𝗢
╰━━━━━━━━━━━━━━━━━━╯
👤 𝗡𝗮𝗺𝗲 : 𝗙𝗮𝗵𝗮𝗱 𝗠𝗿𝗶𝗱𝗵𝗮
📘 𝗙𝗮𝗰𝗲𝗯𝗼𝗼𝗸 : 𝗔𝘇𝘆𝘅 𝗥𝗲𝘇
📸 𝗜𝗻𝘀𝘁𝗮𝗴𝗿𝗮𝗺 : @𝗮𝘇𝘆𝘅𝗿𝗲𝘇
🎵 𝗧𝗶𝗸𝗧𝗼𝗸 : @𝘃𝗼𝗶𝗰𝗲_𝗼𝗳_𝗳𝗮𝗵𝗮𝗱𝟮𝟱
▶️ 𝗬𝗼𝘂𝗧𝘂𝗯𝗲 : @
👥 𝗚𝗖 𝗧𝗧 : @
💬 𝗪𝗵𝗮𝘁𝘀𝗔𝗽𝗽 : 𝟬𝟭𝟯********
╭━━━━━━━━━━━━━━━━━━╮
┃ 💙 𝗙𝗮𝗵𝗮𝗱 𝗠𝗿𝗶𝗱𝗵𝗮
┃ 👑 𝗕𝗼𝘀𝘀 𝗢𝗳 𝗧𝗵𝗲 𝗕𝗼𝘁
╰━━━━━━━━━━━━━━━━━━╯ `;

    try {
      const cacheDir = path.join(__dirname, "cache");
      const videoPath = path.join(cacheDir, "boss.mp4");
      if (!fs.existsSync(cacheDir)) fs.mkdirSync(cacheDir, { recursive: true });

      const videoLink = "https://files.catbox.moe/elu18q.mp4";

      const res = await axios.get(videoLink, { responseType: "arraybuffer" });
      fs.writeFileSync(videoPath, Buffer.from(res.data));

      api.sendMessage(
        {
          body: msg,
          attachment: fs.createReadStream(videoPath)
        },
        event.threadID,
        () => fs.unlinkSync(videoPath),
        event.messageID
      );
    } catch (e) {
      api.sendMessage(msg, event.threadID, event.messageID);
      console.log("BOSS ERROR:", e.message);
    }
  }
};
