import fs from "fs";
import csv from "csv-parser";

class CSVService {

    async parseCSV(filePath) {

        return new Promise((resolve, reject) => {

            const validRecords = [];
            const skippedRecords = [];

            fs.createReadStream(filePath)
                .pipe(csv())
                .on("data", (row) => {

                    const values = Object.values(row);

                    const hasEmail = values.some(
                        value =>
                            typeof value === "string" &&
                            /\S+@\S+\.\S+/.test(value)
                    );

                    const hasMobile = values.some(
                        value =>
                            typeof value === "string" &&
                            /\d{10}/.test(
                                value.replace(/\D/g, "")
                            )
                    );

                    if (hasEmail || hasMobile) {

                        validRecords.push(row);

                    } else {

                        skippedRecords.push({
                            row,
                            reason:
                                "Missing both email and mobile number."
                        });

                    }

                })
                .on("end", () => {

                    resolve({
                        validRecords,
                        skippedRecords
                    });

                })
                .on("error", reject);

        });

    }

}

export default new CSVService();