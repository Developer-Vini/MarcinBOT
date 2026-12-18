require("dotenv").config();

const { App } = require("@slack/bolt");

const app = new App({
    token: process.env.TOKEN,
    appToken: process.env.APP_TOKEN,
    socketMode: true
});



app.message("oi", async ({ message, say}) => {
    await say(`ola <@${message.user}>`);
});

app.command("/casa", async ({ ack, respond}) => {
    await ack();
    await respond("grande");
});


(async () => {
    await app.start();
    console.log("nada, so sei que ta funcionand");
})();
