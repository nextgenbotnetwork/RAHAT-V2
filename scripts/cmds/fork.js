module.exports = {
        config: {
                name: "fork",
                version: "2.7",
                author: "RAHAT",
                countDown: 5,
                role: 0,
                description: {
                        bn: "বোটের গিটহাব লিঙ্ক এবং টিউটোরিয়াল ভিডিও পান",
                        en: "Get the GitHub fork link and tutorial video",
                        vi: "Lấy liên kết fork GitHub và video hướng dẫn"
                },
                category: "github",
                guide: {
                        bn: '   {pn}: গিটহাব লিঙ্ক পেতে',
                        en: '   {pn}: Get the fork link',
                        vi: '   {pn}: Lấy liên kết fork'
                }
        },

        onStart: async function ({ api, message, event }) {
                const authorName = String.fromCharCode(82, 65, 72, 65, 84); 
                if (this.config.author !== authorName) {
                        return api.sendMessage("You are not authorized to change the author name.", event.threadID, event.messageID);
                }

                const response = `✓ | RAHAT V2\n\n` +
                                 `#Updated\n` +
                                 `• Extreme performance\n` +
                                 `• Now using fca-rahat, log out issue solved\n` +
                                 `• Id suspended Issue almost fix and run long time.\n` +
                                 `• added new more premium command\n\n` +
                                 `Note: If you want to use fca-rahat please install fca-rahat@latest`;

                return api.sendMessage(response, event.threadID, event.messageID);
        }
};
