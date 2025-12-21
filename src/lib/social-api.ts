import { Logger } from "motia";

interface DiscordMessage {
    id: string;
    channel_id: string;
    content: string;
    timestamp: string;
    author: {
        id: string;
        username: string;
    };
}

interface DiscordErrorResponse {
    code: number;
    message: string;
}

export class SocialAPI {
    private logger: Logger;
    private discordBotToken: string;
    private discordChannelId: string;

    constructor(logger: Logger) {
        this.logger = logger;
        this.discordBotToken = process.env.DISCORD_BOT_TOKEN || '';
        this.discordChannelId = process.env.DISCORD_CHANNEL_ID || '';
    }

    async postToTwitter(content: string): Promise<string> {
        this.logger.info(`[SocialAPI] Posting to Twitter: "${content}"`);
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));
        return `tweet_${Date.now()}`;
    }

    async postToLinkedIn(content: string): Promise<string> {
        this.logger.info(`[SocialAPI] Posting to LinkedIn: "${content}"`);
        await new Promise(resolve => setTimeout(resolve, 500));
        return `li_share_${Date.now()}`;
    }

    async postToDiscord(content: string, channelId?: string): Promise<string> {
        const targetChannelId = channelId || this.discordChannelId;
        
        if (!this.discordBotToken) {
            throw new Error('DISCORD_BOT_TOKEN environment variable is not set');
        }
        
        if (!targetChannelId) {
            throw new Error('Discord channel ID is not provided and DISCORD_CHANNEL_ID environment variable is not set');
        }

        this.logger.info(`[SocialAPI] Posting to Discord channel ${targetChannelId}: "${content.substring(0, 50)}..."`);

        const url = `https://discord.com/api/v10/channels/${targetChannelId}/messages`;
        
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Authorization': `Bot ${this.discordBotToken}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                content: content,
            }),
        });

        if (!response.ok) {
            const errorData = await response.json() as DiscordErrorResponse;
            this.logger.error(`[SocialAPI] Discord API error: ${response.status}`, { 
                status: response.status,
                error: errorData 
            });
            throw new Error(`Discord API error: ${errorData.message || response.statusText}`);
        }

        const message = await response.json() as DiscordMessage;
        this.logger.info(`[SocialAPI] Successfully posted to Discord`, { 
            messageId: message.id,
            channelId: message.channel_id 
        });
        
        return message.id;
    }
}
