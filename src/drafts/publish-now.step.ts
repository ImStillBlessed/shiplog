import type { ApiRouteConfig, Handlers } from "motia";
import { z } from "zod";
import { Draft } from "../types";

export const config: ApiRouteConfig = {
    name: 'PublishDraftNow',
    type: 'api',
    path: '/draft/publish-now',
    method: 'POST',
    description: 'Immediately publishes a draft',
    emits: ['post.publish_now'],
    flows: ['draft-flow'],
    bodySchema: z.object({
        draftId: z.string().min(1, "Draft ID is required"),
    }),
};

export const handler: Handlers['PublishDraftNow'] = async (req, { emit, state, logger }) => {
    const { draftId } = req.body;

    const draft = await state.get<Draft>('drafts', draftId);

    if (!draft) {
        return {
            status: 404,
            body: {
                success: false,
                message: `Draft with ID ${draftId} not found`
            }
        };
    }

    logger.info(`Triggering immediate publish for draft ${draftId}`);

    await emit({
        topic: 'post.publish_now',
        data: draft
    });

    return {
        status: 200,
        body: {
            success: true,
            message: 'Publish process started',
            draftId
        }
    };
};
