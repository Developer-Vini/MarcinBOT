require("dotenv").config();

const { App } = require("@slack/bolt");
const registerComands = require("./commands");

const app = new App({
    token: process.env.SIGING,
    appToken: process.env.TOKEN,
    socketMode: true
});

registerComands(app)


( async() => {
    await app.start();
    console.log("nada, so sei que ta funcionand")
})

