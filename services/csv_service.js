import fs from "fs";
import csv from "csv-parser";

class CSVService {

    async parseCSV(filePath) {

        return new Promise((resolve, reject) => {

            const records = [];

            fs.createReadStream(filePath)
                .pipe(csv())
                .on("data", (row) => {
                    records.push(row);
                })
                .on("end", () => {
                    resolve(records);
                })
                .on("error", (error) => {
                    reject(error);
                });

        });

    }

}

export default new CSVService();