const { BlobServiceClient } = require('@azure/storage-blob');

module.exports = async function (context, req) {
    try {
        const connStr = process.env.STORAGE_CONNECTION_STRING;
        const containerName = req.query.container || process.env.BLOB_CONTAINER_NAME;

        const client = BlobServiceClient.fromConnectionString(connStr);
        const containerClient = client.getContainerClient(containerName);

        const fichiers = [];

        if (await containerClient.exists()) {
            for await (const blob of containerClient.listBlobsFlat()) {
                fichiers.push(blob.name);
            }
        }

        context.res = {
            status: 200,
            body: {
                fichiers: fichiers,
                total: fichiers.length
            }
        };

    } catch (err) {
        context.res = {
            status: 500,
            body: { erreur: err.message }
        };
    }
};
