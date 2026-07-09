import fs from "fs/promises";

import csvService from "../services/csv_service.js";
import batchProcessorService from "../services/batch_service.js";
import aiService from "../services/ai_service.js";

class ImportController {

    async importCSV(req, res) {

        let uploadedFile = null;

        try {

            if (!req.file) {
                return res.status(400).json({
                    success: false,
                    message: "CSV file is required."
                });
            }

            uploadedFile = req.file.path;

            // Parse CSV
            const records = await csvService.parseCSV(uploadedFile);

            if (!records.length) {
                return res.status(400).json({
                    success: false,
                    message: "CSV file is empty."
                });
            }

            // Split into batches
            const batches = batchProcessorService.split(records);

            let extractedRecords = [];

            // Process each batch
            for (const batch of batches) {

                const result = await aiService.generateCRMRecords(batch);

                extractedRecords.push(...result);

            }

            // Delete uploaded file
            await fs.unlink(uploadedFile);

            return res.status(200).json({

                success: true,

                totalRecords: records.length,

                processedRecords: extractedRecords.length,

                skippedRecords:
                    records.length - extractedRecords.length,

                data: extractedRecords

            });

        } catch (error) {

            console.error(error);

            // Delete uploaded file even if processing fails
            if (uploadedFile) {
                try {
                    await fs.unlink(uploadedFile);
                } catch (_) {}
            }

            return res.status(500).json({

                success: false,

                message: error.message || "Internal Server Error"

            });

        }

    }

}

export default new ImportController();