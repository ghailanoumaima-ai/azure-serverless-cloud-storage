const { BlobServiceClient } = require('@azure/storage-blob');

module.exports = async function (context, req) {
    try {
        const client = BlobServiceClient.fromConnectionString(
            process.env.STORAGE_CONNECTION_STRING
        );

        const container = client.getContainerClient(
    req.query.container || process.env.BLOB_CONTAINER_NAME
);

        let filename = req.query.filename;
        let data = req.bufferBody;
        let contentType = req.headers['content-type'] || 'application/octet-stream';

        // Accepter également les fichiers envoyés par formulaire web
        if (contentType.startsWith('multipart/form-data')) {
            const form = await new Response(data, {
                headers: { 'Content-Type': contentType }
            }).formData();

            const file = form.get('file');

            if (file && typeof file.arrayBuffer === 'function') {
                filename = file.name;
                data = Buffer.from(await file.arrayBuffer());
                contentType = file.type || 'application/octet-stream';
            } else {
                context.res = {
                    status: 400,
                    body: { erreur: "Fichier manquant" }
                };
                return;
            }
        }

        if (!filename || !data || data.length === 0) {
            context.res = {
                status: 400,
                body: { erreur: "Nom ou contenu du fichier manquant" }
            };
            return;
        }

        await container.createIfNotExists();

        const blob = container.getBlockBlobClient(filename);
        await blob.uploadData(data, {
            blobHTTPHeaders: { blobContentType: contentType }
        });

        context.res = {
            status: 201,
            body: { message: `${filename} uploadé avec succès` }
        };

    } catch (err) {
        context.res = {
            status: 500,
            body: { erreur: err.message }
        };
    }
};
