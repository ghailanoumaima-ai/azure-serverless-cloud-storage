const { BlobServiceClient } = require('@azure/storage-blob');

module.exports = async function (context, req) {
    try {
        const filename = req.query.filename;

        const client = BlobServiceClient.fromConnectionString(
            process.env.STORAGE_CONNECTION_STRING
        );

        const container = client.getContainerClient(
    req.query.container || process.env.BLOB_CONTAINER_NAME
);

        if (!filename) {
            context.res = {
                status: 400,
                body: { erreur: "Nom du fichier manquant" }
            };
            return;
        }

        const blob = container.getBlockBlobClient(filename);

        if (!(await blob.exists())) {
            context.res = {
                status: 404,
                body: { erreur: "Fichier introuvable" }
            };
            return;
        }

        const data = await blob.downloadToBuffer();
        const properties = await blob.getProperties();

        context.res = {
            status: 200,
            headers: {
                "Content-Type": properties.contentType || "application/octet-stream",
                "Content-Disposition": "attachment; filename*=UTF-8''" + encodeURIComponent(filename)
            },
            body: data
        };

    } catch (err) {
        context.res = {
            status: 500,
            body: { erreur: err.message }
        };
    }
};
