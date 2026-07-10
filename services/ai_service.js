import groq from "../config/groq.js";
import { AI_CONFIG } from "../constants/ai_constants.js";
import { CRMResponseSchema } from "../validators/crm_validator.js";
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

            const content = response.choices[0].message.content;
            console.log("\n========== RAW AI RESPONSE ==========");
            console.log(content);
            console.log("=====================================\n");

            const parsed = JSON.parse(content);
            if (parsed.crm_records) {
    parsed.records = parsed.crm_records;
}

if (parsed.data) {
    parsed.records = parsed.data;
}

if (Array.isArray(parsed)) {
    parsed.records = parsed;
}

            const validation = CRMResponseSchema.safeParse(parsed);

if (!validation.success) {

    console.error("Zod Validation Error:");
    console.error(validation.error.flatten());

    throw new Error("AI returned invalid CRM JSON.");

}

const crmRecords = validation.data.records;

// AI must return exactly one record for every input record
if (crmRecords.length !== records.length) {

    throw new Error(
        `AI returned ${crmRecords.length} records, expected ${records.length}.`
    );

}

return crmRecords;

        } catch (error) {

            console.error("AI Service Error:", error);

            throw new Error(error.message || "Failed to extract CRM records.");

        }

    }

}

export default new AIService();