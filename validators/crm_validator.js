import { z } from "zod";

import {
    CRM_STATUS,
    DATA_SOURCES
} from "../constants/crm.constants.js";

export const CRMRecordSchema = z.object({

    created_at: z.string(),

    name: z.string(),

    email: z
        .string()
        .trim()
        .refine(
            (value) => value === "" || z.email().safeParse(value).success,
            {
                message: "Invalid email format"
            }
        ),

    country_code: z.string(),

    mobile_without_country_code: z.string(),

    company: z.string(),

    city: z.string(),

    state: z.string(),

    country: z.string(),

    lead_owner: z.string(),

    crm_status: z.union([
        z.literal(""),
        z.enum(CRM_STATUS)
    ]),

    crm_note: z.string(),

    data_source: z.union([
        z.literal(""),
        z.enum(DATA_SOURCES)
    ]),

    possession_time: z.string(),

    description: z.string()

});

export const CRMResponseSchema = z.object({

    records: z.array(CRMRecordSchema)

});