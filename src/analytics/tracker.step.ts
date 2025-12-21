import type { EventConfig, Handlers } from "motia";

export const config: EventConfig = {
    name: 'AnalyticsTracker',
    type: 'event',
    subscribes: [
        'draft.scheduled',
        'post.published',
        'post.failed',
        'draft.updated',
        'draft.refined',
        'item.queued'
    ],
    description: 'Tracks system events for analytics and logging',
};

export const handler: Handlers['AnalyticsTracker'] = async (data, { logger, topic }) => {
    logger.info(`[Analytics] Event received: ${topic}`, { 
        topic, 
        id: (data as any).id 
    });
    
    // Future: Update stats in state or push to external analytics
};
