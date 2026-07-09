class BatchProcessorService {

    split(records, batchSize = 25) {

        const batches = [];

        for (let i = 0; i < records.length; i += batchSize) {

            batches.push(
                records.slice(i, i + batchSize)
            );

        }

        return batches;
    }

}

export default new BatchProcessorService();