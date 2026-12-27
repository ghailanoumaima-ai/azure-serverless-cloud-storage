const {
    BlobServiceClient,
    BlobSASPermissions
} = require('@azure/storage-blob');

module.exports = async function (context, req) {
    try {
        const filename = req.query.filename;

        if (!filename) {
            context.res = {
                status: 400,
                body: { erreur: "Nom du fichier manquant" }
            };
            return;
        }

        const client = BlobServiceClient.fromConnectionString(
            process.env.STORAGE_CONNECTION_STRING
        );

        const container = client.getContainerClient(
            req.query.container || process.env.BLOB_CONTAINER_NAME
        );

        const blob = container.getBlockBlobClient(filename);

        if (!(await blob.exists())) {
            context.res = {
                status: 404,
                body: { erreur: "Fichier introuvable" }
            };
            return;
        }

        const expiration = new Date(Date.now() + 3600 * 1000);

        const url = await blob.generateSasUrl({
            permissions: BlobSASPermissions.parse("r"),
            expiresOn: expiration
        });

        context.res = {
            status: 200,
            body: {
                url: process.env.BLOB_PUBLIC_ENDPOINT
    ? url.replace(/^https?:\/\/[^/]+/, process.env.BLOB_PUBLIC_ENDPOINT)
    : url,
                permission: "Lecture seule",
                expiration: expiration
            }
        };

    } catch (err) {
        context.res = {
            status: 500,
            body: { erreur: err.message }
        };
    }
};
