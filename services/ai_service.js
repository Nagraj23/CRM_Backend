import groq from "../config/groq.js";
import { AI_CONFIG } from "../constants/ai_constants.js";
import {
    SYSTEM_PROMPT,
    buildUserPrompt
} from "../prompts/prompts.js";

class AIService {

    async generateCRMRecords(records) {

        try {

            const response = await groq.chat.completions.create({

                model: AI_CONFIG.MODEL,

                temperature: AI_CONFIG.TEMPERATURE,

                response_format: {
                    type: "json_object"
                },

                messages: [
                    {
                        role: "system",
                        content: SYSTEM_PROMPT
                    },
                    {
                        role: "user",
                        content: buildUserPrompt(records)
                    }
                ]

            });

            return JSON.parse(
                response.choices[0].message.content
            );

        } catch (error) {

            console.error(error);

            throw new Error("Failed to extract CRM records.");

        }

    }

}

export default new AIService();