// ===================================================
//  Stenly WhatsApp Bot
//  Creator : Stenly Christian
//  Updated : 13 September 2026
// ===================================================

const { generateWAMessageFromContent } = require("llamabaileys");

module.exports = {
    name: "baileys",
    category: "main",
    description: "Rekomendasi otomatis library Baileys",
    menu: ["bail / baileys / npm"],
    before: async (context) => {
        const { sock, body, from, pushname, prefix, reply } = context;

        const lowerBody = (body || '').toLowerCase();
        const triggerWords = ['bail', 'baileys', 'npm', 'bails'];
        const isTrigger = triggerWords.some(word => lowerBody.includes(word));

        if (isTrigger && !body.startsWith(prefix)) {
            try {
                const anu = `> 📢 *haloo ${pushname}, saya ada rekomendasi library baileys bot WhatsApp* [ *llamabaileys ]* 📢`;
                const msg = `
\`"llamabaileys"\`

📍*cara penggunaan*📍

\`\`\`"llamabaileys": "github:glarceny/LlamaBaileys",

{
  "dependencies": {
    "llamabaileys": "github:glarceny/LlamaBaileys",
    "sharp": "^0.34.1",
    "jimp": "^1.6.1"
  }
}
\`\`\`

- Baileys v7 fork (ESM & CJS)
- Interactive messages & buttons
- Support albums & extended message types
- Message add-ons & edits
- Pairing code & QR login
- Media upload fixes
- dll

📦*packages*📦
https://github.com/glarceny/LlamaBaileys
`;

                const interactiveMsg = {
                    body: { text: anu },
                    footer: { text: msg },
                    header: {
                        hasMediaAttachment: false
                    },
                    nativeFlowMessage: {
                        buttons: [
                            {
                                name: "cta_copy",
                                buttonParamsJson: JSON.stringify({
                                    display_text: "Copy baileys",
                                    id: "copy_baileys",
                                    copy_code: '"llamabaileys": "github:glarceny/LlamaBaileys"'
                                })
                            },
                            {
                                name: "cta_copy",
                                buttonParamsJson: JSON.stringify({
                                    display_text: "Copy fflate",
                                    id: "copy_fflate",
                                    copy_code: '"fflate": "^0.8.2"'
                                })
                            },
                            {
                                name: "cta_copy",
                                buttonParamsJson: JSON.stringify({
                                    display_text: "Copy jimp",
                                    id: "copy_jimp",
                                    copy_code: '"jimp: "^0.22.12"'
                                })
                            },
                            {
                                name: "cta_url",
                                buttonParamsJson: JSON.stringify({
                                    display_text: "Information",
                                    url: "https://whatsapp.com/channel/0029VbD8x4q1dAw0XWN7wF0L",
                                    merchant_url: "https://www.google.com"
                                })
                            }
                        ],
                        messageParamsJson: "{}"
                    }
                };

                const generatedMsg = generateWAMessageFromContent(from, {
                    viewOnceMessage: {
                        message: {
                            messageContextInfo: {
                                deviceListMetadata: {},
                                deviceListMetadataVersion: 2
                            },
                            interactiveMessage: interactiveMsg
                        }
                    }
                }, { userJid: from, upload: sock.waUploadToServer });

                await sock.relayMessage(from, generatedMsg.message, {
                    messageId: generatedMsg.key.id
                });
                return true;
            } catch (e) {
                console.error(e);
                reply(`❌ Gagal kirim info baileys: ${e.message}`);
                return true;
            }
        }

        return false;
    }
};
