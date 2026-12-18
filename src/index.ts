import { App } from "@slack/bolt";
import { config } from "dotenv";

config();
const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async({event, say}) =>{
        app.logger.info("It has reached the event")
        if (event.channel === process.env.CHANNEL_ID){
            app.logger.info("It has reached the event")
            await say(`Hey <@${event.user}>!!! Welcome to my little world I hope you enjoy your stay here :3`)
        }
    });
    await app.start(process.env.PORT || 3000);
    app.logger.info("The bot is running")
})();