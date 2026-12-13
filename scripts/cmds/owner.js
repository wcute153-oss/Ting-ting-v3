const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");

module.exports = {
  config: {
    name: "owner",
    version: "1.3.0",
    author: "Fahad",
    role: 0,
    shortDescription: "Owner information with image",
    category: "Information",
    guide: "{pn}owner"
  },

  onStart: async function ({ api, event }) {
    const ownerText = `╭─ 👑 Oᴡɴᴇʀ Iɴғᴏ 👑 ─╮
│ 👤 Nᴀᴍᴇ : ғᴀʜᴀᴅ ᴍʀɪᴅʜᴀ 亗
│ 🧸 Nɪᴄᴋ : ғᴀʜᴀᴅ
│ 🎂 Aɢᴇ : 96+
│ 💘 Rᴇʟᴀᴛɪᴏɴ : Sɪɴɢʟᴇ
│ 🎓 Pʀᴏғᴇssɪᴏɴ : Hatir-dim
│ 📚 Eᴅᴜᴄᴀᴛɪᴏɴ : Class - 2
│ 🏡 Lᴏᴄᴀᴛɪᴏɴ : ʙʀᴀʜᴍᴀɴʙᴀʀɪᴀ
├─ 🔗 Cᴏɴᴛᴀᴄᴛ ─╮
│ 📘 Facebook : fb.com/AzyxRez
│ 💬 Messenger: m.me/61595280220384
│ 📞 WhatsApp : wa.me/013********
╰────────────────╯`;

    try {
      const cacheDir = path.join(__dirname, "cache");
      const imgPath = path.join(cacheDir, "owner.png");
      if (!fs.existsSync(cacheDir)) fs.mkdirSync(cacheDir, { recursive: true });

      const imgLink = "https://files.catbox.moe/9h7ng5.jpg";
      const res = await axios.get(imgLink, { responseType: "arraybuffer" });
      fs.writeFileSync(imgPath, Buffer.from(res.data));

      api.sendMessage(
        {
          body: ownerText,
          attachment: fs.createReadStream(imgPath)
        },
        event.threadID,
        () => fs.unlinkSync(imgPath),
        event.messageID
      );
    } catch (e) {
      // pic na asleo lekha ta jeno ase
      api.sendMessage(ownerText + "\n\n[Pic load hoy nai, link check kor]", event.threadID, event.messageID);
      console.log("OWNER ERROR:", e.message);
    }
  }
};
