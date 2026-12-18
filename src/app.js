require("dotenv").config();

const { App } = require("@slack/bolt");

const app = new App({
    token: process.env.TOKEN,
    appToken: process.env.APP_TOKEN,
    socketMode: true
});



app.message("hi", async ({ message, say}) => {
    await say(`hello <@${message.user}>`);
});

app.message(/\bgood morning\b/i, async({ message, say }) => {
    const hours = new Date().getHours();
    const respond = hours < 12 ? "Good Morning" : "Good morning... no later no? ahaha"
    await say({ text: `${respond}, <@${message.user}>!`, thread_ts: message.ts});
});

app.message(/\bhow are you?\b/i, async({ message, say }) => {
    await say(`I am really well <@${message.user}>`);
});

app.message("what time is it?", async ({ message, say}) => {
    await say(`see the clock hahah <@${message.user}>`);
});


(async () => {
    await app.start();
    console.log("nada, so sei que ta funcionand");
})();
