import { App, KnownBlock } from "@slack/bolt";
import { config } from "dotenv";


const welcome_button: KnownBlock[] = [{
	"type": "actions",
	"elements": [
		{
			"type": "button",
			"text": {
				"type": "plain_text",
				"text": "Join :Yay:",
				"emoji": true
			},
			"value": "click_me_123",
			"action_id": "join"
		},
	],
},];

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
            await say({
                text: `Hey <@${event.user}>!!! Welcome to my little world I hope you enjoy your stay here :3`,
                blocks: welcome_button
            });
        }
    });

    app.action("join", async({ack, body, client}) => {
        await ack();
        app.logger.info("Join clicked ")
        try {
            const groupId = process.env.USERGROUP_ID!;
            const {users = []} = await client.usergroups.users.list({
                usergroup: groupId,
            });

            if (!users.includes(body.user.id)) {
                await client.usergroups.users.update({
                    usergroup: groupId,
                    users: [...users, body.user.id].join("")
                });
            }

        }
        catch (error){
            app.logger.error("Could not ad user to the group", error)
        }
        
    })
    await app.start(process.env.PORT || 3000);
    app.logger.info("The bot is running")
})();