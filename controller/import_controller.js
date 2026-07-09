import fs from "fs/promises";

import csvService from "../services/csv_service.js";
import batchProcessorService from "../services/batch_service.js";
import aiService from "../services/ai_service.js";

class ImportController {

    async importCSV(req, res) {

        const startTime = Date.now();

        let uploadedFile = null;

        try {

            if (!req.file) {

                return res.status(400).json({
                    success: false,
                    message: "CSV file is required."
                });

            }

            uploadedFile = req.file.path;

            console.log("📂 CSV Upload Received");

            // Parse CSV
            const records = await csvService.parseCSV(uploadedFile);

            if (!records.length) {

                return res.status(400).json({
                    success: false,
                    message: "CSV file is empty."
                });

            }

            console.log(`📄 Parsed ${records.length} records`);

            // Split into batches
            const batches = batchProcessorService.split(
                records
            );

            console.log(`📦 Created ${batches.length} batch(es)`);

            const extractedRecords = [];

            for (const [index, batch] of batches.entries()) {

                console.log(
                    `🤖 Processing Batch ${index + 1}/${batches.length}`
                );

                const result =
                    await aiService.generateCRMRecords(batch);

                extractedRecords.push(...result);

            }

            const processingTime =
                Date.now() - startTime;

            return res.status(200).json({

                success: true,

                message: "CSV processed successfully.",

                meta: {

                    totalRecords: records.length,

                    processedRecords: extractedRecords.length,

                    skippedRecords:
                        records.length -
                        extractedRecords.length,

                    totalBatches: batches.length,

                    processingTime: `${processingTime} ms`

                },

                data: extractedRecords

            });

        } catch (error) {

            console.error("Import Error:", error);

            return res.status(500).json({

                success: false,

                message:
                    error.message ||
                    "Internal Server Error"

            });

        } finally {

            if (uploadedFile) {

                try {

                    await fs.unlink(uploadedFile);

                    console.log("🗑 Uploaded CSV deleted.");

                } catch (error) {

                    console.error(
                        "Failed to delete uploaded file:",
                        error.message
                    );

                }

            }

        }

    }

}

export default new ImportController();